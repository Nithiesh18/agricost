import Navbar from "../components/Navbar";
import "../styles/checkout.css";
import { useLocation } from "react-router-dom";
import { useState } from "react";
import api from "../api/api";

// Payment Icons
import gpay from "../assets/google-pay (1).png";
import phonepe from "../assets/phonepe.png";
import paytm from "../assets/paytm.png";
import netBank from "../assets/online-banking.png";

export default function Checkout() {

  /* ==============================
     RECEIVE DATA FROM CART PAGE
  ============================== */
  const location = useLocation();
  const {
    cartItems = [],
    warehouseName = "Warehouse",
  } = location.state || {};

  /* ==============================
     STATE
  ============================== */
  const [paymentMethod, setPaymentMethod] = useState("");

  /* ==============================
     CALCULATIONS
  ============================== */
  const itemTotal = cartItems.reduce(
    (total, item) =>
      total + item.price * item.weight * item.qty,
    0
  );

  const deliveryCharge = itemTotal > 0 ? 20 : 0;
  const finalTotal = itemTotal + deliveryCharge;

  /* ==============================
     PAYMENT IMAGES
  ============================== */
  const paymentImages = {
    "Google Pay": gpay,
    PhonePe: phonepe,
    Paytm: paytm,
    "Net Banking": netBank,
  };

  /* ==============================
     PLACE ORDER FUNCTION
  ============================== */
  const handlePayment = async () => {
    if (!paymentMethod) {
      alert("Please select a payment method");
      return;
    }

    try {
      const res = await api.post("/order", {
        cartItems,
        paymentMethod,
      });

      alert(`Order Placed ✅
Order ID: ${res.data.orderId}`);
    } catch (error) {
      console.error(error);
      alert("Payment Failed ❌");
    }
  };

  /* ==============================
     UI
  ============================== */
  return (
    <>
      <Navbar />

      <div className="checkout-container">

        {/* ================= ORDER CARD ================= */}
        <div className="checkout-card">
          <h2>{warehouseName}</h2>

          {cartItems.map((item) => (
            <div className="checkout-item" key={item.id}>
              <span>• {item.name}</span>
              <span>{item.weight} kg</span>

              <div className="qty-badge">{item.qty}</div>

              <span className="price">
                ₹{item.price * item.weight * item.qty}
              </span>
            </div>
          ))}

          <button className="coupon-btn">
            View all coupons
          </button>
        </div>

        {/* ================= DELIVERY DETAILS ================= */}
        <div className="details-box">
          <div className="row">🚴 Delivery in 20–25 mins</div>

          <div className="row">
            📍 Delivery at Home <span>›</span>
          </div>

          <div className="row">
            👤 Raja S | 8681893048 <span>›</span>
          </div>

          <div className="row total">
            🧾 Item Total
            <strong>₹{itemTotal}</strong>
          </div>

          <div className="row">
            🚚 Delivery Charge
            <strong>₹{deliveryCharge}</strong>
          </div>
        </div>

        {/* ================= PAYMENT SECTION ================= */}
        <div className="payment-bar">

          <div className="gpay">

            {/* Selected Payment Preview */}
            <div className="payment-preview">
              {paymentMethod && (
                <img
                  src={paymentImages[paymentMethod]}
                  alt={paymentMethod}
                />
              )}
            </div>

            {/* Payment Dropdown */}
            <select
              className="payment-select"
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
            >
              <option value="">Choose Payment Option</option>
              <option value="Google Pay">Google Pay</option>
              <option value="PhonePe">PhonePe</option>
              <option value="Paytm">Paytm</option>
              <option value="Net Banking">Net Banking</option>
            </select>
          </div>

          {/* Place Order Button */}
          <button
            className="place-order"
            onClick={handlePayment}
          >
            <div>
              <strong>₹{finalTotal}</strong>
              <span>Total</span>
            </div>

            <span>Place Order →</span>
          </button>

        </div>
      </div>
    </>
  );
}