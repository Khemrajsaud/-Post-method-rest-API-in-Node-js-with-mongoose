import mongoose from "mongoose";

const studentsSchema = mongoose.Schema({
    name:String,
    email: String,
    age: Number
})

export default studentsSchema