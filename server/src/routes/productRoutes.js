const express = require('express');
const {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  createProductReview
} = require('../controllers/productController');
const { protect, authorize } = require('../middleware/auth');
const { validateSchema, productSchema } = require('../middleware/validate');

const router = express.Router();

router.route('/')
  .get(getProducts)
  .post(protect, authorize('admin'), validateSchema(productSchema), createProduct);

router.route('/:id')
  .get(getProduct)
  .put(protect, authorize('admin'), validateSchema(productSchema), updateProduct)
  .delete(protect, authorize('admin'), deleteProduct);

router.route('/:id/reviews')
  .post(protect, createProductReview);

module.exports = router;
