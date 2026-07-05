import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

function AdminProducts() {
  const [products, setProducts] =
    useState([]);

  

  const [category, setCategory] =
    useState("All");
  const [search, setSearch] = useState("");

  const fetchProducts = async () => {
    try {
      const res = await fetch(
        "http://localhost:5000/api/products"
      );

      const data = await res.json();

      if (data.success) {
        setProducts(data.products);
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const deleteProduct = async (
    id
  ) => {
    const confirmDelete =
      window.confirm(
        "Delete this product?"
      );

    if (!confirmDelete) return;

    try {
      await fetch(
        `http://localhost:5000/api/products/${id}`,
        {
          method: "DELETE",
        }
      );

      alert(
        "Product Deleted Successfully"
      );

      fetchProducts();
    } catch (error) {
      console.error(error);
    }
  };

  const filteredProducts = products
    .filter((product) =>
      product.name
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )
    )
    .filter((product) =>
      category === "All"
        ? true
        : product.category ===
          category
    );
    const editProduct = async (
  product
) => {
  const newPrice = prompt(
    "Enter New Price",
    product.price
  );

  const newStock = prompt(
    "Enter New Stock",
    product.stock
  );

  if (
    !newPrice ||
    !newStock
  )
    return;

  await fetch(
    `http://localhost:5000/api/products/${product._id}`,
    {
      method: "PUT",
      headers: {
        "Content-Type":
          "application/json",
      },
      body: JSON.stringify({
        price: Number(
          newPrice
        ),
        stock: Number(
          newStock
        ),
      }),
    }
  );

  alert(
    "Product Updated Successfully"
  );

  fetchProducts();
};

  return (
    <>
      <Navbar />
      

      <section className="max-w-6xl mx-auto py-16 px-4">
        <h1 className="text-4xl font-bold mb-6">
          Manage Products
        </h1>

        <p className="text-gray-600 mb-6">
          Total Products:{" "}
          {filteredProducts.length}
        </p>

        <div className="mb-6">
          <input
            type="text"
            placeholder="Search Products..."
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
            className="w-full border p-3 rounded-lg"
          />
        </div>

        <div className="flex gap-3 mb-8 flex-wrap">
          <button
            onClick={() =>
              setCategory("All")
            }
            className={`px-4 py-2 rounded ${
              category === "All"
                ? "bg-green-700 text-white"
                : "bg-green-600 text-white"
            }`}
          >
            All
          </button>

          <button
            onClick={() =>
              setCategory(
                "Vegetables"
              )
            }
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Vegetables
          </button>

          <button
            onClick={() =>
              setCategory(
                "Leafy Greens"
              )
            }
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Leafy Greens
          </button>

          <button
            onClick={() =>
              setCategory("Dairy")
            }
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Dairy
          </button>

          <button
            onClick={() =>
              setCategory(
                "Fruits"
              )
            }
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Fruits
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {filteredProducts.map(
            (product) => (
                <div className="flex gap-4">
  <img
    src={product.image}
    alt={product.name}
    className="w-24 h-24 object-cover rounded-lg border"
  />

              
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="font-bold text-2xl">
                      {product.name}
                    </h2>

                    <p className="mt-2 text-lg">
                      ₹{product.price}
                    </p>

                    <span className="inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm mt-2">
                      {product.category}
                    </span>

                    <p className="mt-3">
                      Stock:{" "}
                      <span className="font-semibold">
                        {product.stock}
                      </span>
                    </p>
                  </div>

                  <div className="flex gap-2">
  <button
    onClick={() =>
      editProduct(product)
    }
    className="bg-blue-500 text-white px-4 py-2 rounded"
  >
    Edit
  </button>

  <button
    onClick={() =>
      deleteProduct(product._id)
    }
    className="bg-red-500 text-white px-4 py-2 rounded"
  >
    Delete
  </button>
</div>
                </div>
              </div>
            )
          )}
        </div>

        {filteredProducts.length ===
          0 && (
          <div className="text-center mt-10 text-gray-500">
            No products found.
          </div>
        )}
      </section>

      <Footer />
    </>
  );
}

export default AdminProducts;