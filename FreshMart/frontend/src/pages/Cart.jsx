import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

function Cart() {
  const cart =
    JSON.parse(
      localStorage.getItem("cart")
    ) || [];

  const total = cart.reduce(
    (sum, item) =>
      sum +
      item.price *
        (item.quantity || 1),
    0
  );

  return (
    <>
      <Navbar />

      <section className="max-w-4xl mx-auto py-16 px-4">
        <h1 className="text-4xl font-bold mb-8">
          Shopping Cart
        </h1>

        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <>
            {cart.map(
              (item, index) => (
                <div
                  key={index}
                  className="bg-white shadow p-4 rounded mb-4 flex justify-between items-center"
                >
                  <div>
                    <h3 className="font-semibold">
                      {item.name}
                    </h3>

                    <p>
                      ₹{item.price}
                    </p>

                    {item.quantity && (
                      <p>
                        Quantity:
                        {" "}
                        {
                          item.quantity
                        }
                      </p>
                    )}
                  </div>

                  <button
                    onClick={() => {
                      const updatedCart =
                        cart.filter(
                          (
                            _,
                            i
                          ) =>
                            i !== index
                        );

                      localStorage.setItem(
                        "cart",
                        JSON.stringify(
                          updatedCart
                        )
                      );

                      window.location.reload();
                    }}
                    className="bg-red-500 text-white px-3 py-2 rounded"
                  >
                    Remove
                  </button>
                </div>
              )
            )}

            <div className="mt-6 bg-white shadow p-4 rounded">
              <h2 className="text-2xl font-bold">
                Total: ₹
                {total.toFixed(2)}
              </h2>
            </div>

            <Link
              to="/checkout"
              className="inline-block mt-6 bg-green-600 text-white px-6 py-3 rounded-lg"
            >
              Proceed To Checkout
            </Link>
          </>
        )}
      </section>

      <Footer />
    </>
  );
}

export default Cart;