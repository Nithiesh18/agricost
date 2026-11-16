let orders = [];

export const createOrder = (req, res) => {
  const { cartItems, paymentMethod } = req.body;

  const newOrder = {
    id: Date.now(),
    cartItems,
    paymentMethod,
    status: "Placed"
  };

  orders.push(newOrder);

  res.json({
    success: true,
    order: newOrder
  });
};