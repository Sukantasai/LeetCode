const redisClient = require("../config/redis");
const User = require("../models/user");
const validate = require("../utils/validator");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


const register = async(req, res) =>{
    try {
        // validate the data
        validate(req.body);

        const {firstName, emailId, password} = req.body;

        req.body.password = await bcrypt.hash(password, 10);
        req.body.role = "user";


        const user = await User.create(req.body);
        const token = jwt.sign({_id:user._id , emailId:emailId, role:'user'},process.env.JWT_KEY, {expiresIn:60*60});
        res.cookie('token', token, {maxAge : 60*60*1000});
        res.status(201).send( "User registered successfully");

    } catch (error) {
        res.status(400).send("Eror: " + error.message);
    }
}


const login = async(req, res) =>{
    try {
        const {emailId, password} = req.body;

        const user = await User.findOne({emailId: emailId});
        if(!user){
            throw new Error("User not found");
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch){
            throw new Error("Invalid credentials");
        }
        const token = jwt.sign({userId:user._id , emailId:emailId, role:user.role},process.env.JWT_KEY, {expiresIn:"7d"});
        res.cookie('token', token, {maxAge : 60*60*1000});
        res.status(200).send( "User logged in successfully");
    } catch (error) {
        res.status(401).send("Eror: " + error.message);
    }
}

// const logout = async(req, res) =>{
  
//   try {
//       const {token} = req.cookies;
//       const payload = jwt.decode(token)
  
//       await redisClient.set(`token:${token}`,'Blocked');
//       await redisClient.expireAt(`token:${token}`,payload.exp);
  
//   res.cookie("token",null,{expires: new Date(Date.now())});
//   res.send("User logged out successfully");
//   } catch (error) {
//     res.status(503).send("Error: " + error.message);
//   }
// }

const logout = async (req, res) => {
  try {
    const { token } = req.cookies;

    if (!token) {
      return res.status(400).json({
        success: false,
        message: "Token not found"
      });
    }

    // Verify token
    const payload = jwt.verify(token, process.env.JWT_KEY);

    // Add token to redis blacklist
    await redisClient.set(`token:${token}`, "blocked");

    // Set expiry same as token expiry
    await redisClient.expireAt(`token:${token}`, payload.exp);

    // Clear cookie
    res.clearCookie("token");

    return res.send("User logged out successfully");

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


const adminRegister = async (req, res) => {
        try {
        // validate the data
        validate(req.body);

        const {firstName, emailId, password} = req.body;

        req.body.password = await bcrypt.hash(password, 10);


        const user = await User.create(req.body);
        const token = jwt.sign({_id:user._id , emailId:emailId, role:user.role},process.env.JWT_KEY, {expiresIn:60*60});
        res.cookie('token', token, {maxAge : 60*60*1000});
        res.status(201).send( "User registered successfully");

    } catch (error) {
        res.status(400).send("Eror: " + error.message);
    }
}


module.exports = {register, login, logout, adminRegister};