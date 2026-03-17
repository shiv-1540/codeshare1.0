import express = require("express");
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
dotenv.config();

const userRoutes=require('./routes/userRoutes');
const PORT = 3000;
connectDB();
const app=express();

app.use(cors());
app.use(express.json());

app.use('api/userRoutes',userRoutes);
app.get('/',(req,res)=>{
  res.send('<p>Welcome back Shiva!</p>');
})

app.listen(PORT,()=>{
    console.log(`Server is running on:${PORT}`);
})