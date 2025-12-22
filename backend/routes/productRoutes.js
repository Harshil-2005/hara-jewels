const express = require('express');
const router = express.Router();
const { check } = require('express-validator');
const {
  getProducts,
  getProductById,
  getFeaturedProducts,
  getBestSellers,
  getNewArrivals,
  createProduct,
  updateProduct,
  deleteProduct,
  getProductsByCategory,
  searchProducts
} = require('../controllers/productController');
const { protect, admin } = require('../middleware/authMiddleware');
const { uploadImages } = require('../middleware/uploadMiddleware');

// Public routes
router.get('/', getProducts);
router.get('/featured', getFeaturedProducts);
router.get('/bestsellers', getBestSellers);
router.get('/new-arrivals', getNewArrivals);
router.get('/category/:category', getProductsByCategory);
router.get('/search/:keyword', searchProducts);
router.get('/:id', getProductById);

// Admin routes
router.post(
  '/',
  protect,
  admin,
  uploadImages,
  [
    check('name', 'Product name is required').not().isEmpty(),
    check('description', 'Description is required').not().isEmpty(),
    check('price', 'Valid price is required').isNumeric(),
    check('category', 'Valid category is required').isIn(['rings', 'necklaces', 'earrings', 'bracelets', 'custom']),
    check('material', 'Material is required').isIn(['gold', 'silver', 'platinum', 'rose-gold', 'white-gold']),
    check('stock', 'Stock quantity is required').isNumeric()
  ],
  createProduct
);

router.put(
  '/:id',
  protect,
  admin,
  uploadImages,
  [
    check('name', 'Product name is required').optional().not().isEmpty(),
    check('price', 'Valid price is required').optional().isNumeric(),
    check('stock', 'Stock quantity is required').optional().isNumeric()
  ],
  updateProduct
);

router.delete('/:id', protect, admin, deleteProduct);

module.exports = router;