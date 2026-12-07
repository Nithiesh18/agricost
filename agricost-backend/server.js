// import express from "express";
// import cors from "cors";
// import dotenv from "dotenv";

// import authRoutes from "./routes/authRoutes.js";
// import cartRoutes from "./routes/cartRoutes.js";
// import orderRoutes from "./routes/orderRoutes.js";
// import warehouseRoutes from "./routes/warehouseRoutes.js";


// dotenv.config();

// const app = express();

// app.use(cors());
// app.use(express.json());

// // ROUTES
// app.use("/api/auth", authRoutes);
// app.use("/api/cart", cartRoutes);
// app.use("/api/order", orderRoutes);
// app.use("/api/warehouses", warehouseRoutes);

// app.get("/", (req, res) => {
//   res.send("Agricost Backend Running ✅");
// });

// const PORT = 5000;
// app.listen(PORT, () =>
//   console.log(`Server running on port ${PORT}`)
// );

import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import nodemailer from "nodemailer";
import bcrypt from "bcryptjs";
import User from "./models/User.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors({
    origin: [
        "http://localhost:3000",
        "https://agricost-frontend.onrender.com"
    ],
    credentials: true
}));

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// Store OTPs temporarily
const otpStore = {};

// Email Transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// SEND OTP
app.post("/send-otp", async (req, res) => {
  try {
    const { email } = req.body;

    console.log("Email received:", email);

    const otp = Math.floor(100000 + Math.random() * 900000);

    // Store OTP
    otpStore[email] = otp;

    console.log("Generated OTP:", otp);

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Agricost Verification",
      html: `<h2>Your OTP is ${otp}</h2>`,
    });

    res.json({
      success: true,
      message: "OTP sent successfully",
    });
  } catch (err) {
    console.error("SEND OTP ERROR:", err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

app.post("/login", async (req, res) => {

    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
        return res.status(400).json({
            message: "User not found"
        });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        return res.status(400).json({
            message: "Wrong Password"
        });
    }

    res.json({
        success: true,
        user: {
            name: user.username,
            email: user.email
        }
    });

});

// REGISTER
app.post("/register", async (req, res) => {
  try {
    const { username, email, password, otp } = req.body;

    console.log("Stored OTP:", otpStore[email]);
    console.log("Received OTP:", otp);

    // Verify OTP
    if (otpStore[email] != otp) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP",
      });
    }

    // Check existing user
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email already registered",
      });
    }

    // Hash password
    const hashPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = new User({
      username,
      email,
      password: hashPassword,
    });

    await user.save();

    // Delete OTP after successful registration
    delete otpStore[email];

    res.json({
      success: true,
      message: "Registration Successful",
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
});
app.get("/", (req, res) => {
  res.send("AgriCost Backend is Running!");
});

// Server
// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server Running on port ${PORT}`);
});