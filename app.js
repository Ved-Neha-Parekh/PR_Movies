import express from "express";
import { dotenv } from "./configs/dotenv.js";
import { router } from "./routers/index.js";
import {db} from "./configs/db.js"
const PORT = dotenv.PORT || 8081;
const app = express();
app.use(express.urlencoded({extended:true}))
app.set("view engine","ejs");

app.use(express.static("public"));
app.use("/uploads",express.static("uploads"));

app.use("/",router);

db();
app.listen(PORT,(err)=>{
    if(!err){
        console.log(`Server start on http://localhost:${PORT}`);
    } else {
        console.log(err.message);
    }
})