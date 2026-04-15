# 📦 Application CRUD avec Express, PostgreSQL et EJS

## 🧾 Description

Ce projet est une application web CRUD (Create, Read, Update, Delete) développée avec **Node.js**, **Express.js** et **EJS**.

Elle permet de gérer une liste de produits avec les fonctionnalités suivantes :

* ➕ Ajouter un produit
* 📋 Afficher tous les produits
* 🔍 Voir les détails d’un produit
* ✏️ Modifier un produit
* ❌ Supprimer un produit

L’interface utilisateur est réalisée avec **EJS** et **Bootstrap**, avec un design moderne amélioré via CSS.

---

## 🛠️ Technologies utilisées

* **Node.js** : environnement serveur JavaScript
* **Express.js** : framework web
* **EJS** : moteur de templates
* **Bootstrap 5** : design responsive
* **CSS personnalisé** : amélioration du design
* **dotenv** : gestion des variables d’environnement

---

## 📁 Structure du projet

```
crud_app/
│
├── app.js
├── package.json
├── .env
│
├── config/
│   └── db.js
│
├── controllers/
│   └── productController.js
│
├── models/
│   └── product.js
│
├── public/
│   └── css/
│       └── style.css
│
└── views/
    ├── layout.ejs
    ├── error.ejs
    ├── partials/
    │   ├── header.ejs
    │   └── footer.ejs
    └── products/
        ├── index.ejs
        ├── create.ejs
        ├── edit.ejs
        └── details.ejs
```

---

## ⚙️ Installation

### 1️⃣ Cloner ou créer le projet

```bash
mkdir crud_app
cd crud_app
npm init -y
```

### 2️⃣ Installer les dépendances

```bash
npm install express body-parser ejs express-ejs-layouts dotenv pg
```

---

## 🗄️ Configuration de la base de données

### Création de la base

```sql
CREATE DATABASE crud_app;
```

### Création de la table

```sql
DROP TABLE IF EXISTS products;

CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Insertion de données

```sql
INSERT INTO products (name, price, description) VALUES
('Ordinateur portable', 899.99, 'Ordinateur portable haute performance'),
('Smartphone', 499.99, 'Smartphone dernière génération'),
('Casque audio', 129.99, 'Casque audio sans fil avec réduction de bruit');
```

---





---

## ▶️ Lancement de l’application

```bash
node app.js
```

Puis ouvrir dans le navigateur :

```
http://localhost:3000
```

---

## 🧠 Fonctionnalités

### ✔ Create (Créer)

* Formulaire d’ajout
* Validation des champs
* Insertion en base

### ✔ Read (Lire)

* Liste des produits
* Affichage détaillé

### ✔ Update (Mettre à jour)

* Formulaire pré-rempli
* Modification des données

### ✔ Delete (Supprimer)

* Confirmation avant suppression
* Suppression en base

---



---





## 🎨 Améliorations apportées

* Design moderne (CSS + Bootstrap)
* Table responsive
* Boutons animés
* Messages d’erreur personnalisés
* Architecture MVC propre

---

## 

https://github.com/user-attachments/assets/838d27f9-5b41-498f-9aa3-2df7fd8cbf92

🚀 Améliorations possibles

* Pagination des produits
* Recherche / filtre
* Authentification utilisateur
* API REST (JSON)
* Dark mode 🌙

---

## 👨‍💻 Auteur
Nom :Ouirouane Hiba

Projet réalisé dans le cadre du module :
**Développement Web Full-Stack avec JavaScript**

---

## 📌 Conclusion

Ce TP permet de comprendre :

* L’architecture MVC


* La gestion des routes Express
* La création d’interfaces dynamiques avec EJS

---
