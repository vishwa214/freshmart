import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import OrderTracking from "../components/OrderTracking";

function MyOrders() {
  const [orders, setOrders] =
    useState([]);

  useEffect(() => {
    fetch(
      "http://localhost:5000/api/orders"
    )
      .then((res) => res.json())
      .then((data) => {
        setOrders(
          data.orders || []
        );
      })
      .catch((err) =>
        console.log(err)
      );
  }, []);

  return (
    <>
      <Navbar />

      <section className="max-w-6xl mx-auto py-16 px-4">
        <h1 className="text-4xl font-bold mb-8">
          My Orders
        </h1>

        {orders.length === 0 ? (
          <div className="bg-white shadow rounded-xl p-6">
            <p>
              No orders found.
            </p>
          </div>
        ) : (
          orders.map((order) => (
            <div
              key={order._id}
              className="bg-white shadow rounded-xl p-6 mb-6"
            >
              <h2 className="font-bold text-xl">
                {order.customerName}
              </h2>

              <p className="mt-2">
                📞 {order.phone}
              </p>

              <p>
                📍 {order.address}
              </p>

              <p className="mt-3 font-semibold">
                Current Status:
                <span className="text-green-600 ml-2">
                  {order.status}
                </span>
              </p>

              {/* Order Tracking */}

              <OrderTracking
                status={order.status}
              />

              {/* Products */}

              <div className="mt-6">
                <h3 className="font-bold mb-3">
                  Ordered Products
                </h3>

                {order.products.map(
                  (
                    product,
                    index
                  ) => (
                    <div
                      key={index}
                      className="flex justify-between border-b py-2"
                    >
                      <span>
                        {product.name}
                      </span>

                      <span>
                        ₹
                        {
                          product.price
                        }
                      </span>
                    </div>
                  )
                )}
              </div>

              <h3 className="mt-6 text-xl font-bold text-green-700">
                Total: ₹
                {
                  order.totalAmount
                }
              </h3>

              <p className="text-sm text-gray-500 mt-3">
                Ordered On:{" "}
                {new Date(
                  order.createdAt
                ).toLocaleString()}
              </p>
            </div>
          ))
        )}
      </section>

      <Footer />
    </>
  );
}

export default MyOrders;