const Order   = require('../models/Order');
const Product = require('../models/Product');

// POST /api/orders  (protected)
const createOrder = async (req, res, next) => {
  try {
    const { items, shipping_address, notes } = req.body;

    if (!items?.length) return res.status(400).json({ message: 'No items in order' });

    // Validate products & build line items
    const lineItems = [];
    let subtotal = 0;

    for (const item of items) {
      const product = await Product.findById(item.product);
      if (!product || !product.is_active) {
        return res.status(400).json({ message: `Product ${item.product} not found` });
      }
      if (product.stock < item.quantity) {
        return res.status(400).json({ message: `Insufficient stock for ${product.name}` });
      }
      lineItems.push({ product: product._id, name: product.name, price: product.price, quantity: item.quantity });
      subtotal += product.price * item.quantity;
    }

    const shipping_cost = subtotal >= 60 ? 0 : 8;
    const total = subtotal + shipping_cost;

    const order = await Order.create({
      user: req.user._id,
      items: lineItems,
      shipping_address,
      subtotal,
      shipping_cost,
      total,
      notes,
    });

    // Decrement stock
    for (const item of items) {
      await Product.findByIdAndUpdate(item.product, { $inc: { stock: -item.quantity } });
    }

    res.status(201).json(order);
  } catch (err) {
    next(err);
  }
};

// GET /api/orders  (protected — own orders)
const getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate('items.product', 'name slug')
      .sort('-createdAt');
    res.json(orders);
  } catch (err) {
    next(err);
  }
};

// GET /api/orders/:id  (protected)
const getOrder = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id).populate('items.product', 'name slug image_url');
    if (!order) return res.status(404).json({ message: 'Order not found' });
    if (order.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorised' });
    }
    res.json(order);
  } catch (err) {
    next(err);
  }
};

// --- Admin ---

// GET /api/admin/orders
const getAllOrders = async (req, res, next) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const filter = status ? { status } : {};
    const skip   = (Number(page) - 1) * Number(limit);
    const total  = await Order.countDocuments(filter);
    const orders = await Order.find(filter)
      .populate('user', 'name email')
      .sort('-createdAt')
      .skip(skip)
      .limit(Number(limit));
    res.json({ total, page: Number(page), pages: Math.ceil(total / limit), orders });
  } catch (err) {
    next(err);
  }
};

// PUT /api/admin/orders/:id/status
const updateOrderStatus = async (req, res, next) => {
  try {
    const { status, payment_status } = req.body;
    const update = {};
    if (status)         update.status         = status;
    if (payment_status) update.payment_status = payment_status;

    const order = await Order.findByIdAndUpdate(req.params.id, update, { new: true });
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json(order);
  } catch (err) {
    next(err);
  }
};

module.exports = { createOrder, getMyOrders, getOrder, getAllOrders, updateOrderStatus };
