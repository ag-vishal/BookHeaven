const order_model = require("../models/order");
const user_model = require("../models/user");

// Place Order
let placeOrder = async (req, res) => {
  try {
    const { id } = req.headers;
    const { order } = req.body;

    for (const orderData of order) {
      const newOrder = new order_model({ user: id, book: orderData._id });
      const orderDataFfromDB = await newOrder.save();

      // Saving Order in User Model
      await user_model.findByIdAndUpdate(id, {
        $push: { orders: orderDataFfromDB._id },
      });

      // Clearing Cart
      await user_model.findByIdAndUpdate(id, {
        $pull: { cart: orderData._id },
      });
    }

    return res.json({
      status: "Success",
      message: "Order Placed",
    });
  } catch (err) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// Order History of a User
let orderHistory = async (req, res) => {
  try {
    const { id } = req.headers;
    const userData = await user_model.findById(id).populate({
      path: "orders",
      populate: { path: "book" },
    });

    const orderData = userData.orders.reverse();
    return res.json({
      status: "Success",
      data: orderData,
    });
  } catch (err) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// Get All Orders for Admin
let allOrders = async (req, res) => {
  try {
    const userData = await order_model
      .find()
      .populate({
        path: "book",
      })
      .populate({
        path: "user",
      })
      .sort({ createdAt: -1 });

    return res.json({
      status: "Success",
      data: userData,
    });
  } catch (err) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// Update Order Status --Admin
let statusUpdate = async (req, res) => {
  try {
    const { id } = req.params;
    await order_model.findByIdAndUpdate(id, { status: req.body.status });
    return res.json({
      status: "Success",
      message: "Status Updated Successfully",
    });
  } catch (err) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};
module.exports = { placeOrder, orderHistory, allOrders, statusUpdate };
