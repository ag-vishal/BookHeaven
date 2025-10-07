const user_model = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// SignUp or Register
let register = async (req, res) => {
  try {
    const { username, email, password, address } = req.body;

    // Check Username length is greater than or equal to  6
    if (username.length < 6) {
      return res.status(400).json({
        message: "Username length should be greater than or equal to 6",
      });
    }

    //Check username already exist
    const existingUser = await user_model.findOne({ username: username });
    if (existingUser) {
      return res.status(400).json({
        message: "Username is already taken",
      });
    }

    //Check email already exist
    const existingEmail = await user_model.findOne({ email: email });
    if (existingEmail) {
      return res.status(400).json({
        message: "Account already exist with given email",
      });
    }

    // Check Password length
    if (password.lenght < 8) {
      return res.status(400).json({
        message: "Password length should be greater than or equal to 8",
      });
    }

    const hashcode = await bcrypt.hash(password, 12);
    const newUser = new user_model({
      username,
      email,
      password: hashcode,
      address,
    });
    await newUser.save();
    return res.status(200).json({ message: "User Registration Successful" });
  } catch (err) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// Login
let login = async (req, res) => {
  try {
    const { username, password } = req.body;
    const existingUser = await user_model.findOne({ username });
    if (!existingUser) {
      return res.status(400).json({ message: "Username does not exist" });
    }

    let pass_verify = await bcrypt.compare(password, existingUser.password);
    if (pass_verify) {
      const authClaims = [
        { name: existingUser.username },
        { role: existingUser.role },
      ];
      const token = jwt.sign({ authClaims }, "bookstore", { expiresIn: "3d" });
      return res.status(200).json({
        id: existingUser._id,
        username,
        role: existingUser.role,
        token: token,
      });
    } else {
      return res.status(400).json({ message: "Incorrect Password" });
    }
    //
  } catch (err) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// Get User Info
let getUser = async (req, res) => {
  try {
    const { id } = req.headers;
    const data = await user_model.findById(id).select("-password");
    return res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};


// Update address
let upd_address = async(req,res)=>{
  try{
    const { id } = req.headers;
    const {address} = req.body
    await user_model.findByIdAndUpdate(id,{address:address})
    return res.status(200).json({"message":"Address Updated Successfully"})
  }catch(err){
    res.status(500).json({ message: "Internal Server Error" })
  }
}

module.exports = { register, login, getUser,upd_address };
