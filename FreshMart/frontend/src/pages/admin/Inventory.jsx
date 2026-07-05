import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

function Inventory() {
  const [products, setProducts] =
    useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const res = await fetch(
      "http://localhost:5000/api/products"
    );

    const data = await res.json();

    if (data.success) {
      setProducts(data.products);
    }
  };

  return (
    <>
      <Navbar />

      <section className="max-w-6xl mx-auto py-16 px-4">
        <h1 className="text-4xl font-bold mb-8">
          Inventory Management
        </h1>

        <div className="overflow-x-auto">
          <table className="w-full bg-white shadow rounded-xl">
            <thead>
              <tr className="bg-green-600 text-white">
                <th className="p-3">Name</th>
                <th className="p-3">Category</th>
                <th className="p-3">Price</th>
                <th className="p-3">Stock</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>

            <tbody>
              {products.map((product) => (
                <tr
                  key={product._id}
                  className="border-b"
                >
                  <td className="p-3">
                    {product.name}
                  </td>

                  <td className="p-3">
                    {product.category}
                  </td>

                  <td className="p-3">
                    ₹{product.price}
                  </td>

                  <td className="p-3">
                    {product.stock}
                  </td>

                  <td className="p-3">
                    {product.stock === 0 ? (
                      <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full">
                        Out Of Stock
                      </span>
                    ) : product.stock <= 10 ? (
                      <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full">
                        Low Stock
                      </span>
                    ) : (
                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">
                        In Stock
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Inventory;