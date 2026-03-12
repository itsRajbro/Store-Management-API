const express = require("express");
const router = express.Router();

const {
  addProduct,
  getAllProducts,
  searchProductByName,
  getProductsByCategory,
  getProductById,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

// ──────────────────────────────────────────────────────────────
// IMPORTANT: /search and /category MUST be placed BEFORE /:id
// Otherwise Express will treat "search" and "category" as IDs
// ──────────────────────────────────────────────────────────────

// GET /products/search?name=xyz  → Search by product name
router.get("/search", searchProductByName);

// GET /products/category?cat=xyz → Filter by category
router.get("/category", getProductsByCategory);

// POST /products                 → Add a new product
router.post("/", addProduct);

// GET /products                  → Get all products
router.get("/", getAllProducts);

// GET /products/:id              → Get product by ID
router.get("/:id", getProductById);

// PUT /products/:id              → Update product
router.put("/:id", updateProduct);

// DELETE /products/:id           → Delete product
router.delete("/:id", deleteProduct);

module.exports = router;
