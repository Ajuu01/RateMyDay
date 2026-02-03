const dayjs=require('dayjs')
const mongoose=require('mongoose')
const Schema=mongoose.Schema

const noteSchema=new Schema({
    date:{
        type:Date,
        default:()=>{
            const now=new Date();
            now.setHours(0,0,0,0);
            return now;
        },
        unique:true
    },
    rating:Number,
    mood:String,
    bestThing:String,
    worstThing:String,
    notes:String,
    
},
{
    timestamps:true
}
)

const Note=mongoose.model('Note',noteSchema)

module.exports=Note