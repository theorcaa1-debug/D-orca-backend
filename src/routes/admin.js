const router = require('express').Router();
const { getAllOrders, updateOrderStatus } = require('../controllers/orderController');
const { getContacts, updateContact }      = require('../controllers/contactController');
const { protect, adminOnly }              = require('../middleware/auth');

router.use(protect, adminOnly);

// Orders
router.get('/orders',              getAllOrders);
router.put('/orders/:id/status',   updateOrderStatus);

// Contacts
router.get('/contacts',            getContacts);
router.put('/contacts/:id',        updateContact);

module.exports = router;
