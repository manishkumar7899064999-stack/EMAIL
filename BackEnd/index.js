require('dotenv').config();


const Runserver = require("./database/connection");
 const express = require('express')
const cors = require('cors');
const router = require('./Routes/userRoutes');

 const app =express()
const PORT = process.env.PORT;



app.use(express.json())

app.use(cors())

 Runserver()
 app.use('/api/auth',router)

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});