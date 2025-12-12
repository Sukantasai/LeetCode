const User = require("../models/user");
const validate = require("../utils/validator");
const bcrypt = require("bcrypt");
const jwt = require("jsoonwebtoken");


const register = async(req, res) =>{
    try {
        // validate the data
        validate(req.body);

        const {firstName, emailId, password} = req.body;

        req.body.password = await bcrypt.hash(password, 10);


        const user = await User.create(req.body);
        const token = jwt.sign({_id:user._id , emailId:emailId},process.env.JWT_KEY, {expiresIn:60*60});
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
        const token = jwt.sign({_id:user._id , emailId:emailId},process.env.JWT_KEY, {expiresIn:60*60});
        res.cookie('token', token, {maxAge : 60*60*1000});
        res.status(200).send( "User logged in successfully");
    } catch (error) {
        res.status(401).send("Eror: " + error.message);
    }
}

const logout = (req, res) =>{
  
    res.clearCookie('token');
    res.status(200).send("User logged out successfully");


}