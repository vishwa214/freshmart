function ProductCard({
  image,
  name,
  price,
  stock = 0,
}) {
  const addToCart = () => {
    if (stock <= 0) {
      alert("Product Out Of Stock");
      return;
    }

    const cart =
      JSON.parse(
        localStorage.getItem("cart")
      ) || [];

    cart.push({
      name,
      price,
      image,
      quantity: 1,
    });

    localStorage.setItem(
      "cart",
      JSON.stringify(cart)
    );

    alert(`${name} added to cart`);
  };

  const addToWishlist = (
    e
  ) => {
    e.preventDefault();

    const wishlist =
      JSON.parse(
        localStorage.getItem(
          "wishlist"
        )
      ) || [];

    const exists =
      wishlist.find(
        (item) =>
          item.name === name
      );

    if (exists) {
      alert(
        "Already in Wishlist ❤️"
      );
      return;
    }

    wishlist.push({
      name,
      image,
      price,
      stock,
    });

    localStorage.setItem(
      "wishlist",
      JSON.stringify(wishlist)
    );

    alert(
      "Added to Wishlist ❤️"
    );
  };

  return (
    <div className="relative bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition">

      <button
        onClick={addToWishlist}
        className="absolute top-3 right-3 bg-white shadow px-2 py-1 rounded-full text-lg"
      >
        ❤️
      </button>

      <img
        src={image}
        alt={name}
        className="w-full h-40 object-cover rounded-lg"
      />

      <h3 className="mt-3 font-semibold text-lg">
        {name}
      </h3>

      <p className="text-green-600 font-bold">
        ₹{price}
      </p>

      <p className="mt-2 text-sm">
        Stock:{" "}
        <span className="font-bold">
          {stock}
        </span>
      </p>

      {stock === 0 ? (
        <span className="inline-block mt-2 bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm">
          Out Of Stock
        </span>
      ) : stock <= 10 ? (
        <span className="inline-block mt-2 bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm">
          Low Stock
        </span>
      ) : (
        <span className="inline-block mt-2 bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
          In Stock
        </span>
      )}

      <button
        onClick={addToCart}
        disabled={stock <= 0}
        className={`mt-3 w-full py-2 rounded-lg text-white ${
          stock <= 0
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-green-600"
        }`}
      >
        {stock <= 0
          ? "Out Of Stock"
          : "Add To Cart"}
      </button>
    </div>
  );
}

export default ProductCard;