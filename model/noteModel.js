const mongoose=require('mongoose')
const Schema=mongoose.Schema

const noteSchema=new Schema({
    date:{
        type:Date,
        default:Date.now
    },
    rating:Number,
    mood:String,
    bestThing:String,
    worstThing:String,
    notes:String,
    createdAt:String
})

const Note=mongoose.model('Note',noteSchema)

module.exports=Note