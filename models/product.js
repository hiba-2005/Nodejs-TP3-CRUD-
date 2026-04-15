const db = require("../config/db");

class Product {
  static async findAll() {
    const result = await db.query(
      "SELECT * FROM products ORDER BY created_at DESC"
    );
    return result.rows;
  }

  static async findById(id) {
    const result = await db.query(
      "SELECT * FROM products WHERE id = $1",
      [id]
    );
    return result.rows[0];
  }

  static async create(productData) {
    const { name, price, description } = productData;

    const result = await db.query(
      `INSERT INTO products (name, price, description)
       VALUES ($1, $2, $3)
       RETURNING id`,
      [name, price, description]
    );

    return result.rows[0].id;
  }

  static async update(id, productData) {
    const { name, price, description } = productData;

    const result = await db.query(
      `UPDATE products
       SET name = $1, price = $2, description = $3
       WHERE id = $4`,
      [name, price, description, id]
    );

    return result.rowCount;
  }

  static async delete(id) {
    const result = await db.query(
      "DELETE FROM products WHERE id = $1",
      [id]
    );

    return result.rowCount;
  }
}

module.exports = Product;