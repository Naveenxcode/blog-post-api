import mongoose from "mongoose"
import {Schema} from "mongoose"

const postSchema = new Schema({
    title: {type:String, required: true},
    body : {type:String, required: true },
    userid: {type:mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    createdAt: {type:Date, default: Date.now}
})

export default mongoose.model("Post", postSchema)