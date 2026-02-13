let cart = [
  { id: 1, product: "Laptop", quantity: 1 }
];

// GET /cart
exports.getCartItems = (req, res) => {
  res.json(cart);
};

// POST /cart
exports.addToCart = (req, res) => {
  const newItem = {
    id: cart.length + 1,
    product: req.body.product,
    quantity: req.body.quantity
  };

  cart.push(newItem);
  res.status(201).json(newItem);
};
