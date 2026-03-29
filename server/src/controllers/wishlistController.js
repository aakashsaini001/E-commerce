const { prisma } = require('../config/db');

// @desc    Add product to wishlist
// @route   POST /api/auth/wishlist/add
// @access  Private
exports.addToWishlist = async (req, res, next) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      include: { wishlist: { select: { id: true } } }
    });
    
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const { productId } = req.body;
    if (!productId) {
      return res.status(400).json({ success: false, message: 'Product ID is required' });
    }

    const alreadyAdded = user.wishlist.some(p => p.id === productId);
    if (alreadyAdded) {
      return res.status(400).json({ success: false, message: 'Already in wishlist' });
    }
    
    const updatedUser = await prisma.user.update({
      where: { id: req.user.id },
      data: {
        wishlist: {
          connect: { id: productId }
        }
      },
      include: { wishlist: { select: { id: true } } }
    });
    
    res.status(200).json({ success: true, wishlist: updatedUser.wishlist.map(w => w.id) });
  } catch (err) {
    next(err);
  }
};

// @desc    Remove product from wishlist
// @route   POST /api/auth/wishlist/remove
// @access  Private
exports.removeFromWishlist = async (req, res, next) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      include: { wishlist: { select: { id: true } } }
    });
    
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const { productId } = req.body;
    if (!productId) {
      return res.status(400).json({ success: false, message: 'Product ID is required' });
    }
    
    const updatedUser = await prisma.user.update({
      where: { id: req.user.id },
      data: {
        wishlist: {
          disconnect: { id: productId }
        }
      },
      include: { wishlist: { select: { id: true } } }
    });
    
    res.status(200).json({ success: true, wishlist: updatedUser.wishlist.map(w => w.id) });
  } catch (err) {
    next(err);
  }
};
