const express = require('express');
const router = express.Router();

const orderController = require('../controllers/orderController');
const validateOrder = require('../middleware/validateOrder');

router.get('/', orderController.getAllOrders);
router.post('/', orderController.createOrder);
router.post('/', validateOrder, orderController.createOrder);

module.exports = router;
