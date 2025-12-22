const express = require('express');
const router = express.Router();
const { check } = require('express-validator');
const {
  registerUser,
  loginUser,
  getUserProfile,
  updateUserProfile,
  addToWishlist,
  removeFromWishlist,
  forgotPassword,
  resetPassword
} = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

// Public routes
router.post(
  '/register',
  [
    check('name', 'Name is required').not().isEmpty(),
    check('email', 'Please include a valid email').isEmail(),
    check('password', 'Please enter a password with 6 or more characters').isLength({ min: 6 })
  ],
  registerUser
);

router.post(
  '/login',
  [
    check('email', 'Please include a valid email').isEmail(),
    check('password', 'Password is required').exists()
  ],
  loginUser
);

router.post(
  '/forgot-password',
  [
    check('email', 'Please include a valid email').isEmail()
  ],
  forgotPassword
);

router.put(
  '/reset-password/:resetToken',
  [
    check('password', 'Please enter a password with 6 or more characters').isLength({ min: 6 })
  ],
  resetPassword
);

// Protected routes
router.get('/profile', protect, getUserProfile);

router.put(
  '/profile',
  protect,
  [
    check('name', 'Name is required').optional().not().isEmpty(),
    check('email', 'Please include a valid email').optional().isEmail(),
    check('password', 'Please enter a password with 6 or more characters').optional().isLength({ min: 6 })
  ],
  updateUserProfile
);

router.post(
  '/wishlist',
  protect,
  [
    check('productId', 'Product ID is required').not().isEmpty()
  ],
  addToWishlist
);

router.delete('/wishlist/:productId', protect, removeFromWishlist);

module.exports = router;