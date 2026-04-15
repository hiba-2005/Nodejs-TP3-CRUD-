const db = require("./config/db");

async function test() {
  try {
    const result = await db.query("SELECT * FROM products");
    console.log(result.rows);
  } catch (error) {
    console.error("Erreur DB :", error);
  }
}

test();