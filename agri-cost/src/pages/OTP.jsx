import React, { useRef, useState, useEffect } from "react";
import "../styles/auth.css";
import farmer from "../assets/farmer.png";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../api/api";

const OTP = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const phone = location.state?.phone;

  const [otp, setOtp] = useState(["", "", "", ""]);
  const [timeLeft, setTimeLeft] = useState(30);
  const inputRef = useRef([]);

  // 🔒 If no phone number, redirect back to login
  useEffect(() => {
    if (!phone) {
      navigate("/login");
    }
  }, [phone, navigate]);

  // ⏳ Countdown timer
  useEffect(() => {
    if (timeLeft === 0) return;

    const timer = setTimeout(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft]);

  // 🔢 Handle OTP input change
  const handleChange = (e, index) => {
    const value = e.target.value;

    if (!/^[0-9]?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto move to next input
    if (value && index < otp.length - 1) {
      inputRef.current[index + 1]?.focus();
    }
  };

  // ⌫ Handle backspace navigation
  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRef.current[index - 1]?.focus();
    }
  };

  // ✅ Verify OTP
  const handleSubmit = async () => {
    const enteredOTP = otp.join("");

    if (enteredOTP.length !== 4) {
      alert("Enter complete OTP");
      return;
    }

    try {
      const res = await api.post("/auth/verify-otp", {
        phone,
        otp: enteredOTP,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      alert("Login Successful ✅");
      navigate("/");

    } catch (err) {
      console.error(err);
      alert("Incorrect or Expired OTP ❌");
    }
  };

  // 🔄 Resend OTP
  const handleResend = async () => {
    if (timeLeft !== 0) return;

    try {
      await api.post("/auth/send-otp", { phone });

      setTimeLeft(30);
      setOtp(["", "", "", ""]);
      inputRef.current[0]?.focus();

      alert("New OTP Sent ✅");

    } catch (err) {
      console.error(err);
      alert("Failed to resend OTP");
    }
  };

  return (
    <div className="logo_side">
      <img src={farmer} alt="farmer" width="300" />
      <h1>AGRICOST</h1>
      <h2 className="text">Great Vegetables is just a swipe away.</h2>

      <div className="otp_container">
        <h2 className="otp_header">OTP Verification</h2>
        <p>Enter the 4-digit OTP sent to {phone}</p>

        <div className="otp-boxes">
          {otp.map((digit, index) => (
            <input
              key={index}
              type="text"
              maxLength="1"
              value={digit}
              ref={(el) => (inputRef.current[index] = el)}
              onChange={(e) => handleChange(e, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
            />
          ))}
        </div>

        <p className="timer">
          00:{timeLeft < 10 ? `0${timeLeft}` : timeLeft}
        </p>

        <h3>
          OTP Not received?{" "}
          <span
            className="resend"
            style={{
              color: timeLeft === 0 ? "green" : "gray",
              cursor: timeLeft === 0 ? "pointer" : "not-allowed",
            }}
            onClick={handleResend}
          >
            Resend
          </span>
        </h3>

        <button className="verify-btn" onClick={handleSubmit}>
          Verify OTP
        </button>
      </div>
    </div>
  );
};

export default OTP;