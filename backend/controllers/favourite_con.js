const user_model = require("../models/user");

// Add book to Favourites
let addBook = async (req, res) => {
  try {
    const { bookid, id } = req.headers;
    const userData = await user_model.findById(id);
    const isBookFav = userData.favourites.includes(bookid);

    if (isBookFav) {
      await user_model.findByIdAndUpdate(id, { $pull: { favourites: bookid } });
      return res.status(200).json({ message: "Book Removed From Favourites" });
    }

    await user_model.findByIdAndUpdate(id, { $push: { favourites: bookid } });

    return res.status(200).json({ message: "Book Added To Favourites" });
  } catch (err) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

//Delete From Favourites
let delBook = async (req, res) => {
  try {
    const { bookid, id } = req.headers;
    const userData = await user_model.findById(id);
    const isBookFav = userData.favourites.includes(bookid);

    if (isBookFav) {
      await user_model.findByIdAndUpdate(id, { $pull: { favourites: bookid } });
      return res.status(200).json({ message: "Book Removed From Favourites" });
    }

    res.status(404).json({ message: "Book is not in favourites" });
  } catch (err) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

//Get Favourite books of a Particular User
let getAllBook = async (req, res) => {
  try {
    const { id } = req.headers;
    const userData = await user_model.findById(id).populate("favourites");
    const favBooks = userData.favourites;

    return res.json({
      status: "Success",
      data: favBooks,
    });
  } catch (err) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports = { addBook, delBook, getAllBook };
