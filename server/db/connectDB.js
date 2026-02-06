import mongoose from "mongoose";

const connectDB = async ()=>{
    try{
        await mongoose.connect("mongodb://127.0.0.1:27017/datingStore");
        console.log("MongoDB connected")
    }
    catch(err){
        console.log("Error connecting database :",err)
    }
}
export default connectDB;