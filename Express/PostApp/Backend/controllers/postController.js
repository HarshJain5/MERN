const postSchema = require('../models/postScema')


exports.createPost = async(req,res)=>{
    try{
        const { name, desc, author } = req.body || {};
        const post = req.file?.path
        // const post = req.file.buffer  //for memory storage

        if (!name || !post || !desc || !author) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            })
        }
        await postSchema.create({name,post,desc,author})
        return res.status(201).json({
            success:true,
            message:"contact saves sucessfully"
        })
    }
    catch(error){
        return res.status(500).json({
                success: false,
                message: error.message
            })
    }
}

exports.updatePost = async(req,res)=>{
    try{
        let updateData = { ...req.body };
        if (req.file) {
            updateData.post = req.file.path || req.file.originalname;
        }

        let data = await postSchema.findByIdAndUpdate(req.params.id, updateData, { new: true, runValidators: true });
        if(!data){
            return res.status(404).json({
                success:false,
                message:"no post found with specified id"
            })
        }
        return res.status(200).json({
            success:true,
            message:"post updated sucessfully",
            data
        })
    }
    catch(error){
        if (error.name === 'ValidationError' || error.name === 'CastError') {
            return res.status(400).json({
                success: false,
                message: error.message
            })
        }
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

exports.deletePost = async(req,res)=>{
    try{
        let data = await postSchema.findByIdAndDelete(req.params.id);
        if(!data){
            return res.status(404).json({
                success:false,
                message:"no post found with specified id"
            })
        }
        return res.status(200).json({
            success:true,
            message:"post deleted sucessfully",
            data
        })
    }
    catch(error){
        if (error.name === 'CastError') {
            return res.status(400).json({
                success: false,
                message: error.message
            })
        }
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

exports.allPosts = async(req,res)=>{
    try{
        let data = await postSchema.find()
        if(data.length===0){
            return res.status(404).json({
                success:false,
                message:"No posts found"
            })
        }
        return res.status(200).json({
            success:true,
            message:"posts fetched successfully",
            count:data.length,
            data
        })
    }
    catch(error){
        return res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

exports.singlePost = async(req,res)=>{
    try{
        let data = await postSchema.findById(req.params.id)
        if(!data){
            return res.status(404).json({
                success:false,
                message:"No posts found"
            })
        }
        return res.status(200).json({
            success:true,
            message:"posts fetched successfully",
            count:data.length,
            data
        })
    }
    catch(error){
        return res.status(500).json({
            success:false,
            message:error.message
        })
    }
}