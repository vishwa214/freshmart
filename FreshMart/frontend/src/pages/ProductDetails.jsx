import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] =
    useState(null);

  useEffect(() => {
    console.log("Product ID:", id);

    fetch(
      `http://localhost:5000/api/products/${id}`
    )
      .then((res) => res.json())
      .then((data) => {
        console.log(
          "API Response:",
          data
        );

        if (data.success) {
          setProduct(
            data.product
          );
        }
      })
      .catch((err) =>
        console.error(err)
      );
  }, [id]);

  // Save Recently Viewed Product

  useEffect(() => {
    if (!product) return;

    const viewed =
      JSON.parse(
        localStorage.getItem(
          "recentlyViewed"
        )
      ) || [];

    const exists =
      viewed.find(
        (item) =>
          item._id ===
          product._id
      );

    if (!exists) {
      viewed.unshift(product);

      localStorage.setItem(
        "recentlyViewed",
        JSON.stringify(
          viewed.slice(0, 8)
        )
      );
    }
  }, [product]);

  if (!product) {
    return <h1>Loading...</h1>;
  }

  return (
    <>
      <Navbar />

      <section className="max-w-6xl mx-auto py-16 px-4">
        <div className="grid md:grid-cols-2 gap-10">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-96 object-cover rounded-xl"
          />

          <div>
            <h1 className="text-4xl font-bold mb-4">
              {product.name}
            </h1>

            <p className="text-2xl text-green-600 font-bold mb-4">
              ₹{product.price}
            </p>

            <p className="mb-4">
              Category:{" "}
              {product.category}
            </p>

            <p className="mb-4">
              Stock: {product.stock}
            </p>

            <button className="bg-green-600 text-white px-6 py-3 rounded">
              Add To Cart
            </button>

            {/* Reviews Section */}

            <div className="mt-10">
              <h2 className="text-2xl font-bold mb-4">
                Customer Reviews
              </h2>

              <div className="bg-gray-100 p-4 rounded mb-4">
                <p className="font-bold">
                  Vishwanth
                </p>

                <p className="text-yellow-500">
                  ⭐⭐⭐⭐⭐
                </p>

                <p>
                  Fresh product and
                  quick delivery.
                </p>
              </div>

              <div className="mt-8">
                <h3 className="text-xl font-bold mb-4">
                  Add Review
                </h3>

                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full border p-3 rounded mb-3"
                />

                <select className="w-full border p-3 rounded mb-3">
                  <option>
                    5 Stars
                  </option>
                  <option>
                    4 Stars
                  </option>
                  <option>
                    3 Stars
                  </option>
                  <option>
                    2 Stars
                  </option>
                  <option>
                    1 Star
                  </option>
                </select>

                <textarea
                  placeholder="Write Review..."
                  className="w-full border p-3 rounded mb-3"
                />

                <button className="bg-green-600 text-white px-6 py-3 rounded">
                  Submit Review
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default ProductDetails;