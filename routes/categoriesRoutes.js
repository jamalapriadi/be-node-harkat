import express from "express";
import {
  getCategories,
  getCategoriesById,
  createCategory,
  updateCategory,
  deleteCategory,
  productByCategory,
} from "../controllers/categoriesController.js";

const router = express.Router();

router.get("/", getCategories);
router.get("/:id", getCategoriesById);
router.post("/", createCategory);
router.put("/:id", updateCategory);
router.delete("/:id", deleteCategory);
router.get("/:id/products", productByCategory);

export default router;
