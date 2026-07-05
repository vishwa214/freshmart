import axios from "axios";

const API = axios.create({
baseURL: "http://localhost:5000/api",
});

export const sendOTP = async (phone) => {
const response = await API.post("/auth/send-otp", {
phone,
});

return response.data;
};

export const verifyOTP = async (phone, otp) => {
const response = await API.post("/auth/verify-otp", {
phone,
otp,
});

return response.data;
};
