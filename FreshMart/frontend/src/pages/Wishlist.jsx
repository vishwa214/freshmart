import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Wishlist() {
  const [wishlist, setWishlist] =
    useState([]);

  useEffect(() => {
    const items =
      JSON.parse(
        localStorage.getItem(
          "wishlist"
        )
      ) || [];

    setWishlist(items);
  }, []);

  const removeItem = (name) => {
    const updated =
      wishlist.filter(
        (item) =>
          item.name !== name
      );

    localStorage.setItem(
      "wishlist",
      JSON.stringify(updated)
    );

    setWishlist(updated);
  };

  return (
    <>
      <Navbar />

      <section className="max-w-6xl mx-auto py-16 px-4">
        <h1 className="text-4xl font-bold mb-8">
          My Wishlist ❤️
        </h1>

        {wishlist.length === 0 ? (
          <p>
            No products in wishlist.
          </p>
        ) : (
          <div className="grid md:grid-cols-4 gap-6">
            {wishlist.map(
              (item, index) => (
                <div
                  key={index}
                  className="bg-white shadow rounded-xl p-4"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-40 object-cover rounded-lg"
                  />

                  <h3 className="mt-3 font-bold">
                    {item.name}
                  </h3>

                  <p className="text-green-600 font-bold">
                    ₹{item.price}
                  </p>

                  <button
                    onClick={() =>
                      removeItem(
                        item.name
                      )
                    }
                    className="mt-3 w-full bg-red-600 text-white py-2 rounded"
                  >
                    Remove
                  </button>
                </div>
              )
            )}
          </div>
        )}
      </section>

      <Footer />
    </>
  );
}

export default Wishlist;