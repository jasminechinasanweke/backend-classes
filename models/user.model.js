import mongoose from "mongoose";

const userShema = new mongoose.Schema({
    first_name: { type: String,require: true},
    last_name: { type: String, require: true},
    email: {type: String,require: true,unique: true,},
    password: { type: String, require: true},
    age: {
        type: Number,
        require: true
    },
     date_of_birth:{
        type:Date, 
        require:true
    },
     gander:{
        type:String, 
        require:true
    }
},{timestamps:true})

export const User = mongoose.model("User", userShema);