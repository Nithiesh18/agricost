import { useState } from "react";
import axios from "axios";
import { useNavigate,Link } from "react-router-dom";
import '../styles/register.css';
import farmer from '../assets/farmer-Photoroom.png';

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const login = async () => {
    try {
      const res = await axios.post("http://localhost:3000/login", {
        email,
        password,
      });

      localStorage.setItem("user", JSON.stringify(res.data.user));

      alert("Login Successful ✅");
      navigate("/");
      window.location.reload();

    } catch (err) {
      alert(err.response?.data?.message);
    }
  };

  return (
    <>
    <div className="logo-text">
                    <img src={farmer} alt="" />
                    <div>
                        <h1>AGRICOST</h1>
                    <h3>Fresh Food, Healthy Life</h3>
                    </div>
                </div>
    <div className="register-body">
    <div className="register-container">
      <h1 className="register-text">Login</h1>

      <input
        type="email"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />

      <button onClick={login} className="register-buuton">Login</button>
      <Link to="/signup"><span className="already">Not have account?</span></Link>

      </div>
    </div>
    </>
  );
}