import "../styles/navbar.css";
import farmer from "../assets/farmer.png";
import { useEffect, useState } from "react";
import { useNavigate ,Link} from "react-router-dom";

export default function Navbar() {
  const [showMenu, setShowMenu] = useState(false);

  const [user, setUser] = useState(null);

  useEffect(() => {
  const storedUser = JSON.parse(localStorage.getItem("user"));
  console.log(storedUser); // check browser console
  setUser(storedUser);
}, []);

  const navigate = useNavigate();

  const handleContactClick = () => {
    navigate("/#contact");
  };

  return (
    <header className="navbar">
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.0.1/css/all.min.css" integrity="sha512-2SwdPD6INVrV/lHTZbO2nodKhrnDdJK9/kg2XD1r9uGqPo1cUbujc+IYdlYdEErWNu69gVcYgdxlmVmzTWnetw==" crossorigin="anonymous" referrerpolicy="no-referrer" />

      <div className="logo">
        <img src={farmer} alt="" />
        <h1>AGRICOST</h1>
        <h3>Fresh Food, Healthy Life</h3>
        
      </div>
      <div className="navbar_pages">
          <ul>
          <Link to="./"><li>Home</li></Link>
          <Link to="./categories"><li>Categories</li></Link>
          <Link to="./warehouses"><li>WareHouse</li></Link>
          <Link to="./#contact"><li onClick={handleContactClick}>About Us</li></Link>
          <Link to="./#contact"><li onClick={handleContactClick}>Contacts</li></Link>

        </ul>
        </div>

      {/* ✅ Conditional Rendering */}
      {user ? (
  <div className="btn_actions">

    <a href="/cart">
      <h4 className="cart">
        <i className="fa-solid fa-cart-shopping"></i> Carts
      </h4>
    </a>

    <div className="profile_container">
      <div
        className="profile_icon"
        onClick={() => setShowMenu(!showMenu)}
      >
        <i className="fa-solid fa-circle-user"></i>
        <span>{user.name}</span>
      </div>

      {showMenu && (
        <div className="dropdown_menu">

          <Link to="/profile">
            <i className="fa-solid fa-user"></i>
            Profile
          </Link>

          <Link to="/orders">
            <i className="fa-solid fa-box"></i>
            Orders
          </Link>

          <button
            onClick={() => {
              localStorage.removeItem("user");
              setUser(null);
              window.location.href = "/";
            }}
          >
            <i className="fa-solid fa-right-from-bracket"></i>
            Logout
          </button>

        </div>
      )}
    </div>
  </div>
) : (
  <div className="btn_actions">

    <Link to="/cart">
      <h4 className="cart">
        <i className="fa-solid fa-cart-shopping"></i> Carts
      </h4>
    </Link>

    <Link to="/signup">
      <button>Sign Up</button>
    </Link>

    <Link to="/login">
      <button>Login</button>
    </Link>

  </div>
)}

    </header>
  );
}
