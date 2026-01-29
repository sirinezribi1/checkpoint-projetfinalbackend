const express = require("express");
const router = express.Router();
const {
  createProductController,
  getProductByIdController,
  getAllProductsController,
  updateProductsByIdController,
  deleteProductByIdController,
} = require("../controllers/product.controller");
const {
  validateCreateProduct,
  validId,
} = require("../middlewares/product.middleware");
const {
  isAuthenticated,
  isAdmin,
} = require("../middlewares/authentication.middleware");

router.post(
  "/new",
  validateCreateProduct,
  isAuthenticated,
  isAdmin,
  createProductController
);
router.get("/:id", validId, getProductByIdController);
router.get("/", getAllProductsController);
router.put(
  "/:id",
  isAuthenticated,
  isAdmin,
  validId,
  updateProductsByIdController
);
router.delete(
  "/:id",
  validId,
  isAuthenticated,
  isAdmin,
  deleteProductByIdController
);

module.exports = router;
