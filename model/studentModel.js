import mongoose from "mongoose";
import studentsSchema from "../schema/studentSchema.js";

const studntsModel = mongoose.model("students", studentsSchema)

export default studntsModel;