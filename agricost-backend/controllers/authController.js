import twilio from 'twilio';
import jwt from 'jsonwebtoken';

// Initialize Twilio client
const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const client = twilio(accountSid, authToken);

// Temporary in-memory store for OTPs (For production, use MongoDB or Redis)
const otpStore = new Map();

export const sendOTP = async (req, res) => {
  // Use 'phone' instead of 'phoneNumber' since that matches your frontend
  const { phone } = req.body;

  if (!phone) {
    return res.status(400).json({ error: "Phone number is required" });
  }

  // 1. Generate a 6-digit OTP
  const otp = Math.floor(100000 + Math.random() * 900000);

  // 2. Save the OTP (Here it expires after 5 minutes)
  otpStore.set(phone, {
    otp: otp.toString(),
    expiresAt: Date.now() + 5 * 60 * 1000 
  });

  try {
    // 3. Send the SMS via Twilio
    // Formatting the 'to' number to E.164. Assumes India (+91) if missing country code.
    let formattedPhone = phone.startsWith('+') ? phone : `+91${phone}`;
    let formattedTwilioNumber = process.env.TWILIO_PHONE_NUMBER.startsWith('+') 
                                ? process.env.TWILIO_PHONE_NUMBER 
                                : `+1${process.env.TWILIO_PHONE_NUMBER}`; // Usually Twilio numbers are US +1 if not specified

    await client.messages.create({
      body: `Your Agricost verification code is ${otp}. It will expire in 5 minutes.`,
      from: formattedTwilioNumber,
      to: formattedPhone
    });

    // Logging to terminal just in case Twilio SMS has issues, you can still test it
    console.log(`[Development] OTP for ${phone} is: ${otp}`);

    res.status(200).json({ success: true, message: "OTP sent successfully" });
  } catch (error) {
    console.error("Twilio Error Details:", error);
    // Even if Twilio fails (e.g. unverified number on free trial), log the OTP so you can still test frontend!
    console.log(`[Development Fallback] OTP for ${phone} is: ${otp}`);
    
    // We return 500 error here so frontend knows it failed
    res.status(500).json({ success: false, message: "Twilio Failed to send OTP", error: error.message });
  }
};

export const verifyOTP = async (req, res) => {
  const { phone, otp } = req.body;

  const storedData = otpStore.get(phone);

  if (!storedData) {
    return res.status(400).json({ error: "OTP not found or expired" });
  }

  if (Date.now() > storedData.expiresAt) {
    otpStore.delete(phone);
    return res.status(400).json({ error: "OTP has expired" });
  }

  if (storedData.otp === otp) {
    // OTP matches! Clear it out so it can't be reused.
    otpStore.delete(phone);

    // RESTORED: Generate the JWT Token like you had before
    const token = jwt.sign(
      { phone },
      process.env.JWT_SECRET || 'fallback_secret',
      { expiresIn: "7d" }
    );

    return res.status(200).json({ 
      success: true, 
      message: "Phone number verified successfully!",
      token,
      user: { phone } 
    });
  } else {
    return res.status(400).json({ error: "Invalid OTP" });
  }
};
