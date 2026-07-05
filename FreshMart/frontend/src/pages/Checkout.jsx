import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

function Checkout() {
  const cart =
    JSON.parse(localStorage.getItem("cart")) || [];

  const total = cart.reduce(
    (sum, item) =>
      sum + item.price * (item.quantity || 1),
    0
  );

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
const [paymentMethod, setPaymentMethod] =
  useState("COD");
  const [paymentProof, setPaymentProof] =
  useState(null);
  const [email, setEmail] =
  useState("");

  const applyCoupon = () => {
    if (coupon === "WELCOME10") {
      setDiscount(total * 0.1);
      alert("10% Discount Applied");
    } else if (coupon === "SAVE50") {
      setDiscount(50);
      alert("₹50 Discount Applied");
    } else if (coupon === "FRESH20") {
      setDiscount(total * 0.2);
      alert("20% Discount Applied");
    } else {
      alert("Invalid Coupon");
    }
  };

  const placeOrder = async () => {
    
    
    if (
  !name ||
  !email ||
  !phone ||
  !address
) {
  toast.error(
    "Please fill all fields"
  );
  return;
}
const emailRegex =
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!emailRegex.test(email)) {
  toast.error(
    "Please enter a valid email"
  );
  return;
}
if (
  paymentMethod === "UPI"
) {
  const confirmPayment =
    window.confirm(
      "Have you completed the payment?"
    );

  if (!confirmPayment) {
    return;
  }
}
if (
  paymentMethod === "UPI" &&
  !paymentProof
) {
  toast.error(
    "Please upload payment screenshot"
  );
  return;
}
    try {
      const finalAmount =
        total - discount;

      const orderData = {
  customerName: name,
  phone,
  address,
  email,
  products: cart,
  totalAmount: finalAmount,
  coupon,
  discount,
  paymentMethod,
  paymentProof:
    paymentProof?.name || "",
};

      await axios.post(
        "http://localhost:5000/api/orders",
        orderData
      );

      localStorage.removeItem("cart");
      toast.success(
  "Order Placed Successfully"
);


      navigate("/order-success");
    } catch (error) {
      console.error(error);

      toast.error("Failed to place order");
    }
  };
  

  return (
    <>
      <Navbar />

      <section className="max-w-4xl mx-auto py-16 px-4">
        <h1 className="text-4xl font-bold mb-8">
          Checkout
        </h1>

        <div className="bg-white p-6 rounded-xl shadow">
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
            className="w-full border p-3 rounded mb-4"
          />
          <input
  type="email"
  placeholder="Email Address"
  value={email}
  onChange={(e) =>
    setEmail(e.target.value)
  }
  className="w-full border p-3 rounded mb-4"
/>

          <input
            type="tel"
            placeholder="Mobile Number"
            value={phone}
            onChange={(e) =>
              setPhone(e.target.value)
            }
            className="w-full border p-3 rounded mb-4"
          />

          <textarea
            placeholder="Delivery Address"
            value={address}
            onChange={(e) =>
              setAddress(e.target.value)
            }
            className="w-full border p-3 rounded mb-4"
            rows="4"
          ></textarea>

          <h2 className="text-2xl font-bold mb-4">
            Order Summary
          </h2>

          {cart.map((item, index) => (
            <div
              key={index}
              className="flex justify-between mb-2"
            >
              <span>
                {item.name}
                {item.quantity
                  ? ` x${item.quantity}`
                  : ""}
              </span>

              <span>
                ₹
                {item.price *
                  (item.quantity || 1)}
              </span>
            </div>
          ))}

          <hr className="my-4" />

          <div className="mt-4">
            <input
              type="text"
              placeholder="Enter Coupon Code"
              value={coupon}
              onChange={(e) =>
                setCoupon(
                  e.target.value
                )
              }
              className="border p-3 rounded-lg mr-2"
            />

            <button
              onClick={applyCoupon}
              className="bg-green-600 text-white px-4 py-3 rounded"
            >
              Apply Coupon
            </button>
          </div>

          <div className="mt-6 bg-green-50 p-4 rounded-lg">
            <p className="mb-2">
              Total:
              <span className="font-semibold">
                {" "}
                ₹{total}
              </span>
            </p>

            <p className="mb-2 text-green-700">
              Discount:
              <span className="font-semibold">
                {" "}
                ₹{discount}
              </span>
            </p>

            <h3 className="text-2xl font-bold">
              Final Amount:
              <span className="text-green-600">
                {" "}
                ₹{total - discount}
              </span>
            </h3>
          </div>
          <div className="mt-6">
  <h3 className="text-xl font-bold mb-3">
    Payment Method
  </h3>

  <label className="flex items-center gap-2 mb-3">
    <input
      type="radio"
      value="COD"
      checked={paymentMethod === "COD"}
      onChange={(e) =>
        setPaymentMethod(e.target.value)
      }
    />
    Cash On Delivery
  </label>

  <label className="flex items-center gap-2">
    <input
      type="radio"
      value="UPI"
      checked={paymentMethod === "UPI"}
      onChange={(e) =>
        setPaymentMethod(e.target.value)
      }
    />
    UPI Payment
  </label>
</div>
{paymentMethod === "UPI" && (
  <div className="mt-6 border rounded-xl p-6 bg-green-50">
    <h3 className="text-xl font-bold text-center mb-4">
      Scan & Pay
    </h3>

    <img
      src="/fampay-qr.jpeg"
      alt="UPI QR"
      className="w-72 mx-auto rounded-xl shadow-lg"
    />

    <p className="text-center mt-4 text-gray-700">
      Scan using FamPay,
      Google Pay, PhonePe or Paytm
    </p>

    <p className="text-center text-green-700 font-bold mt-2">
      Complete payment before placing order
    </p>
    <div className="mt-4">
  <label className="block font-semibold mb-2">
    Upload Payment Screenshot
  </label>

  <input
    type="file"
    accept="image/*"
    onChange={(e) =>
      setPaymentProof(
        e.target.files[0]
      )
    }
  />
</div>
{paymentProof && (
  <div className="mt-4">
    <img
      src={URL.createObjectURL(
        paymentProof
      )}
      alt="Payment Proof"
      className="w-64 mx-auto rounded-lg shadow"
    />
  </div>
)}
  </div>
)}

          <button
  onClick={placeOrder}
  className="w-full mt-6 bg-green-600 text-white py-3 rounded-lg"
>
  Place Order
</button>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Checkout;