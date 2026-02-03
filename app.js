require('dotenv').config()

const express=require('express')
const app=express()
app.use(express.json())
const connectToDatabase=require('./database')

connectToDatabase();
app.get('/',(req,res)=>{
    res.status(200).json({
        message:"Hello from app"
    })
})
app.listen(process.env.PORT,(req,res)=>{
    console.log("RateMyDay has started")
})