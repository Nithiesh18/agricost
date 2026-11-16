import express from "express";
import {
  addToCart,
  getCart,
  clearCart
} from "../controllers/cartController.js";

const router = express.Router();

router.post("/", addToCart);
router.get("/", getCart);
router.delete("/", clearCart);

export default router;