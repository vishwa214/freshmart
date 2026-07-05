import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import RevenueChart from "../../components/admin/RevenueChart";
import { Link } from "react-router-dom";
import OrdersChart from "../../components/admin/OrdersChart";
import ProductSalesChart from "../../components/admin/ProductSalesChart";
import CustomerChart from "../../components/admin/CustomerChart";
import RevenueTrendChart from "../../components/admin/RevenueTrendChart";

import CategoryChart from "../../components/admin/CategoryChart";
import NotificationPanel from "../../components/admin/NotificationPanel";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";
function AdminDashboard() {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchOrder, setSearchOrder] =
  useState("");
  const [statusFilter, setStatusFilter] =
  useState("All");
  const [selectedOrder, setSelectedOrder] =
  useState(null);

  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    pendingOrders: 0,
    totalRevenue: 0,
  });

  const fetchOrders = async () => {
  try {
    const res = await fetch(
  "http://localhost:5000/api/orders"
);

    const data = await res.json();
    console.log("URL HIT");
console.log(data);

    console.log("FULL RESPONSE:", data);
    console.log("ORDERS ARRAY:", data.orders);
    console.log("ORDERS LENGTH:", data.orders?.length);

    if (data.success) {
      setOrders(data.orders || []);
    }

    const token = localStorage.getItem("token");

    const statsRes = await fetch(
      "http://127.0.0.1:5000/api/dashboard/stats",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const statsData = await statsRes.json();

    if (statsData.success) {
      setStats(statsData);
    }
  } catch (error) {
    console.error("Fetch Error:", error);
  } finally {
    setLoading(false);
  }
};

      
  const fetchProducts = async () => {
    try {
      const res = await fetch(
        "http://127.0.0.1:5000/api/products"
      );

      const data = await res.json();

      if (data.success) {
        setProducts(data.products || []);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const deleteProduct = async (
    productId
  ) => {
    const confirmDelete =
      window.confirm(
        "Delete this product?"
      );

    if (!confirmDelete) return;

    await fetch(
      `http://127.0.0.1:5000/api/products/${productId}`,
      {
        method: "DELETE",
      }
    );

    fetchProducts();
  };

  const updateStatus = async (
    orderId,
    status
  ) => {
    try {
      await fetch(
        `http://127.0.0.1:5000/api/orders/${orderId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            status,
          }),
        }
      );

      fetchOrders();
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchOrders();
    fetchProducts();
  }, []);
  const addProduct = async () => {
  const product = {
    name:
      document.getElementById("name")
        .value,

    price: Number(
      document.getElementById("price")
        .value
    ),

    image:
      document.getElementById("image")
        .value,

    category:
      document.getElementById(
        "category"
      ).value,

    stock: Number(
      document.getElementById("stock")
        .value
    ),
  };

  await fetch(
    "http://127.0.0.1:5000/api/products",
    {
      method: "POST",
      headers: {
        "Content-Type":
          "application/json",
      },
      body: JSON.stringify(product),
    }
  );

  alert("Product Added");

  fetchProducts();
  fetchOrders();
};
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
    `http://127.0.0.1:5000/api/products/${product._id}`,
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
const lowStockProducts =
  products.filter(
    (product) =>
      product.stock > 0 &&
      product.stock <= 10
  );

const outOfStockProducts =
  products.filter(
    (product) =>
      product.stock === 0
  );

const inventoryValue =
  products.reduce(
    (total, product) =>
      total +
      product.price *
        product.stock,
    0
  );
  const filteredOrders = orders
  .filter(
    (order) =>
      order.customerName
        .toLowerCase()
        .includes(
          searchOrder.toLowerCase()
        ) ||
      order.phone.includes(
        searchOrder
      ) ||
      order.address
        .toLowerCase()
        .includes(
          searchOrder.toLowerCase()
        )
  )
  .filter((order) =>
    statusFilter === "All"
      ? true
      : order.status ===
        statusFilter
  );
  const deleteOrder = async (
  orderId
) => {
  const confirmDelete =
    window.confirm(
      "Delete this order?"
    );

  if (!confirmDelete) return;

  try {
    await fetch(
      `http://localhost:5000/api/orders/${orderId}`,
      {
        method: "DELETE",
      }
    );

    alert(
      "Order Deleted Successfully"
    );

    fetchOrders();
  } catch (error) {
    console.error(error);
  }
};
const totalCustomers =
  new Set(
    orders.map(
      (order) => order.phone
    )
  ).size;
  const deliveredOrders =
  orders.filter(
    (order) =>
      order.status ===
      "Delivered"
  ).length;
  const shippedOrders =
  orders.filter(
    (order) =>
      order.status ===
      "Shipped"
  ).length;
  const productSales = {};

orders.forEach((order) => {
  order.products.forEach(
    (product) => {
      productSales[
        product.name
      ] =
        (productSales[
          product.name
        ] || 0) + 1;
    }
  );
});

const topProducts =
  Object.entries(
    productSales
  ).sort(
    (a, b) => b[1] - a[1]
  );
  const monthlyRevenue =
  orders.reduce(
    (sum, order) =>
      sum + order.totalAmount,
    0
  );

const weeklyRevenue =
  orders
    .filter((order) => {
      const orderDate =
        new Date(
          order.createdAt
        );

      const today =
        new Date();

      const diff =
        (today - orderDate) /
        (1000 *
          60 *
          60 *
          24);

      return diff <= 7;
    })
    .reduce(
      (sum, order) =>
        sum +
        order.totalAmount,
      0
    );
    const packedOrders =
  orders.filter(
    (order) =>
      order.status ===
      "Packed"
  ).length;

const pendingOrdersCount =
  orders.filter(
    (order) =>
      order.status ===
      "Pending"
  ).length;
  const exportOrdersPDF = () => {
  const doc = new jsPDF();

  doc.text(
    "Fresh Mart Orders Report",
    14,
    15
  );

  autoTable(doc, {
    head: [[
      "Customer",
      "Phone",
      "Status",
      "Amount"
    ]],

    body: orders.map((order) => [
      order.customerName,
      order.phone,
      order.status,
      `₹${order.totalAmount}`,
    ]),
  });

  doc.save("orders-report.pdf");
};
const exportExcel = () => {
  const worksheet =
    XLSX.utils.json_to_sheet(
      orders
    );

  const workbook =
    XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(
    workbook,
    worksheet,
    "Orders"
  );

  XLSX.writeFile(
    workbook,
    "orders.xlsx"
  );
};

useEffect(() => {
  console.log("STATE ORDERS:", orders);
  console.log("STATE LENGTH:", orders.length);
}, [orders]);
console.log("RENDER ORDERS:", orders);
console.log("RENDER LENGTH:", orders.length);
useEffect(() => {
  if (
    lowStockProducts.length > 0 &&
    Notification.permission ===
      "granted"
  ) {
    new Notification(
      "Fresh Mart Alert",
      {
        body: `${lowStockProducts.length} low stock products found`,
      }
    );
  }
}, [lowStockProducts]);
useEffect(() => {
  if (
    Notification.permission !==
    "granted"
  ) {
    Notification.requestPermission();
  }
}, []);
return (
  <>
    <Navbar />

    <section className="max-w-6xl mx-auto py-16 px-4">
      <h1 className="text-4xl font-bold mb-4">
        Admin Dashboard
      </h1>

      {/* Navigation */}

      <div className="flex gap-4 mb-8 flex-wrap">
        <Link
          to="/admin"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Dashboard
        </Link>

        <Link
          to="/admin/products"
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Products
        </Link>

        <Link
          to="/admin/add-product"
          className="bg-purple-600 text-white px-4 py-2 rounded"
        >
          Add Product
        </Link>

        <Link
          to="/admin/inventory"
          className="bg-orange-600 text-white px-4 py-2 rounded"
        >
          Inventory
        </Link>
      </div>
      <NotificationPanel
  lowStockProducts={lowStockProducts}
  pendingOrders={pendingOrdersCount}
/>
<div className="bg-cyan-600 text-white p-6 rounded-xl">
  <h2>Customers</h2>
  <p className="text-3xl">
    {totalCustomers}
  </p>
</div>

      <div className="mb-10">
        <RevenueChart />
      </div>
      <div className="mb-10">
        <OrdersChart orders={orders} />
      </div>
      <div className="mb-10">
        <ProductSalesChart orders={orders} />
      </div>
      <div className="mb-10">
        <CustomerChart orders={orders} />
      </div>
      <div className="mt-8">
  <RevenueTrendChart
    orders={orders}
  />
</div>
<div className="mt-8">
  <CategoryChart
    products={products}
  />
</div>

      {/* Search */}

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search Orders..."
          value={searchOrder}
          onChange={(e) =>
            setSearchOrder(
              e.target.value
            )
          }
          className="w-full border p-3 rounded-lg"
        />
      </div>

      {/* Filters */}

      <div className="flex gap-3 mb-6 flex-wrap">
        {[
          "All",
          "Pending",
          "Packed",
          "Shipped",
          "Delivered",
        ].map((status) => (
          <button
            key={status}
            onClick={() =>
              setStatusFilter(status)
            }
            className={`px-4 py-2 rounded ${
              statusFilter === status
                ? "bg-blue-600 text-white"
                : "bg-gray-200"
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      <h2 className="text-xl font-bold mb-6">
        Orders Count:
        {" "}
        {filteredOrders.length}
      </h2>

      {loading && (
        <p className="text-lg">
          Loading orders...
        </p>
      )}

      {!loading &&
        orders.length === 0 && (
          <p className="text-red-500">
            No orders found.
          </p>
        )}

      {filteredOrders.map(
        (order) => (
          <div
            key={order._id}
            className="bg-white shadow rounded-xl p-6 mb-6"
          >
            <h2 className="font-bold text-2xl">
              {order.customerName}
            </h2>

            <p className="mt-2">
              📞 {order.phone}
            </p>

            <p>
              📍 {order.address}
            </p>

            <div className="mt-4">
              <h3 className="font-semibold mb-2">
                Products
              </h3>

              {order.products.map(
                (product) => (
                  <div
                    key={product._id}
                    className="flex justify-between border-b py-2"
                  >
                    <span>
                      {product.name}
                    </span>

                    <span>
                      ₹{product.price}
                    </span>
                  </div>
                )
              )}
            </div>

            <h3 className="mt-4 text-xl font-bold">
              Total:
              ₹{order.totalAmount}
            </h3>

            <div className="mt-4 flex items-center gap-4 flex-wrap">
              <div>
                <label className="font-semibold mr-3">
                  Status:
                </label>

                <select
                  value={order.status}
                  onChange={(e) =>
                    updateStatus(
                      order._id,
                      e.target.value
                    )
                  }
                  className="border p-2 rounded"
                >
                  <option value="Pending">
                    Pending
                  </option>

                  <option value="Packed">
                    Packed
                  </option>

                  <option value="Shipped">
                    Shipped
                  </option>

                  <option value="Delivered">
                    Delivered
                  </option>
                </select>
              </div>

              <button
                onClick={() =>
                  setSelectedOrder(
                    order
                  )
                }
                className="bg-blue-600 text-white px-4 py-2 rounded"
              >
                View Details
              </button>

              <button
                onClick={() =>
                  deleteOrder(
                    order._id
                  )
                }
                className="bg-red-600 text-white px-4 py-2 rounded"
              >
                Delete Order
              </button>
            </div>
          </div>
        )
      )}
    </section>

    {selectedOrder && (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white p-6 rounded-xl w-[90%] max-w-2xl">
          <h2 className="text-2xl font-bold mb-4">
            Order Details
          </h2>

          <p>
            <strong>Name:</strong>
            {" "}
            {selectedOrder.customerName}
          </p>

          <p>
            <strong>Phone:</strong>
            {" "}
            {selectedOrder.phone}
          </p>

          <p>
            <strong>Address:</strong>
            {" "}
            {selectedOrder.address}
          </p>

          <p>
            <strong>Status:</strong>
            {" "}
            {selectedOrder.status}
          </p>

          <p>
            <strong>Total:</strong>
            ₹
            {
              selectedOrder.totalAmount
            }
          </p>

          <p>
            <strong>Date:</strong>
            {" "}
            {new Date(
              selectedOrder.createdAt
            ).toLocaleString()}
          </p>

          <div className="mt-4">
            <h3 className="font-bold mb-2">
              Products
            </h3>

            {selectedOrder.products.map(
              (product) => (
                <div
                  key={product._id}
                  className="flex justify-between border-b py-2"
                >
                  <span>
                    {product.name}
                  </span>

                  <span>
                    ₹{product.price}
                  </span>
                </div>
              )
            )}
          </div>

          <button
            onClick={() =>
              setSelectedOrder(
                null
              )
            }
            className="mt-6 bg-red-500 text-white px-4 py-2 rounded"
          >
            Close
          </button>
          <button
  onClick={exportOrdersPDF}
  className="bg-red-600 text-white px-4 py-2 rounded mb-6"
>
  Download Orders PDF
</button>
<button
  onClick={exportExcel}
  className="bg-green-600 text-white px-4 py-2 rounded"
>
  Export Excel
</button>
        </div>
      </div>
    )}

    <Footer />
  </>
);
    
}

export default AdminDashboard;