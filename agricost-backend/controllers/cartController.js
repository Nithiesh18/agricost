let cart = [];

export const addToCart = (req, res) => {
  const item = req.body;
  cart.push(item);
  res.json({ success: true, cart });
};

export const getCart = (req, res) => {
  res.json(cart);
};

export const clearCart = (req, res) => {
  cart = [];
  res.json({ message: "Cart cleared" });
};