const express = require("express");
const userMiddleware = require("../middleware/user.middleware.js");
const {
  createProduct,
  getAllProducts,
  getFeaturedProducts,
  searchProduct,
  getProductById,
  updateProductById,
  deleteProductById,
  getTrendingProducts
} = require("../controllers/product.controllers.js");

const productRouter = express.Router();

productRouter.post("/", userMiddleware, createProduct);
productRouter.get("/", getAllProducts);
productRouter.get("/featured", getFeaturedProducts);
productRouter.get("/search", searchProduct);
productRouter.get("/:id", getProductById);
productRouter.put("/:id", userMiddleware, updateProductById);
productRouter.delete("/:id", userMiddleware, deleteProductById);
productRouter.get('/trending',getTrendingProducts)
module.exports = productRouter;
