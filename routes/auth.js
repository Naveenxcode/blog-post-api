import express from "express"
import mongoose from "mongoose"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import User from "../models/Users.js"

const router = express.Router();


//registering the user  
router.post('/register',async(req,res)=>{
       try{
        const {name, email, password} = req.body;
        const hashedPw = await bcrypt.hash(password, 10);

        const user = await User.create({name, email, password: hashedPw})
        res.json({  message: "User registered successfully",
        user: {
        id: user._id,
        name: user.name,
        email: user.email
      }})
       }catch(error){
        res.status(400).json({error: error.message})
       }
})


//update user info 
router.put('/register/:id',async (req,res)=>{
    try{
       const user = await User.findById(req.params.id);
       if(!user) return res.status(400).json("user not found ")

        user.name = req.body.name || user.name
        user.email = req.body.email || user.email
        if (req.body.password) {
            user.password = await bcrypt.hash(req.body.password,10)
        }

        await user.save();
       res.json({

        message: "user updated sucessfully",
        user: {
            name: user.name,
            email : user.email,
            password: user.password
        }
       })
    }catch(error){
        res.status(500).json("failed to update user info")
    }
})

//login verification
router.post('/login',async (req,res)=>{
    try{
        const {email, password} = req.body; //get email and pw
        const user = await User.findOne({email}) // find the user through userId

        const validPw = await bcrypt.compare(password, user.password); // compairing the pw with user's pw
        if(!validPw) return res.json({error:"password is invalid"});

        const token = jwt.sign({id : user._id}, process.env.PRIVATE_KEY,{expiresIn : "6h"})
        res.json({token})
    }catch{
       res.status(500).json({error: error.message})
    }
})



export default router 