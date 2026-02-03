require('dotenv').config()

const express=require('express')
const app=express()
app.use(express.json())
const connectToDatabase=require('./database')
const Note=require('./model/noteModel')
const dayjs=require('dayjs')

connectToDatabase();
app.get('/',(req,res)=>{
    res.status(200).json({
        message:"Hello from app"
    })
})

app.post('/note',async (req,res)=>{
    const {rating,mood,bestThing,worstThing,notes}=req.body
    if(!rating || !mood || !bestThing || !worstThing){
        return res.status(400).json({
            message:"All fields should be filled up."
        })
    }

    await Note.create({
        rating:rating,
        mood:mood,
        bestThing:bestThing,
        worstThing:worstThing,
        notes:notes,
    })
    res.status(200).json({
        message:"Note created succeddfully"
    })

})

app.get('/note',async(req,res)=>{
    const notes=await Note.find();
    res.status(200).json({
        message:"Note fetched successfully",
        data:notes,
    })
})



app.get('/note/:id',async(req,res)=>{
    const id=req.params.id
    const note=await Note.findById(id)
    if(!note){
        return res.status(400).json({
            message:"No such notes found"
        })
    }
    console.log(dayjs(note.date).format("YYYY/MM/DD"))
    res.status(200).json({
        message:"Fetched note successfuly",
        data:note
    })
})

app.delete('/note/:id',async(req,res)=>{
    const id=req.params.id
     const note=await Note.findByIdAndDelete(id)
    
    res.status(200).json({
        message:"Note deleted successfuly",
        // data:note
    })
})

app.patch('/note/:id',async(req,res)=>{
    const id=req.params.id
    const {rating,mood,bestThing,worstThing,notes}=req.body

    const note=await Note.findById(id)
    await Note.findByIdAndUpdate(id,{
        rating:rating,
        mood:mood,
        bestThing:bestThing,
        worstThing:worstThing,
        notes:notes
    })
    
    res.status(200).json({
        message:"Note updated successfuly",
        // data:note
    })
})

app.listen(process.env.PORT,(req,res)=>{
    console.log("RateMyDay has started")
})