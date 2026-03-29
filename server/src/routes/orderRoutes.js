const express = require('express');
const {
  addOrderItems,
  getOrderById,
  updateOrderToPaid,
  updateOrderToDelivered,
  getMyOrders,
  getOrders,
  createRazorpayOrder
} = require('../controllers/orderController');
const { protect, authorize } = require('../middleware/auth');
const { validateSchema, orderSchema } = require('../middleware/validate');

const router = express.Router();

router.route('/').post(protect, validateSchema(orderSchema), addOrderItems).get(protect, authorize('admin'), getOrders);
router.route('/myorders').get(protect, getMyOrders);
router.route('/razorpay').post(protect, createRazorpayOrder);
router.route('/:id').get(protect, getOrderById);
router.route('/:id/pay').put(protect, updateOrderToPaid);
router.route('/:id/deliver').put(protect, authorize('admin'), updateOrderToDelivered);

module.exports = router;
