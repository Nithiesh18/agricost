import { warehouses } from "../data/warehouses.js";

export const getWarehouses = (req, res) => {
  res.json(warehouses);
};