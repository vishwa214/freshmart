import { useState } from "react";
import { sendOTP, verifyOTP } from "../services/authService";
import { useNavigate } from "react-router-dom";
function Login() {
const [phone, setPhone] = useState("");
const [otp, setOtp] = useState("");
const [showOTP, setShowOTP] = useState(false);
const navigate = useNavigate();

const handleSendOTP = async () => {
try {
await sendOTP(phone);
setShowOTP(true);
alert("OTP Sent Successfully");
} catch (error) {
alert("Failed to send OTP");
}
};

const handleVerifyOTP = async () => {
try {
const data = await verifyOTP(phone, otp);

  localStorage.setItem("token", data.token);
localStorage.setItem("user", JSON.stringify(data.user));

  alert("Login Successful");
navigate("/");
} catch (error) {
  alert("Invalid OTP");
}


};

return ( <div className="min-h-screen flex items-center justify-center bg-green-50"> <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md"> <h1 className="text-3xl font-bold text-center text-green-700">
Fresh Mart Login </h1>


    <input
      type="tel"
      placeholder="Mobile Number"
      value={phone}
      onChange={(e) => setPhone(e.target.value)}
      className="w-full mt-6 border rounded-lg px-4 py-3"
    />

    {!showOTP ? (
      <button
        onClick={handleSendOTP}
        className="w-full mt-4 bg-green-600 text-white py-3 rounded-lg"
      >
        Send OTP
      </button>
    ) : (
      <>
        <input
          type="text"
          placeholder="Enter OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          className="w-full mt-4 border rounded-lg px-4 py-3"
        />

        <button
          onClick={handleVerifyOTP}
          className="w-full mt-4 bg-green-600 text-white py-3 rounded-lg"
        >
          Verify OTP
        </button>
      </>
    )}
  </div>
</div>


);
}

export default Login;
