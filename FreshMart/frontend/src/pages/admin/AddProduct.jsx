import { useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import toast from "react-hot-toast";
function AddProduct() {
  const [formData, setFormData] =
    useState({
      name: "",
      price: "",
      image: "",
      category: "",
      stock: "",
    });
    const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value,
  });
};

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await fetch(
      "http://localhost:5000/api/products",
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          ...formData,
          price: Number(formData.price),
          stock: Number(formData.stock),
        }),
      }
    );

    const data = await res.json();

    console.log(data);

    if (data.success) {
      toast.success(
        "Product Added Successfully"
      );

      setFormData({
        name: "",
        price: "",
        image: "",
        category: "",
        stock: "",
      });
    } else {
      toast.error(
        data.message ||
          "Failed To Add Product"
      );
    }
  } catch (error) {
    console.error(error);

    toast.error("Server Error");
  }
};

    
  

  return (
    <>
      <Navbar />

      <section className="max-w-3xl mx-auto py-16 px-4">
        <h1 className="text-4xl font-bold mb-8">
          Add Product
        </h1>

        <form
          onSubmit={handleSubmit}
          className="bg-white shadow p-6 rounded-xl"
        >
          <input
            type="text"
            name="name"
            placeholder="Product Name"
            value={formData.name}
            onChange={
              handleChange
            }
            className="w-full border p-3 rounded mb-4"
          />

          <input
            type="number"
            name="price"
            placeholder="Price"
            value={formData.price}
            onChange={
              handleChange
            }
            className="w-full border p-3 rounded mb-4"
          />

          <input
            type="text"
            name="image"
            placeholder="Image URL"
            value={formData.image}
            onChange={
              handleChange
            }
            className="w-full border p-3 rounded mb-4"
          />

          <input
            type="text"
            name="category"
            placeholder="Category"
            value={
              formData.category
            }
            onChange={
              handleChange
            }
            className="w-full border p-3 rounded mb-4"
          />

          <input
            type="number"
            name="stock"
            placeholder="Stock"
            value={formData.stock}
            onChange={
              handleChange
            }
            className="w-full border p-3 rounded mb-4"
          />

          <button
            type="submit"
            className="w-full bg-green-600 text-white py-3 rounded-lg"
          >
            Add Product
          </button>
        </form>
      </section>

      <Footer />
    </>
  );
}

export default AddProduct;