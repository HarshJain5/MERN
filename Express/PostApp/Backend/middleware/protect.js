const jwt = require('jsonwebtoken')
const userSchema = require('../models/userSchema')

exports.aunthenticate = async(req,res,next)=>{
    try {
        if(req.headers.authorization && req.headers.authorization.startsWith('Bearer')){
        let token = req.headers.authorization.split(' ')[1]
        if(!token){
            return res.status(401).json({success:false, message:"please provide proper token"})
        }
        let decoded = jwt.verify(token,process.env.SECRET_KEY)
        console.log(decoded)
        let user = await userSchema.findById(decoded._id).select("-password")
        console.log(user)
        req.user=user
        next()
    }
    } catch (error) {
        return res.status(404).json({success:false, message:"Invalid or expired Token"})
    }
}

exports.authorize = (...roles)=>{
    
}