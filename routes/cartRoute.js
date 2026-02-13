const express = require('express');
const router = express.Router();

const cartController = require('../controllers/cartController');
const validateCart = require('../middleware/validateCart');

router.get('/', cartController.getCartItems);
router.post('/', cartController.addToCart);
router.post('/', validateCart, cartController.addToCart);

module.exports = router;
