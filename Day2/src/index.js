const express = require('express');
const main = require('./config/db');
const app = express()
require('dotenv').config();
const cookieParser = require('cookie-parser');

app.use(express.json());
app.use(cookieParser());

main()
.then(async()=>{
    app.listen(process.env.PORT, () =>{
    console.log("Server is listeninig at port number :" + process.env.PORT);
})
})

.catch(err => console.log("Error Occurred :"+err));

