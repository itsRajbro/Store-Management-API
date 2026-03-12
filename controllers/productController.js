const Product = require("../models/Product");

// ─────────────────────────────────────────────
// @desc    Add a new product
// @route   POST /products
// @access  Public
// ─────────────────────────────────────────────
const addProduct = async (req, res, next) => {
  try {
    const product = new Product(req.body);
    const savedProduct = await product.save();

    res.status(201).json({
      success: true,
      message: "Product added successfully",
      data: savedProduct,
    });
  } catch (error) {
    // Handle duplicate productCode
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: `Product with code '${req.body.productCode}' already exists`,
      });
    }
    // Handle mongoose validation errors
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: messages,
      });
    }
    next(error);
  }
};

// ─────────────────────────────────────────────
// @desc    Get all products
// @route   GET /products
// @access  Public
// ─────────────────────────────────────────────
const getAllProducts = async (req, res, next) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────
// @desc    Search products by name
// @route   GET /products/search?name=xyz
// @access  Public
// ─────────────────────────────────────────────
const searchProductByName = async (req, res, next) => {
  try {
    const { name } = req.query;

    if (!name || name.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Please provide a search term via ?name=",
      });
    }

    const products = await Product.find({
      productName: { $regex: name, $options: "i" },
    });

    if (products.length === 0) {
      return res.status(404).json({
        success: false,
        message: `No products found matching '${name}'`,
      });
    }

    res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────
// @desc    Filter products by category
// @route   GET /products/category?cat=xyz
// @access  Public
// ─────────────────────────────────────────────
const getProductsByCategory = async (req, res, next) => {
  try {
    const { cat } = req.query;

    if (!cat || cat.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Please provide a category via ?cat=",
      });
    }

    const products = await Product.find({
      category: { $regex: cat, $options: "i" },
    });

    if (products.length === 0) {
      return res.status(404).json({
        success: false,
        message: `No products found in category '${cat}'`,
      });
    }

    res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────
// @desc    Get a single product by ID
// @route   GET /products/:id
// @access  Public
// ─────────────────────────────────────────────
const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: `Product not found with ID: ${req.params.id}`,
      });
    }

    res.status(200).json({
      success: true,
      data: product,
    });
  } catch (error) {
    // Handle invalid MongoDB ObjectId format
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: `Invalid product ID format: ${req.params.id}`,
      });
    }
    next(error);
  }
};

// ─────────────────────────────────────────────
// @desc    Update product details
// @route   PUT /products/:id
// @access  Public
// ─────────────────────────────────────────────
const updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,           // Return updated document
        runValidators: true, // Run schema validations on update
      }
    );

    if (!product) {
      return res.status(404).json({
        success: false,
        message: `Product not found with ID: ${req.params.id}`,
      });
    }

    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      data: product,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: `Product code '${req.body.productCode}' already exists`,
      });
    }
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: messages,
      });
    }
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: `Invalid product ID format: ${req.params.id}`,
      });
    }
    next(error);
  }
};

// ─────────────────────────────────────────────
// @desc    Delete a product
// @route   DELETE /products/:id
// @access  Public
// ─────────────────────────────────────────────
const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: `Product not found with ID: ${req.params.id}`,
      });
    }

    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
      data: product,
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: `Invalid product ID format: ${req.params.id}`,
      });
    }
    next(error);
  }
};

module.exports = {
  addProduct,
  getAllProducts,
  searchProductByName,
  getProductsByCategory,
  getProductById,
  updateProduct,
  deleteProduct,
};
