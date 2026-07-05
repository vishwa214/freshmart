import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Profile from "./pages/Profile";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import MyOrders from "./pages/MyOrders";

import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminProducts from "./pages/admin/Products";
import AddProduct from "./pages/admin/AddProduct";

import AdminRoute from "./components/AdminRoute";
import Inventory from "./pages/admin/Inventory";
import ProductDetails from "./pages/ProductDetails";
import Wishlist from "./pages/Wishlist";
function App() {
  return (
    <Routes>
      {/* User Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/products" element={<Products />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route
        path="/order-success"
        element={<OrderSuccess />}
      />
      <Route
        path="/my-orders"
        element={<MyOrders />}
      />

      {/* Admin Routes */}
      <Route
        path="/admin"
        element={
          <AdminRoute>
            <AdminDashboard />
          </AdminRoute>
        }
      />

      <Route
        path="/admin/products"
        element={
          <AdminRoute>
            <AdminProducts />
          </AdminRoute>
        }
      />

      <Route
        path="/admin/add-product"
        element={
          <AdminRoute>
            <AddProduct />
          </AdminRoute>
        }
      />

      <Route
        path="/admin/inventory"
        element={
          <AdminRoute>
            <Inventory />
          </AdminRoute>
        }
      />

      <Route
        path="/product/:id"
        element={<ProductDetails />}
      />

      <Route
        path="/wishlist"
        element={<Wishlist />}
      />
    </Routes>
  );
}

export default App;