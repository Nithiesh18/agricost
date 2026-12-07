import Navbar from "../components/Navbar";
import "../styles/cart.css";
import { useLocation } from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Cart() {

  // RECEIVE DATA FROM WarehouseDetails
  const location = useLocation();
  const { cart = {}, warehouseName } = location.state || {};

  // ✅ LOCAL STATE (so we can delete items)
  const [cartData, setCartData] = useState(cart);

  const cartItems = Object.values(cartData);
  const navigate = useNavigate();

  // ---------------- DELETE ITEM ----------------
  const deleteItem = (id) => {
    setCartData(prev => {
      const updated = { ...prev };
      delete updated[id];
      return updated;
    });
  };

  // ---------------- CALCULATIONS ----------------
  const totalItems = cartItems.reduce(
    (sum, item) => sum + item.qty,
    0
  );

  const grandTotal = cartItems.reduce(
    (sum, item) =>
      sum + item.price * item.weight * item.qty,
    0
  );

  const avgOrderValue =
    totalItems > 0 ? (grandTotal / totalItems).toFixed(2) : 0;

  // ---------------- UI ----------------
  return (
    <>
      <Navbar />

      <div className="cart-container">

        <h2 className="your_cart">Your Cart</h2>

        {cartItems.length === 0 ? (
          <p>No items added yet.</p>
        ) : (
          cartItems.map(item => (
            <div className="order-card" key={item.id}>

              <div className="order-info">
                <h4>{item.name}</h4>
                <p>{warehouseName}</p>
                <medium>
                  {item.qty} × {item.weight} kg
                </medium>

                {/* ✅ DELETE BUTTON */}
                <button
                  className="delete-btn"
                  onClick={() => deleteItem(item.id)}
                >
                  ❌  Delete
                </button>
              </div>

              <div className="order-price">
                ₹{item.price * item.qty * item.weight}
              </div>

            </div>
          ))
        )}

        {/* SUMMARY */}
        <div className="summary-box">
            <div className="details">
                <p>Total Items: {totalItems}</p>
                <p>Grand Total: ₹{grandTotal}</p>
                <p>Average Item Value: ₹{avgOrderValue}</p>
            </div>

            <button
              className="pay_btn" onClick={() => navigate("/checkout", {
                state: {
                cartItems,warehouseName
              }
               })
              }>
  Pay ₹{grandTotal}
</button>
        </div>

      </div>
    </>
  );
}