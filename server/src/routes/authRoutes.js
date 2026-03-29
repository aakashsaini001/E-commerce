const express = require('express');
const { registerUser, loginUser, getMe, getUsers } = require('../controllers/authController');
const { addToWishlist, removeFromWishlist } = require('../controllers/wishlistController');
const { protect, authorize } = require('../middleware/auth');
const { validateSchema, registerSchema, loginSchema } = require('../middleware/validate');

const router = express.Router();

router.post('/register', validateSchema(registerSchema), registerUser);
router.post('/login', validateSchema(loginSchema), loginUser);
router.get('/me', protect, getMe);
router.get('/users', protect, authorize('admin'), getUsers);

// Wishlist
router.post('/wishlist/add', protect, addToWishlist);
router.post('/wishlist/remove', protect, removeFromWishlist);

module.exports = router;
