import express from "express";

import {
  getCart,
  addToCart,
  removeCart
} from "../controllers/cartController.js";

const router = express.Router();

// Get cart items
router.get("/", getCart);

// Add to cart
router.post("/", addToCart);

// Remove item
router.delete("/:id", removeCart);

export default router;