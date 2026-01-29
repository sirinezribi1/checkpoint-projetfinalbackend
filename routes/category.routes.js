const express = require("express");
const router = express.Router();

const {
  createCategoryController,
  getAllCategoryController,
  getCategoryByIdController,
  getCategoryByNameController,
  deleteCategoryByIdController,
} = require("../controllers/category.controller");
const {
  validateCreateCategory,
  validId,
  validName,
} = require("../middlewares/category.middleware");
const {
  isAuthenticated,
  isAdmin,
} = require("../middlewares/authentication.middleware");

router.get("/", isAuthenticated, isAdmin, getAllCategoryController);
router.post("/new", validateCreateCategory, isAdmin, createCategoryController);
router.get("/:id", validId, getCategoryByIdController);
router.get(
  "/name/:name",
  validName,
  isAuthenticated,
  isAdmin,
  getCategoryByNameController
);
router.delete(
  "/:id",
  validId,
  isAuthenticated,
  isAdmin,
  deleteCategoryByIdController
);

module.exports = router;
