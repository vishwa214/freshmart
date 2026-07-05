const Product = require("../models/Product");
const Order = require("../models/Order");

const getDashboardStats = async (
  req,
  res
) => {
  try {
    const totalProducts =
      await Product.countDocuments();

    const totalOrders =
      await Order.countDocuments();

    const pendingOrders =
      await Order.countDocuments({
        status: "Pending",
      });

    const orders =
      await Order.find();

    console.log(
      "Dashboard Orders Count:",
      totalOrders
    );

    console.log(
      "Dashboard Orders:",
      orders
    );

    const totalRevenue =
      orders.reduce(
        (sum, order) =>
          sum + Number(order.totalAmount || 0),
        0
      );

    res.json({
      success: true,
      totalProducts,
      totalOrders,
      pendingOrders,
      totalRevenue,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getDashboardStats,
};