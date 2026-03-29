const express = require('express');
const { createCoupon, validateCoupon, getCoupons, deleteCoupon } = require('../controllers/couponController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.route('/')
  .get(protect, authorize('admin'), getCoupons)
  .post(protect, authorize('admin'), createCoupon);

router.post('/validate', protect, validateCoupon);
router.delete('/:id', protect, authorize('admin'), deleteCoupon);

module.exports = router;
