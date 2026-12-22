const mongoose = require("mongoose");
const Product = require("../models/Product.model.js");

const createSlug = (name) => {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
};

const isValidProductId = (id) => {
  return mongoose.isValidObjectId(id);
};

const createProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      comparePrice,
      costPerItem,
      barcode,
      quantity,
      images,
      category,
      subcategory,
      tags,
      attributes,
      isFeatured
    } = req.body;

    if (
      !name ||
      !description ||
      price === undefined ||
      quantity === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: "Name, description, price, and quantity are required"
      });
    }

    if (!req.user || !["seller", "admin"].includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: "Only sellers and admins can create products"
      });
    }

    const slug = createSlug(name);
    if (!slug) {
      return res.status(400).json({
        success: false,
        message: "A valid product name is required"
      });
    }

    const product = await Product.create({
      name,
      slug,
      description,
      price,
      comparePrice,
      costPerItem,
      barcode,
      quantity,
      images,
      category,
      subcategory,
      tags,
      attributes,
      isFeatured,
      seller: req.user._id
    });

    return res.status(201).json({
      success: true,
      message: "Product created successfully",
      product
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "A product with this name already exists"
      });
    }

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal Server Error"
    });
  }
};

const getAllProducts = async (req, res) => {
  try {
    const filter = { isActive: true };

    if (req.query.category) {
      filter.category = req.query.category;
    }

    if (req.query.featured !== undefined) {
      filter.isFeatured = req.query.featured === "true";
    }

    const products = await Product.find(filter);

    return res.status(200).json({
      success: true,
      products,
      message: "Products fetched successfully"
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error"
    });
  }
};

const getFeaturedProducts = async (req, res) => {
  try {
    const products = await Product.find({
      isActive: true,
      isFeatured: true
    });

    return res.status(200).json({
      success: true,
      products,
      message: "Featured products fetched successfully"
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error"
    });
  }
};

const searchProduct = async (req, res) => {
  try {
    const query = req.query.q?.trim();

    if (!query) {
      return res.status(400).json({
        success: false,
        message: "Search query is required"
      });
    }

    const products = await Product.find({
      isActive: true,
      $or: [
        { name: { $regex: query, $options: "i" } },
        { description: { $regex: query, $options: "i" } },
        { tags: { $regex: query, $options: "i" } }
      ]
    });

    return res.status(200).json({
      success: true,
      products,
      message: "Products fetched successfully"
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error"
    });
  }
};

const getProductById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidProductId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID"
      });
    }

    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    return res.status(200).json({
      success: true,
      product,
      message: "Product found successfully"
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error"
    });
  }
};

const updateProductById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidProductId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID"
      });
    }

    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    if (
      !req.user ||
      (req.user.role !== "admin" &&
        product.seller.toString() !== req.user._id.toString())
    ) {
      return res.status(403).json({
        success: false,
        message: "You cannot update this product"
      });
    }

    const allowedFields = [
      "name",
      "description",
      "price",
      "comparePrice",
      "costPerItem",
      "barcode",
      "quantity",
      "images",
      "category",
      "subcategory",
      "tags",
      "attributes",
      "isActive",
      "isFeatured"
    ];

    const updates = {};
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (updates.name) {
      updates.slug = createSlug(updates.name);
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      updates,
      {
        new: true,
        runValidators: true
      }
    );

    return res.status(200).json({
      success: true,
      product: updatedProduct,
      message: "Product updated successfully"
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "A product with this name already exists"
      });
    }

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal Server Error"
    });
  }
};

const deleteProductById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidProductId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID"
      });
    }

    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    if (
      !req.user ||
      (req.user.role !== "admin" &&
        product.seller.toString() !== req.user._id.toString())
    ) {
      return res.status(403).json({
        success: false,
        message: "You cannot delete this product"
      });
    }

    await Product.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "Product deleted successfully"
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error"
    });
  }
};

module.exports = {
  createProduct,
  getAllProducts,
  getFeaturedProducts,
  searchProduct,
  getProductById,
  updateProductById,
  deleteProductById
};
