const express = require('express');
const main = require('./config/db');
const app = express()
require('dotenv').config();
const cookieParser = require('cookie-parser');
const authRouter =  require("./routes/userAuth");
const redisClient = require('./config/redis');


app.use(express.json());
app.use(cookieParser());

app.use('/userAuth', authRouter);

const InitalizeConnection = async () =>{
    try {
        await Promise.all([main(), redisClient.connect()]);
        console.log("Connected to DB and Redis");
        app.listen(process.env.PORT, () =>{
            console.log("Server is listening at port number :" + process.env.PORT);
        });
    } catch (error) {
        console.log("Error Occurred :"+error.message);
    }
}

InitalizeConnection();

