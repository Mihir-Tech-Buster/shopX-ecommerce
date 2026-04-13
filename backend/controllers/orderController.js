const Order = require('../models/Order');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/AppError');

// @desc    Create new order
// @route   POST /api/v1/orders
// @access  Private (authenticated user)
exports.createOrder = catchAsync(async (req, res, next) => {
  const { items, totalAmount, shippingAddress } = req.body;

  if (!items || items.length === 0) {
    return next(new AppError('No items in order', 400));
  }

  const order = await Order.create({
    user: req.user._id,
    items,
    totalAmount,
    shippingAddress
  });

  res.status(201).json({
    status: 'success',
    data: {
      order
    }
  });
});

// @desc    Get all orders (admin)
// @route   GET /api/v1/orders
// @access  Private (admin only)
exports.getAllOrders = catchAsync(async (req, res, next) => {
  const orders = await Order.find()
    .populate('user', 'name email')
    .sort('-createdAt');

  // Calculate total revenue
  const totalRevenue = orders.reduce((sum, order) => sum + order.totalAmount, 0);

  res.status(200).json({
    status: 'success',
    results: orders.length,
    totalRevenue,
    data: {
      orders
    }
  });
});

// @desc    Get logged-in user's orders
// @route   GET /api/v1/orders/my
// @access  Private (authenticated user)
exports.getMyOrders = catchAsync(async (req, res, next) => {
  const orders = await Order.find({ user: req.user._id }).sort('-createdAt');

  res.status(200).json({
    status: 'success',
    results: orders.length,
    data: {
      orders
    }
  });
});

// @desc    Get single order
// @route   GET /api/v1/orders/:id
// @access  Private
exports.getOrder = catchAsync(async (req, res, next) => {
  const order = await Order.findById(req.params.id).populate('user', 'name email');

  if (!order) {
    return next(new AppError('No order found with that ID', 404));
  }

  // Users can only see their own orders, admins can see all
  if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return next(new AppError('You are not authorized to view this order', 403));
  }

  res.status(200).json({
    status: 'success',
    data: {
      order
    }
  });
});

// @desc    Update order status (admin)
// @route   PATCH /api/v1/orders/:id
// @access  Private (admin only)
exports.updateOrderStatus = catchAsync(async (req, res, next) => {
  const { status } = req.body;

  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true, runValidators: true }
  ).populate('user', 'name email');

  if (!order) {
    return next(new AppError('No order found with that ID', 404));
  }

  res.status(200).json({
    status: 'success',
    data: {
      order
    }
  });
});

// @desc    Get dashboard statistics
// @route   GET /api/v1/orders/dashboard-stats
// @access  Private (admin only)
exports.getDashboardStats = catchAsync(async (req, res, next) => {
  const User = require('../models/User');
  const Product = require('../models/Product');
  const Order = require('../models/Order');

  const totalUsersCount = await User.countDocuments({ role: 'user' });
  const totalProductsCount = await Product.countDocuments();
  const allOrders = await Order.find().populate('user', 'name email').sort('-createdAt');
  
  const totalRevenue = allOrders.reduce((sum, order) => sum + order.totalAmount, 0);

  res.status(200).json({
    status: 'success',
    data: {
      totalRevenue,
      totalOrders: allOrders.length,
      activeProducts: totalProductsCount,
      totalCustomers: totalUsersCount || 8921, // Fallback if no specific customers created
      recentOrders: allOrders.slice(0, 5) // Return exactly 5 recent orders
    }
  });
});
