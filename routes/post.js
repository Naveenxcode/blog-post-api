import express from "express"
import {auth} from "../Middleware/auth.js"
import Post from "../models/Post.js"



const router = express.Router();

//make a post 
router.post('/',auth,async(req,res)=>{
    try{
    const {title, body} = req.body
    const post = await Post.create({title, body, userid :req.user.id })
    
    res.json({
        userid: req.user.id,
        post
    });

    }catch{
        res.status(500).json({error:err.message })
    }

})

//get the post 

router.get('/',async(req,res)=>{
   try {
    const posts = await Post.find().populate("userid", "name email");
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//update the post 

router.put('/:id',auth,async(req,res)=>{
    try{
        const post = await Post.findById(req.params.id);
        if(!post) return res.status(400).json({error: "post is not found"})
        
        if (post.userid.toString() !== req.user.id) return res.status(400).json({error: " not authorized"})

        post.title = req.body.title || post.title;
        post.body = req.body.body || post.body;
        const updatedPost = await post.save();
        res.json({message: "post updated successfully", post : updatedPost})

    }catch(err){
        res.status(500).json({error: err.message});
    }
})

export default router