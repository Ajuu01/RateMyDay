require('dotenv').config()
const mongoose=require('mongoose')

async function connectToDatabase(){
    await mongoose.connect(process.env.mongoose)
    console.log("Database connected!")
}

module.exports=connectToDatabase