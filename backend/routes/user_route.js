const express = require("express");
const user_rt = new express.Router();
const { register, login, getUser, upd_address } = require("../controllers/user_con");
const authenticationToken = require("../controllers/userAuth");

user_rt.post("/register", register);
user_rt.post("/login", login);
user_rt.get("/getUser", authenticationToken, getUser);
user_rt.put("/updAddress", authenticationToken, upd_address);

module.exports = user_rt;
