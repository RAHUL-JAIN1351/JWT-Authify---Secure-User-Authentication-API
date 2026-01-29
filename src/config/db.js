import mongoose from 'mongoose'
import dotenv from 'dotenv'

dotenv.config()

const MONGO_URI = process.env.MONGO_URI

const connectDB = async () =>{
    try{
        await mongoose.connect(MONGO_URI,{
            serverSelectionTimeoutMS: 5000, // modern option for connection timeout
        });
        console.log("MongoDB connected successfully..");
    }
    catch(err){
        console.error("DB Connection Failed..",err.message);
        process.exit(1); // stop app if DB fails
    }
}

export default connectDB
