import express from "express";

import {
  placeOrder,
  getOrders
} from "../controllers/orderController.js";

const router = express.Router();

// Place order
router.post("/", placeOrder);

// Get all orders
router.get("/", getOrders);

export default router;