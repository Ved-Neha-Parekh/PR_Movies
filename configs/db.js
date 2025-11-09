import mongoose from "mongoose";
import { dotenv } from "./dotenv.js";

const db =async ()=>{
    try {
        await mongoose.connect(dotenv.MONGO_DB_URL);
        console.log("Database connected...");
    } catch (error) {
        console.log("Connection err: ",error.message);
    }
}

export {db};