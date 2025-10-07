const express = require("express");
const favourite_rt = new express.Router();
const authenticationToken = require("../controllers/userAuth");
const { addBook, delBook, getAllBook } = require("../controllers/favourite_con");

favourite_rt.put("/addBook",authenticationToken,addBook)
favourite_rt.put("/delBook",authenticationToken,delBook)
favourite_rt.get("/getAllBook",authenticationToken,getAllBook)

module.exports = favourite_rt;
