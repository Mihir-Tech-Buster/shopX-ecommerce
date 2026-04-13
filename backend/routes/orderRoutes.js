const express = require('express');
const orderController = require('../controllers/orderController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// All order routes require authentication
router.use(authMiddleware.protect);

// User routes
router.post('/', orderController.createOrder);
router.get('/my', orderController.getMyOrders);
router.get('/:id', orderController.getOrder);

// Admin-only routes
router.get('/dashboard-stats', authMiddleware.admin, orderController.getDashboardStats);
router.get('/', authMiddleware.admin, orderController.getAllOrders);
router.patch('/:id', authMiddleware.admin, orderController.updateOrderStatus);

module.exports = router;
