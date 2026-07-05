const User = require("../models/User");
const generateToken = require("../utils/generateToken");

const sendOTP = async (req, res) => {
res.json({
success: true,
otp: "123456",
message: "OTP sent successfully",
});
};

const verifyOTP = async (req, res) => {
try {
const { phone, otp } = req.body;


if (otp !== "123456") {
  return res.status(400).json({
    success: false,
    message: "Invalid OTP",
  });
}

let user = await User.findOne({ phone });

if (!user) {
  user = await User.create({
    phone,
    isVerified: true,
  });
}

const token = generateToken(user._id, user.role);

res.json({
  success: true,
  message: "Login Successful",
  token,
  user,
});


} catch (error) {
res.status(500).json({
success: false,
message: error.message,
});
}
};

module.exports = {
sendOTP,
verifyOTP,
};
