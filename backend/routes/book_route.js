const express = require("express");
const book_rt = new express.Router();
const authenticationToken = require("../controllers/userAuth");
const {
  addBook,
  updBook,
  delBook,
  getAll,
  getRecent,
  getBook,
} = require("../controllers/book_con");

book_rt.post("/addBook", authenticationToken, addBook);
book_rt.put("/updBook", authenticationToken, updBook);
book_rt.delete("/delBook", authenticationToken, delBook);
book_rt.get("/getAll", getAll);
book_rt.get("/getRecent", getRecent);
book_rt.get("/getBook/:id", getBook);

module.exports = book_rt;
