const router = require('express').Router();
const { createOrder, getMyOrders, getOrder } = require('../controllers/orderController');
const { protect } = require('../middleware/auth');

router.post('/',    protect, createOrder);
router.get('/',     protect, getMyOrders);
router.get('/:id',  protect, getOrder);

module.exports = router;
