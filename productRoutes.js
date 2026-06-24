import express from "express";

import {
  getProducts,
  getProduct,
  addProduct,
  deleteProduct
} from "../controllers/productController.js";

const router = express.Router();

// Get all products
router.get("/", getProducts);

// Get single product
router.get("/:id", getProduct);

// Add product
router.post("/", addProduct);

// Delete product
router.delete("/:id", deleteProduct);

export default router;