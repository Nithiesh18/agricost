
import { useState } from "react";
import axios from "axios";
import { useNavigate,Link } from "react-router-dom";
import '../styles/register.css';
import farmer from '../assets/farmer-Photoroom.png';


function Register() {
     const navigate = useNavigate();


    const [username,setUsername] = useState("");
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const [otp,setOtp] = useState("");

    const sendOtp = async ()=>{

        const res = await axios.post(
            "http://localhost:3000/send-otp",
            {email}
        );

        alert(res.data.message);
    };


   const register = async () => {
  try {
    const res = await axios.post(
      "http://localhost:3000/register",
      {
        username,
        email,
        password,
        otp,
      }
    );

    localStorage.setItem(
      "user",
      JSON.stringify({
        name: username,
        email: email,
      })
    );

    alert(res.data.message);

    navigate("/");

  } catch (err) {
    alert(err.response?.data?.message);
  }
};


    return(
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
            <h1 className="register-text">Register</h1>

            <input
            type="text"
            placeholder="Username"
            onChange={(e)=>setUsername(e.target.value)}
            />

            <br /><br />

            <input
            type="email"
            placeholder="Email"
            onChange={(e)=>setEmail(e.target.value)}
            />

            <button onClick={sendOtp} className="send-otp">
                Send OTP
            </button>

            <br /><br />

            <input
            type="text"
            placeholder="Enter OTP"
            onChange={(e)=>setOtp(e.target.value)}
            />

            <br /><br />

            <input
            type="password"
            placeholder="Password"
            onChange={(e)=>setPassword(e.target.value)}
            />

            <br /><br />

            <button onClick={register} className="register-buuton">
                Register
            </button>

            <Link to="/login"><span className="already">Already have account?</span></Link>

        </div>
    </div>

        </>
    )
}

export default Register;