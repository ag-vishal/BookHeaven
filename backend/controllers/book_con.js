const book_model = require("../models/book");
const user_model = require("../models/user");

// Add Book
let addBook = async (req, res) => {
  try {
    const { id } = req.headers;
    const user = await user_model.findById(id);
    if (user.role !== "admin") {
      return res.status(400).json({ message: "Unauthorized Access" });
    }

    const book = new book_model(req.body);
    await book.save();
    return res.status(200).json({ message: "Book Added Successfully" });
  } catch (err) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// Update Book
let updBook = async (req, res) => {
  try {
    const { bookid } = req.headers;
    await book_model.findByIdAndUpdate(bookid, req.body);

    return res.status(200).json({ message: "Book Updated Successfully" });
  } catch (err) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

//Delete Book
let delBook = async (req, res) => {
  try {
    const { bookid } = req.headers;
    await book_model.findByIdAndDelete(bookid);

    return res.status(200).json({ message: "Book Deleted Successfully" });
  } catch (err) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// Get all Books
let getAll = async (req, res) => {
  try {
    const books = await book_model.find().sort({ createdAt: -1 });
    return res.json({
      status: "Success",
      data: books,
    });
  } catch (err) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// Get Recently Added Books Limit --> 3
let getRecent = async (req, res) => {
  try {
    const books = await book_model.find().sort({ createdAt: -1 }).limit(4);
    return res.json({
      status: "Success",
      data: books,
    });
  } catch (err) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};


// Get book by Id
let getBook = async (req, res) => {
  try {
    const {id} = req.params
    const book = await book_model.findById(id)
    return res.json({
      status: "Success",
      data: book,
    });
  } catch (err) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

//
module.exports = { addBook, updBook, delBook, getAll, getRecent, getBook };
