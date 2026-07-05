import { Link, useNavigate } from "react-router-dom";

function Navbar() {
const navigate = useNavigate();

const token = localStorage.getItem("token");
const user = JSON.parse(localStorage.getItem("user"));
const cart =
  JSON.parse(localStorage.getItem("cart")) || [];
const handleLogout = () => {
localStorage.removeItem("token");
localStorage.removeItem("user");


navigate("/login");


};

return ( <nav className="sticky top-0 z-50 bg-green-600 text-white px-6 py-4 flex justify-between items-center shadow-md"> <h1 className="text-2xl font-bold">
🌱 Fresh Mart </h1>


  <div className="flex gap-6 items-center">
    <Link to="/">Home</Link>

    <Link to="/products">Products</Link>

    <Link to="/cart">
      Cart ({cart.length})
    </Link>

    <Link to="/my-orders">My Orders</Link>
    <Link to="/wishlist">
  Wishlist ❤️
</Link>

    {token ? (
      <>
        <Link to="/profile">
          {user?.phone}
        </Link>

        <button
          onClick={handleLogout}
          className="bg-red-500 px-3 py-1 rounded"
        >
          Logout
        </button>
      </>
    ) : (
      <Link to="/login">Login</Link>
    )}
  </div>
</nav>


);
}

export default Navbar;
