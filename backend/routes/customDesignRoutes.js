const express = require('express');
const router = express.Router();
const { check } = require('express-validator');
const {
  submitCustomDesign,
  getMyDesigns,
  getDesignById,
  getAllDesigns,
  updateDesignStatus,
  submitQuote,
  acceptQuote,
  addCommunication,
  getDesignStats
} = require('../controllers/customDesignController');
const { protect, admin } = require('../middleware/authMiddleware');
const { uploadImages } = require('../middleware/uploadMiddleware');

// Protected routes
router.post(
  '/',
  protect,
  uploadImages,
  [
    check('jewelryType', 'Jewelry type is required').isIn(['ring', 'necklace', 'earrings', 'bracelet', 'pendant']),
    check('metalType', 'Metal type is required').isIn(['gold', 'silver', 'platinum', 'rose-gold', 'white-gold']),
    check('karat', 'Karat is required').isIn([10, 14, 18, 22, 24]),
    check('designDescription', 'Design description is required').not().isEmpty(),
    check('budgetRange.min', 'Minimum budget is required').isNumeric(),
    check('budgetRange.max', 'Maximum budget is required').isNumeric(),
    check('timeline', 'Timeline is required').isIn(['urgent', '2-weeks', '1-month', 'flexible'])
  ],
  submitCustomDesign
);

router.get('/my-designs', protect, getMyDesigns);
router.get('/:id', protect, getDesignById);
router.post(
  '/:id/communicate',
  protect,
  [
    check('message', 'Message is required').not().isEmpty()
  ],
  addCommunication
);

router.put(
  '/:id/accept-quote',
  protect,
  [
    check('quoteIndex', 'Quote index is required').isNumeric()
  ],
  acceptQuote
);

// Admin routes
router.get('/', protect, admin, getAllDesigns);
router.get('/stats', protect, admin, getDesignStats);
router.put(
  '/:id/status',
  protect,
  admin,
  [
    check('status', 'Valid status is required').isIn(['submitted', 'reviewing', 'quoting', 'accepted', 'in-production', 'completed', 'cancelled'])
  ],
  updateDesignStatus
);

router.post(
  '/:id/quote',
  protect,
  admin,
  [
    check('estimatedPrice', 'Estimated price is required').isNumeric(),
    check('productionTime', 'Production time is required').isNumeric()
  ],
  submitQuote
);

module.exports = router;