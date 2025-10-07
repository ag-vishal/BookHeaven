const mongoose = require("mongoose");
require("dotenv").config()

const conn = async () => {
  try {
    await mongoose.connect(`${process.env.URI}`);
    console.log("DB CON OK")
  } catch (err) {
    console.log(err);
  }
};

module.exports = conn
