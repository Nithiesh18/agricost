import { useState } from "react";
import "../styles/warehouse.css";
import { useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

export default function WarehouseDetails() {
    const location = useLocation();
    const { name,time } = location.state || {};

    const [cart, setCart] = useState({});
    const navigate = useNavigate();

  // ---------------- PRODUCTS DATA ----------------
  const products = [
    { id: 1, name: "Tomato", price: 30, category: "Vegetables" },
    { id: 2, name: "Onion", price: 30, category: "Vegetables" },
    { id: 3, name: "Beetroot", price: 30, category: "Vegetables" },
    { id: 4, name: "Potato", price: 30, category: "Vegetables" },
    { id: 5, name: "Radish", price: 30, category: "Vegetables" },
    { id: 6, name: "Carrot", price: 30, category: "Vegetables" },
    { id: 7, name: "Cucumber", price: 30, category: "Vegetables" },
    { id: 8, name: "Pumpkin", price: 30, category: "Vegetables" },
    { id: 9, name: "Bottle Guard", price: 30, category: "Vegetables" },
    { id: 10, name: "Sweet Potato", price: 30, category: "Vegetables" },
    { id: 11, name: "Apple", price: 30, category: "Fruits" },
    { id: 12, name: "Mango", price: 30, category: "Fruits" },
    { id: 13, name: "Grapes", price: 30, category: "Fruits" },
    { id: 14, name: "Banana", price: 30, category: "Fruits" },
    { id: 15, name: "Guava", price: 30, category: "Fruits" },
    { id: 16, name: "Orange", price: 30, category: "Fruits" },
    { id: 17, name: "Lemon", price: 30, category: "Fruits" },
    { id: 18, name: "Strawberry", price: 30, category: "Fruits" },
    { id: 19, name: "Watermelon", price: 30, category: "Fruits" },
    { id: 20, name: "Rice", price: 30, category: "Grains" },
    { id: 21, name: "Wheat", price: 30, category: "Grains" },
    { id: 22, name: "Corn", price: 30, category: "Grains" },
    { id: 23, name: "Kambu", price: 30, category: "Grains" },
    { id: 24, name: "Thinai", price: 30, category: "Grains" },
    { id: 25, name: "Samai", price: 30, category: "Grains" },
    { id: 26, name: "Varagu", price: 30, category: "Grains" },
    { id: 27, name: "Ragi", price: 30, category: "Grains" },
    { id: 28, name: "Toor Dal", price: 30, category: "Dhals" },
    { id: 29, name: "Udar Dal", price: 30, category: "Dhals" },
    { id: 30, name: "Moong Dal", price: 30, category: "Dhals" },
    { id: 31, name: "Channa Dal", price: 30, category: "Dhals" },
    { id: 32, name: "Masoor Dal", price: 30, category: "Dhals" },
  ];

  const weightOptions = [
  { label: "1 kg", value: 1 },
  { label: "3/4 kg", value: 0.75 },
  { label: "1/2 kg", value: 0.5 },
  { label: "1/4 kg", value: 0.25 }
];
const addItem = (product, weight = 1) => {
  setCart(prev => ({
    ...prev,
    [product.id]: {
      ...product,
      weight,
      qty: (prev[product.id]?.qty || 0) + 1
    }
  }));
};
const changeWeight = (id, weight) => {
  setCart(prev => ({
    ...prev,
    [id]: { ...prev[id], weight }
  }));
};
const cartTotal = Object.values(cart)
  .reduce(
    (sum, item) =>
      sum + item.price * item.weight * item.qty,
    0
  );

  // ---------------- INCREASE ----------------
  const increaseQty = (id) => {
    setCart(prev => ({
      ...prev,
      [id]: { ...prev[id], qty: prev[id].qty + 1 }
    }));
  };

  // ---------------- DECREASE ----------------
  const decreaseQty = (id) => {
    setCart(prev => {
      const updated = { ...prev };
      updated[id].qty -= 1;
      if (updated[id].qty <= 0) delete updated[id];
      return updated;
    });
  };

  // ---------------- MATHEMATICAL CALCULATIONS ----------------

  // Total Items Equation: Σ quantity
  const totalItems = Object.values(cart)
    .reduce((sum, item) => sum + item.qty, 0);

  // ---------------- CATEGORY GROUPING ----------------
  const categories = [...new Set(products.map(p => p.category))];

  return (
    <>
    <Navbar/>
    <div className="container">
        <div className="warehouse_name"> 
            <h2>{name}</h2>
            <p>{time}</p>
            <p>🚴25-30 mins</p>
        </div>
      

      {categories.map(category => (
        <div key={products.id}>
          <h3 className="category_name">{category}</h3>

          {products
            .filter(p => p.category === category)
            .map(product => {

              const qty = cart[product.id]?.qty || 0;

              return (
                <div className="product-row" key={product.id}>
                    <span>{product.name}</span>

                  <div className="product_price">
                    <span>
                        ₹{product.price}
                    </span>

                    <select
                        className="weight-select"
                        value={cart[product.id]?.weight || 1}
                        onChange={(e) =>
                        changeWeight(product.id, Number(e.target.value))
                        }
                    >
                        {weightOptions.map(w => (
                        <option key={w.value} value={w.value}>
                            {w.label}
                        </option>
                        ))}
                    </select>
                    </div>
                  

                  {qty === 0 ? (
                    <button
                      className="add-btn"
                      onClick={() => addItem(product)}
                    >
                      ADD
                    </button>
                  ) : (
                    <div className="qty-box">
                      <button onClick={() => decreaseQty(product.id)}>−</button>
                      <span>{qty}</span>
                      <button onClick={() => increaseQty(product.id)}>+</button>
                    </div>
                  )}

                </div>
              );
            })}
        </div>
      ))}

      {/* FLOATING CART BAR */}
      {totalItems > 0 && (
        <div className="cart-bar">
          <span>{totalItems} items added</span>
          <span>₹{cartTotal}</span>
          <button onClick={() =>
              navigate("/cart", {state: {cart,warehouseName: name,time}})}>
            View Cart →
          </button>
        </div>
      )}

    </div>
    </>
  );
}