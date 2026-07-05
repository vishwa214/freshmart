function NotificationPanel({
  lowStockProducts,
  pendingOrders,
}) {
  return (
    <div className="bg-white shadow rounded-xl p-6 mb-10">
      <h2 className="text-2xl font-bold mb-4">
        Notifications
      </h2>

      {lowStockProducts.length > 0 && (
        <div className="bg-red-100 text-red-700 p-4 rounded mb-3">
          ⚠ {lowStockProducts.length}
          {" "}Low Stock Products
        </div>
      )}

      {pendingOrders > 0 && (
        <div className="bg-yellow-100 text-yellow-700 p-4 rounded">
          📦 {pendingOrders}
          {" "}Pending Orders
        </div>
      )}

      {lowStockProducts.length === 0 &&
        pendingOrders === 0 && (
          <div className="bg-green-100 text-green-700 p-4 rounded">
            ✅ No Notifications
          </div>
        )}
    </div>
  );
}

export default NotificationPanel;