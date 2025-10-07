const express = require("express");
const order_rt = new express.Router();
const authenticationToken = require("../controllers/userAuth");
const { placeOrder, orderHistory, allOrders, statusUpdate } = require("../controllers/order_con");

order_rt.post("/placeOrder",authenticationToken, placeOrder);
order_rt.get("/orderHistory",authenticationToken,orderHistory);
order_rt.get("/allOrders",authenticationToken,allOrders);
order_rt.put("/statusUpdate/:id",authenticationToken,statusUpdate);

module.exports = order_rt;
