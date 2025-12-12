// const jwt =  require('jsonwebtoken');
// const redisClient = require('../config/redis');
// const User = require('../models/user');

// const userMiddleware =  async (req, res, next) => {
//     try{
//         const {token} = req.cookies;
//         if(!token)
//             throw new Error("Authentication token not found");
        
//         const Payload = jwt.verify(token, process.env.JWT_KEY);
//         const{_id} = Payload;
//         if(!_id){
//             throw new Error("Invalid token payload");
//         }

//         const result = await User.findById(_id);
//         if(!result){
//             throw new Error("User not found");
//         }
//         const IsBlocked = await redisClient.exists(`token:${token}`);
//         if(IsBlocked){
//             throw new Error("User is logged out. Please login again");
//         req.result = result;
//             next();
    
//         }
//     }catch(error){
//         res.status(401).send("Error: " + error.message);
//     }
// }

// module.exports = userMiddleware;





const jwt = require("jsonwebtoken");
const redisClient = require("../config/redis");
const User = require("../models/user");

const userMiddleware = async (req, res, next) => {
  try {
    const { token } = req.cookies;

    if (!token) {
      return res.status(401).json({ error: "Authentication token missing" });
    }

    const payload = jwt.verify(token, process.env.JWT_KEY);

    const user = await User.findById(payload.userId);

    if (!user) {
      return res.status(401).json({ error: "User not found" });
    }

    const isBlocked = await redisClient.exists(`token:${token}`);

    if (isBlocked) {
      return res.status(401).json({
        error: "Token expired / user already logged out"
      });
    }

    req.user = user;
    next();

  } catch (error) {
    return res.status(401).json({ error: error.message });
  }
};

module.exports = userMiddleware;

