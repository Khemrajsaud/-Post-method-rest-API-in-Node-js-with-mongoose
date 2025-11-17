import mongoose from "mongoose";

import express from "express";
import studntsModel from "./model/studentModel.js";

const app = express();
await mongoose.connect("mongodb://localhost:27017/demoDB").then(()=>{
    console.log("____________connected______");
    
})


app.get("/", async(req,res)=> {

    const studentData = await studntsModel.find()

    res.send(studentData)
})

app.listen(3200);

