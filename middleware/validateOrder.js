const validateOrder = (req, res, next) => {
  const { product, quantity } = req.body;

  if (!product || !quantity) {
    return res.status(400).json({
      message: "Product and quantity are required"
    });
  }

  next();
};

module.exports = validateOrder;
