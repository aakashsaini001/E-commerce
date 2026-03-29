const { prisma } = require('../config/db');

// @desc    Get user cart
// @route   GET /api/cart
// @access  Private
exports.getCart = async (req, res, next) => {
  try {
    let cart = await prisma.cart.findFirst({
      where: { userId: req.user.id },
      include: { items: { include: { product: true } } }
    });
    
    if (!cart) {
      cart = await prisma.cart.create({
        data: { userId: req.user.id },
        include: { items: { include: { product: true } } }
      });
    }
    
    if (cart) {
      cart.items = cart.items.map(item => ({
        ...item,
        product: item.product ? { ...item.product, _id: item.product.id } : null
      }));
    }
    
    res.status(200).json({ success: true, cart });
  } catch (err) {
    next(err);
  }
};

// @desc    Add item to cart
// @route   POST /api/cart
// @access  Private
exports.addToCart = async (req, res, next) => {
  try {
    const { productId, qty } = req.body;
    
    let cart = await prisma.cart.findFirst({
      where: { userId: req.user.id },
      include: { items: true }
    });
    
    if (!cart) {
      cart = await prisma.cart.create({
        data: { userId: req.user.id },
        include: { items: true }
      });
    }
    
    const existingItem = cart.items.find(item => item.productId === productId);
    
    if (existingItem) {
      await prisma.cartItem.update({
        where: { id: existingItem.id },
        data: { qty: Number(qty) }
      });
    } else {
      await prisma.cartItem.create({
        data: {
          cartId: cart.id,
          productId,
          qty: Number(qty)
        }
      });
    }
    
    if (cart) {
      cart.items = cart.items.map(item => ({
        ...item,
        product: item.product ? { ...item.product, _id: item.product.id } : null
      }));
    }
    
    res.status(200).json({ success: true, cart });
  } catch (err) {
    next(err);
  }
};

// @desc    Remove item from cart
// @route   DELETE /api/cart/:productId
// @access  Private
exports.removeFromCart = async (req, res, next) => {
  try {
    let cart = await prisma.cart.findFirst({
      where: { userId: req.user.id },
      include: { items: true }
    });
    
    if (cart) {
      const itemToRemove = cart.items.find(item => item.productId === req.params.productId);
      if (itemToRemove) {
        await prisma.cartItem.delete({ where: { id: itemToRemove.id } });
      }
      
      cart = await prisma.cart.findUnique({
        where: { id: cart.id },
        include: { items: { include: { product: true } } }
      });

      if (cart) {
        cart.items = cart.items.map(item => ({
          ...item,
          product: item.product ? { ...item.product, _id: item.product.id } : null
        }));
      }

      res.status(200).json({ success: true, cart });
    } else {
      res.status(404).json({ success: false, message: 'Cart not found' });
    }
  } catch (err) {
    next(err);
  }
};
