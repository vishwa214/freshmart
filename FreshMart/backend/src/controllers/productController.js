const Product = require("../models/Product");

const getProducts = async (req, res) => {
  try {
    const products = await Product.find();

    res.json({
      success: true,
      products,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
const getProductById = async (
  req,
  res
) => {
  try {
    const product =
      await Product.findById(
        req.params.id
      );

    if (!product) {
      return res.status(404).json({
        success: false,
        message:
          "Product not found",
      });
    }

    res.json({
      success: true,
      product,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
const createProduct = async (
  req,
  res
) => {
  try {
    const product =
      await Product.create(req.body);

    res.status(201).json({
      success: true,
      product,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
const deleteProduct = async (
  req,
  res
) => {
  try {
    await Product.findByIdAndDelete(
      req.params.id
    );

    res.json({
      success: true,
      message:
        "Product deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
const updateProduct = async (
  req,
  res
) => {
  try {
    const product =
      await Product.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
        }
      );

    res.json({
      success: true,
      product,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
const Order = require("../models/Order");

const getBestSellers = async (
  req,
  res
) => {
  try {
    const orders =
      await Order.find();

    const sales = {};

    orders.forEach((order) => {
      order.products.forEach(
        (product) => {
          if (
            sales[product.name]
          ) {
            sales[
              product.name
            ] +=
              product.quantity ||
              1;
          } else {
            sales[
              product.name
            ] =
              product.quantity ||
              1;
          }
        }
      );
    });

    const sorted =
      Object.entries(
        sales
      ).sort(
        (a, b) =>
          b[1] - a[1]
      );

    res.json({
      success: true,
      bestSellers:
        sorted.slice(0, 4),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message:
        error.message,
    });
  }
};
module.exports = {
  getProducts,
  createProduct,
  deleteProduct,
  updateProduct,
  getProductById,
  getBestSellers,
};