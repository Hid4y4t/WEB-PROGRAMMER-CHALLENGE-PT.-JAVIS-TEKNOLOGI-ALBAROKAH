import express from "express"
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import db from "./config/Database.js";
import cors from "cors"
// import User from "./models/UserModel.js";

import router from "./root/User.js";

dotenv.config();
const app = express();

try {
    await db.authenticate();
    console.log("Database terhubung");
    // await User.sync();
} catch (error) {
    console.error("Database tidak terhubung:", error);  
}

app.use(cors({credentials:true, origin:'http://localhost:3000'}));
app.use(cookieParser());
app.use(express.json());
app.use(router);

app.listen(5000, ()=> console.log("Server berjalan di port 5000"));