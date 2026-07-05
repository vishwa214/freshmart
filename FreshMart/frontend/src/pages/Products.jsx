import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import { Link } from "react-router-dom";

function Products() {
  const [products, setProducts] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const [category, setCategory] =
    useState("All");

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch(
        "http://localhost:5000/api/products"
      );

      const data = await res.json();

      setProducts(
        data.products || []
      );
    } catch (error) {
      console.error(error);
    }
  };

  const filteredProducts =
    products.filter((product) => {
      const matchesSearch =
        product.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const matchesCategory =
        category === "All" ||
        product.category
          ?.toLowerCase()
          .includes(
            category.toLowerCase()
          );

      return (
        matchesSearch &&
        matchesCategory
      );
    });

  return (
    <>
      <Navbar />

      <section className="max-w-6xl mx-auto py-16 px-4">
        <h1 className="text-4xl font-bold text-center mb-10">
          Fresh Mart Products
        </h1>

        {/* Search */}

        <div className="mb-6">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
            className="w-full border p-3 rounded-lg"
          />
        </div>

        {/* Categories */}

        <div className="flex gap-3 mb-8 flex-wrap">
          <button
            onClick={() =>
              setCategory("All")
            }
            className={`px-4 py-2 rounded text-white ${
              category === "All"
                ? "bg-blue-700"
                : "bg-blue-500"
            }`}
          >
            All
          </button>

          <button
            onClick={() =>
              setCategory(
                "Vegetable"
              )
            }
            className={`px-4 py-2 rounded text-white ${
              category ===
              "Vegetable"
                ? "bg-green-700"
                : "bg-green-500"
            }`}
          >
            Vegetables
          </button>

          <button
            onClick={() =>
              setCategory("Fruits")
            }
            className={`px-4 py-2 rounded text-white ${
              category ===
              "Fruits"
                ? "bg-yellow-600"
                : "bg-yellow-500"
            }`}
          >
            Fruits
          </button>

          <button
            onClick={() =>
              setCategory(
                "Leafy Greens"
              )
            }
            className={`px-4 py-2 rounded text-white ${
              category ===
              "Leafy Greens"
                ? "bg-emerald-700"
                : "bg-emerald-500"
            }`}
          >
            Leafy Greens
          </button>
        </div>

        {/* Products */}

        <div className="grid md:grid-cols-4 gap-6">
          {filteredProducts.length >
          0 ? (
            filteredProducts.map(
              (product) => (
                <Link
                  key={product._id}
                  to={`/product/${product._id}`}
                >
                  <ProductCard
                    image={
                      product.image
                    }
                    name={
                      product.name
                    }
                    price={
                      product.price
                    }
                    stock={
                      product.stock
                    }
                  />
                </Link>
              )
            )
          ) : (
            <div className="col-span-4 text-center text-gray-500 text-lg">
              No products found.
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Products;