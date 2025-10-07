const user_model = require("../models/user");

// Add Book To Cart
let addBook = async (req, res) => {
  try {
    const { bookid, id } = req.headers;
    const userData = await user_model.findById(id);
    const isBookInCart = userData.cart.includes(bookid);

    if (isBookInCart) {
    await user_model.findByIdAndUpdate(id, { $pull: { cart: bookid } });
      return res.status(200).json({ message: "Book Removed From Cart" });
    }

    await user_model.findByIdAndUpdate(id, { $push: { cart: bookid } });

    return res.status(200).json({ message: "Book Added To Cart" });
  } catch (err) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// Remove Book From Cart
let remBook = async (req, res) => {
  try {
    const { bookid } = req.params;
    const { id } = req.headers;

    await user_model.findByIdAndUpdate(id, { $pull: { cart: bookid } });

    return res.json({
      status: "Success",
      message: "Book Removed From Cart",
    });
  } catch (err) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// Get Cart Details of a Particular User
let getUserCart = async (req, res) => {
  try {
    const { id } = req.headers;
    const userData = await user_model.findById(id).populate("cart");
    const cartDetails = userData.cart.reverse();

    return res.json({
      status: "Success",
      data: cartDetails,
    });
  } catch (err) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports = { addBook, remBook, getUserCart };
