import express from "express"
import mongoose from "mongoose"
import dotenv from "dotenv"
import authRouter from "./routes/auth.js"
import postRouter from "./routes/post.js"

dotenv.config({quiet:true});

const app = express();
app.use(express.json());

//routers
app.use("/auth",authRouter);
app.use("/post",postRouter);


mongoose.connect(process.env.MONGO_URI)
 .then(()=>("mongoose is connected"))
 .catch((err)=>console.log(err));

app.listen(5000,()=>consosle.log("server running on port on 5000"));



