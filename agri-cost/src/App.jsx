import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import OTP from "./pages/OTP";
import Categories from "./pages/Categories";
import Warehouses from "./pages/Warehouses";
import WarehouseDetails from "./pages/WarehouseDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";





export default function App() {
return (
<BrowserRouter>
<Routes>
<Route path="/" element={<Home />} />
<Route path="/signup" element={<Register />} />
<Route path="/login" element={<Login />} />
<Route path="/otp" element={<OTP />} />
<Route path="/categories" element={<Categories />} />
<Route path="/warehouses" element={<Warehouses />} />
<Route path="/warehouse/:id" element={<WarehouseDetails />} />
<Route path="/cart" element={<Cart />} />
<Route path="/checkout" element={<Checkout />} />

</Routes>
</BrowserRouter>
);
}