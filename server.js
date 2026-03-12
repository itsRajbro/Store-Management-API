const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const productRoutes = require("./routes/productRoutes");
const errorHandler = require("./middleware/errorHandler");

// Load environment variables from .env
dotenv.config();

// Connect to MongoDB Atlas
connectDB();

const app = express();

// ─────────────────────────────────────────────
// Built-in Middleware
// ─────────────────────────────────────────────
app.use(express.json());        // Parse incoming JSON requests
app.use(express.urlencoded({ extended: true }));

// ─────────────────────────────────────────────
// Routes
// ─────────────────────────────────────────────
app.use("/products", productRoutes);

// Root route — health check
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "🛒 Store Inventory Management API is running",
    endpoints: {
      addProduct:          "POST   /products",
      getAllProducts:      "GET    /products",
      searchByName:        "GET    /products/search?name=xyz",
      filterByCategory:    "GET    /products/category?cat=xyz",
      getProductById:      "GET    /products/:id",
      updateProduct:       "PUT    /products/:id",
      deleteProduct:       "DELETE /products/:id",
    },
  });
});

// ─────────────────────────────────────────────
// 404 Handler — unmatched routes
// ─────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route '${req.originalUrl}' not found`,
  });
});

// ─────────────────────────────────────────────
// Global Error Handling Middleware (MUST be last)
// ─────────────────────────────────────────────
app.use(errorHandler);

// ─────────────────────────────────────────────
// Start Server
// ─────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
