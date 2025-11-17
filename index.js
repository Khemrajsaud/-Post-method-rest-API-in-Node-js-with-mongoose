import mongoose from "mongoose";

import express from "express";
import studntsModel from "./model/studentModel.js";


const app = express();
app.use(express.json())
await mongoose.connect("mongodb://localhost:27017/demoDB").then(()=>{
    console.log("____________connected______");
    
})


app.get("/", async(req,res)=> {

    const studentData = await studntsModel.find()

    res.send(studentData)
})


//Post method rest API in Node js with mongoose

app.post("/save", async(req,res)=>{

    
    console.log(req.body);

    const {name, email, age} = req.body;
    if(!name|| !email|| !age){
        res.send({message: "data not stored",
            success: false,
            storedInfo: null

        })
        return false

    }
    const studentData = await studntsModel.create(req.body);
    
    res.send({
        message: "data stored",
        success: true,
        storeInfo: studentData
    })
})

app.listen(3200);

