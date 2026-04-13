const express = require('express');
const productController = require('../controllers/productController');
const authController = require('../middleware/authMiddleware');

const router = express.Router();

router
  .route('/')
  .get(productController.getAllProducts)
  .post(authController.protect, authController.admin, productController.createProduct);

router
  .route('/:id')
  .get(productController.getProduct)
  .patch(authController.protect, authController.admin, productController.updateProduct)
  .delete(authController.protect, authController.admin, productController.deleteProduct);

module.exports = router;
