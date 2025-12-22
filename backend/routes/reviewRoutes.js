const express = require('express');
const router = express.Router();
const { check } = require('express-validator');
const {
  createReview,
  getProductReviews,
  getMyReviews,
  updateReview,
  deleteReview,
  markHelpful,
  getRecentReviews,
  getReviewStats
} = require('../controllers/reviewController');
const { protect, admin } = require('../middleware/authMiddleware');

// Public routes
router.get('/product/:productId', getProductReviews);
router.get('/recent', getRecentReviews);

// Protected routes
router.post(
  '/',
  protect,
  [
    check('productId', 'Product ID is required').not().isEmpty(),
    check('rating', 'Rating is required (1-5)').isInt({ min: 1, max: 5 }),
    check('title', 'Title is required').not().isEmpty(),
    check('comment', 'Comment is required').not().isEmpty()
  ],
  createReview
);

router.get('/my-reviews', protect, getMyReviews);
router.put(
  '/:id',
  protect,
  [
    check('rating', 'Rating is required (1-5)').optional().isInt({ min: 1, max: 5 }),
    check('title', 'Title is required').optional().not().isEmpty(),
    check('comment', 'Comment is required').optional().not().isEmpty()
  ],
  updateReview
);

router.delete('/:id', protect, deleteReview);
router.put('/:id/helpful', protect, markHelpful);

// Admin routes
router.get('/stats', protect, admin, getReviewStats);

module.exports = router;
