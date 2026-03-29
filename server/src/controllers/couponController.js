const { prisma } = require('../config/db');

// @desc    Create coupon
// @route   POST /api/coupons
// @access  Private/Admin
exports.createCoupon = async (req, res, next) => {
  try {
    const data = req.body;
    if (data.expiresAt) {
      data.expiresAt = new Date(data.expiresAt);
    }
    const coupon = await prisma.coupon.create({ data });
    res.status(201).json({ success: true, coupon });
  } catch (err) {
    next(err);
  }
};

// @desc    Validate coupon
// @route   POST /api/coupons/validate
// @access  Private
exports.validateCoupon = async (req, res, next) => {
  try {
    const { code, total } = req.body;
    const coupon = await prisma.coupon.findFirst({ 
      where: { code: code.toUpperCase(), isActive: true } 
    });
    
    if (!coupon) {
      return res.status(404).json({ success: false, message: 'Invalid coupon code' });
    }
    
    if (coupon.expiresAt < new Date()) {
      return res.status(400).json({ success: false, message: 'Coupon has expired' });
    }
    
    if (total < coupon.minPurchase) {
      return res.status(400).json({ success: false, message: `Minimum purchase of ₹${coupon.minPurchase} required` });
    }
    
    let discount = (total * coupon.discount) / 100;
    if (coupon.maxDiscount && discount > coupon.maxDiscount) {
      discount = coupon.maxDiscount;
    }
    
    res.status(200).json({ success: true, discount, coupon });
  } catch (err) {
    next(err);
  }
};

// @desc    Get all coupons
// @route   GET /api/coupons
// @access  Private/Admin
exports.getCoupons = async (req, res, next) => {
  try {
    const coupons = await prisma.coupon.findMany();
    res.status(200).json({ success: true, coupons });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete coupon
// @route   DELETE /api/coupons/:id
// @access  Private/Admin
exports.deleteCoupon = async (req, res, next) => {
  try {
    await prisma.coupon.delete({ where: { id: req.params.id } });
    res.status(200).json({ success: true, data: {} });
  } catch (err) {
    next(err);
  }
};
