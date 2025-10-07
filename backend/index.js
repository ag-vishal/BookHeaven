const express = require("express");
const conn = require("./connection/connection");
const dotenv = require("dotenv");
const cors = require("cors");
const user_rt = require("./routes/user_route");
const book_rt = require("./routes/book_route");
const favourite_rt = require("./routes/favourite_route");
const cart_rt = require("./routes/cart_route");
const order_rt = require("./routes/order_route");

const app = express();
app.use(cors());
app.use(express.json());
app.use("/", user_rt);
app.use("/book", book_rt);
app.use("/fav", favourite_rt);
app.use("/cart", cart_rt);
app.use("/order", order_rt);
dotenv.config();

conn();
app.listen(process.env.PORT, () => {
  console.log(`Server Started at port ${process.env.PORT}`);
});
