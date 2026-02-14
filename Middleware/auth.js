import jwt from "jsonwebtoken"

export const auth = (req, res, next)=>{
    const token = req.header("Authorization")?.replace("Bearer ", "");
    if (!token) return res.json({error : "Access denied : token is not found "})

   try{
    const decode = jwt.verify(token, process.env.PRIVATE_KEY);
    req.user.id = decode.id;
    next();
   }catch(err){
    res.json({error:"Invalid Token"})
   }
};


