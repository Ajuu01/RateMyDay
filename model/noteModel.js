const mongoose=require('mongoose')
const Schema=mongoose.Schema

const noteSchema=new Schema({
    date:{
        type:Date,
        default:()=>{
            const d=new Date();
            d.setHours(0,0,0,0);
            return d;
        }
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

// noteSchema.index({ date: 1 }, { unique: true });
const Note=mongoose.model('Note',noteSchema)

module.exports=Note