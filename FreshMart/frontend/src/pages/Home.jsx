import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import CategoryCard from "../components/CategoryCard";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import RecentlyViewed from "../components/RecentlyViewed";

function Home() {
  const [products, setProducts] =
    useState([]);
    const [bestSellers, setBestSellers] =
  useState([]);

  useEffect(() => {
    fetchProducts();
    fetchBestSellers();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch(
        "http://localhost:5000/api/products"
      );

      const data = await res.json();

      console.log(data.products);

      setProducts(
        data.products || []
      );
    } catch (error) {
      console.error(error);
    }
  };

  const freshArrivals =
    products.slice(0, 4);

  const fruits =
    products.filter(
      (p) =>
        p.category
          ?.toLowerCase()
          .includes("fruit")
    );

  const leafyGreens =
    products.filter(
      (p) =>
        p.category
          ?.toLowerCase()
          .includes("leafy")
    );
    const fetchBestSellers =
  async () => {
    try {
      const res =
        await fetch(
          "http://localhost:5000/api/products/best-sellers"
        );

      const data =
        await res.json();

      setBestSellers(
        data.bestSellers ||
          []
      );
    } catch (error) {
      console.error(
        error
      );
    }
  };

  return (
    <>
      <Navbar />

      <Hero />

      {/* Special Offer */}

      <section className="max-w-6xl mx-auto px-4 py-10">
        <div className="bg-green-600 text-white rounded-2xl p-8 text-center shadow-lg">
          <h2 className="text-3xl font-bold">
            🎉 Special Offer
          </h2>

          <p className="mt-3 text-lg">
            Get 20% OFF on all leafy
            greens this week!
          </p>
        </div>
      </section>

      {/* Categories */}

      <section className="max-w-6xl mx-auto py-16 px-4">
        <h2 className="text-3xl font-bold text-center mb-10">
          Categories
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          <CategoryCard
            icon="🥕"
            title="Vegetables"
          />

          <CategoryCard
            icon="🥬"
            title="Leafy Greens"
          />

          <CategoryCard
            icon="🧊"
            title="Frozen Foods"
          />
        </div>
      </section>

      {/* Fresh Arrivals */}

      <section className="max-w-6xl mx-auto py-12 px-4">
        <h2 className="text-3xl font-bold mb-6">
          ⭐ Fresh Arrivals
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          {freshArrivals.map(
            (product) => (
              <ProductCard
                key={product._id}
                image={product.image}
                name={product.name}
                price={product.price}
                stock={product.stock}
              />
            )
          )}
        </div>
        
      </section>
      <section className="max-w-6xl mx-auto py-12 px-4">
  <h2 className="text-3xl font-bold mb-6">
    🔥 Best Sellers
  </h2>

  <div className="grid md:grid-cols-4 gap-6">
    {bestSellers.map(
      ([name, count]) => (
        <div
          key={name}
          className="bg-white p-6 rounded-xl shadow"
        >
          <h3 className="font-bold text-lg">
            {name}
          </h3>

          <p className="text-green-600 mt-2">
            {count} sold
          </p>
        </div>
      )
    )}
  </div>
</section>

      {/* Fruits */}

      {fruits.length > 0 && (
        <section className="max-w-6xl mx-auto py-12 px-4">
          <h2 className="text-3xl font-bold mb-6">
            🍎 Fruits
          </h2>

          <div className="grid md:grid-cols-4 gap-6">
            {fruits.map(
              (product) => (
                <ProductCard
                  key={product._id}
                  image={product.image}
                  name={product.name}
                  price={product.price}
                  stock={product.stock}
                />
              )
            )}
          </div>
        </section>
      )}

      {/* Leafy Greens */}

      {leafyGreens.length > 0 && (
        <section className="max-w-6xl mx-auto py-12 px-4">
          <h2 className="text-3xl font-bold mb-6">
            🥬 Leafy Greens
          </h2>

          <div className="grid md:grid-cols-4 gap-6">
            {leafyGreens.map(
              (product) => (
                <ProductCard
                  key={product._id}
                  image={product.image}
                  name={product.name}
                  price={product.price}
                  stock={product.stock}
                />
              )
            )}
          </div>
        </section>
      )}

      <RecentlyViewed />
      <Footer />
    </>
  );
}

export default Home;