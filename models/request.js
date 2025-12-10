import mongoose from "mongoose";

const reqSchema=new mongoose.Schema({
    userID:{
        type:String,
        required:true,
    },
    url:{
        type:String,
    }
},{timestamps:true});

const request=mongoose.model('req',reqSchema);
export default request;