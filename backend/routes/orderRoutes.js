const express = require('express');
const router = express.Router();
const { check } = require('express-validator');
const {
  createOrder,
  getOrderById,
  updateOrderToPaid,
  updateOrderToDelivered,
  getMyOrders,
  getOrders,
  updateOrderStatus,
  createPaymentIntent,
  cancelOrder
} = require('../controllers/orderController');
const { protect, admin } = require('../middleware/authMiddleware');

// Public routes (for webhook handling would go here)

// Protected routes
router.post(
  '/',
  protect,
  [
    check('orderItems', 'Order items are required').not().isEmpty(),
    check('shippingAddress', 'Shipping address is required').not().isEmpty(),
    check('paymentMethod', 'Payment method is required').not().isEmpty(),
    check('itemsPrice', 'Items price is required').isNumeric(),
    check('taxPrice', 'Tax price is required').isNumeric(),
    check('shippingPrice', 'Shipping price is required').isNumeric(),
    check('totalPrice', 'Total price is required').isNumeric()
  ],
  createOrder
);

router.post(
  '/create-payment-intent',
  protect,
  [
    check('amount', 'Amount is required').isNumeric()
  ],
  createPaymentIntent
);

router.get('/myorders', protect, getMyOrders);
router.get('/:id', protect, getOrderById);
router.put('/:id/pay', protect, updateOrderToPaid);
router.put('/:id/cancel', protect, cancelOrder);

// Admin routes
router.get('/', protect, admin, getOrders);
router.put('/:id/deliver', protect, admin, updateOrderToDelivered);
router.put(
  '/:id/status',
  protect,
  admin,
  [
    check('status', 'Valid status is required').optional().isIn(['pending', 'processing', 'shipped', 'delivered', 'cancelled'])
  ],
  updateOrderStatus
);

module.exports = router;