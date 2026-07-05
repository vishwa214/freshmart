const Order = require("../models/Order");
const Product = require("../models/Product");
const {
  sendOrderEmail,
} = require("../services/emailService");

const createOrder = async (
  req,
  res
) => {
  try {
    // Check Stock

    for (const item of req.body.products) {
      const product =
        await Product.findOne({
          name: item.name,
        });

      if (!product) {
        return res.status(404).json({
          success: false,
          message: `${item.name} not found`,
        });
      }

      if (
        product.stock <
        (item.quantity || 1)
      ) {
        return res.status(400).json({
          success: false,
          message: `${item.name} is Out Of Stock`,
        });
      }
    }

    // Create Order

    const order =
      await Order.create(req.body);

    // Reduce Stock

    for (const item of req.body.products) {
      const product =
        await Product.findOne({
          name: item.name,
        });

      product.stock =
        product.stock -
        (item.quantity || 1);

      await product.save();
    }

    // Send Email

    if (order.email) {
      await sendOrderEmail(
        order.email,
        order
      );
    }

    res.status(201).json({
      success: true,
      order,
    });
  } catch (error) {
    console.error(
      "ORDER ERROR:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getOrders = async (
  req,
  res
) => {
  try {
    const orders =
      await Order.find({})
        .sort({
          createdAt: -1,
        });

    console.log(
      "Orders from DB:",
      orders.length
    );

    return res.json({
      success: true,
      count: orders.length,
      orders,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const updateOrderStatus =
  async (req, res) => {
    try {
      const order =
        await Order.findByIdAndUpdate(
          req.params.id,
          {
            status:
              req.body.status,
          },
          {
            new: true,
          }
        );

      res.json({
        success: true,
        order,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message:
          error.message,
      });
    }
  };

const deleteOrder = async (
  req,
  res
) => {
  try {
    await Order.findByIdAndDelete(
      req.params.id
    );

    res.json({
      success: true,
      message:
        "Order Deleted Successfully",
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
  createOrder,
  getOrders,
  updateOrderStatus,
  deleteOrder,
};