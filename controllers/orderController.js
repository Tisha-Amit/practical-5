let orders = [
  { id: 1, product: "Mobile", quantity: 1, status: "Placed" }
];

// GET /orders
exports.getAllOrders = (req, res) => {
  res.json(orders);
};

// POST /orders
exports.createOrder = (req, res) => {
  const newOrder = {
    id: orders.length + 1,
    product: req.body.product,
    quantity: req.body.quantity,
    status: "Placed"
  };

  orders.push(newOrder);
  res.status(201).json(newOrder);
};
