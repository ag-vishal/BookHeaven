const express = require("express");
const cart_rt = new express.Router();
const authenticationToken = require("../controllers/userAuth");
const { addBook, remBook, getUserCart } = require("../controllers/cart_con");


cart_rt.put("/addBook",authenticationToken,addBook)
cart_rt.put("/remBook/:bookid",authenticationToken,remBook)
cart_rt.get("/getUserCart",authenticationToken,getUserCart)

module.exports = cart_rt;