import express from "express";
import { getWarehouses } from "../controllers/warehouseController.js";

const router = express.Router();

router.get("/", getWarehouses);

export default router;