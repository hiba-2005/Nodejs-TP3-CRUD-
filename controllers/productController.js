const Product = require("../models/product");

exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.findAll();
    res.render("products/index", {
      title: "Liste des produits",
      products
    });
  } catch (error) {
    console.error("Erreur getAllProducts :", error);
    res.status(500).render("error", {
      title: "Erreur",
      message: "Une erreur est survenue lors de la récupération des produits."
    });
  }
};

exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).render("error", {
        title: "Produit non trouvé",
        message: "Le produit demandé est introuvable."
      });
    }

    res.render("products/details", {
      title: product.name,
      product
    });
  } catch (error) {
    console.error("Erreur getProductById :", error);
    res.status(500).render("error", {
      title: "Erreur",
      message: "Une erreur est survenue lors de la récupération du produit."
    });
  }
};

exports.showCreateForm = (req, res) => {
  res.render("products/create", {
    title: "Ajouter un produit"
  });
};

exports.createProduct = async (req, res) => {
  try {
    const { name, price, description } = req.body;

    if (!name || !price) {
      return res.status(400).render("error", {
        title: "Champs invalides",
        message: "Le nom et le prix sont obligatoires."
      });
    }

    await Product.create({ name, price, description });
    res.redirect("/products");
  } catch (error) {
    console.error("Erreur createProduct :", error);
    res.status(500).render("error", {
      title: "Erreur",
      message: "Une erreur est survenue lors de l'ajout du produit."
    });
  }
};

exports.showEditForm = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).render("error", {
        title: "Produit non trouvé",
        message: "Le produit demandé est introuvable."
      });
    }

    res.render("products/edit", {
      title: "Modifier le produit",
      product
    });
  } catch (error) {
    console.error("Erreur showEditForm :", error);
    res.status(500).render("error", {
      title: "Erreur",
      message: "Une erreur est survenue lors du chargement du formulaire."
    });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const { name, price, description } = req.body;

    const updated = await Product.update(req.params.id, {
      name,
      price,
      description
    });

    if (!updated) {
      return res.status(404).render("error", {
        title: "Produit non trouvé",
        message: "Impossible de modifier ce produit."
      });
    }

    res.redirect("/products");
  } catch (error) {
    console.error("Erreur updateProduct :", error);
    res.status(500).render("error", {
      title: "Erreur",
      message: "Une erreur est survenue lors de la mise à jour."
    });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const deleted = await Product.delete(req.params.id);

    if (!deleted) {
      return res.status(404).render("error", {
        title: "Produit non trouvé",
        message: "Impossible de supprimer ce produit."
      });
    }

    res.redirect("/products");
  } catch (error) {
    console.error("Erreur deleteProduct :", error);
    res.status(500).render("error", {
      title: "Erreur",
      message: "Une erreur est survenue lors de la suppression."
    });
  }
};