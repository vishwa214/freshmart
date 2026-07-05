import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

function OrderSuccess() {
  return (
    <>
      <Navbar />

      <div className="max-w-3xl mx-auto py-20 text-center">
        <h1 className="text-5xl font-bold text-green-600">
          🎉 Order Placed
        </h1>

        <p className="mt-6 text-xl">
          Thank you for shopping with Fresh Mart.
        </p>

        <Link
          to="/"
          className="inline-block mt-8 bg-green-600 text-white px-6 py-3 rounded-lg"
        >
          Back To Home
        </Link>
      </div>

      <Footer />
    </>
  );
}

export default OrderSuccess;