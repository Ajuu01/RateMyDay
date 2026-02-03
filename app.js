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
    const notes=await Note.find()
    res.status(200).json({
        message:"Note fetched successfully",
        fnotes:notes.map(note=>({
            date:dayjs(note.date).format("YYYY/MM/DD"),
            rating:note.rating,
            mood:note.mood,
            bestThing:note.bestThing,
            worstThing:note.worstThing,
            notes:note.notes,
            createdAt:dayjs(note.createdAt).format("HH:mm:ss")
        }))
    })
})


app.listen(process.env.PORT,(req,res)=>{
    console.log("RateMyDay has started")
})