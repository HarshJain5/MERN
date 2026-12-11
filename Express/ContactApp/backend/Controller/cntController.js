const contactSchema=require("../models/contactSchema")

exports.createContact=async(req,res)=>{
    try{
        let { fname, lname, phno, loc } = req.body;
        if (!fname || !lname || !phno || !loc) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            })
        }
        // let existingContact = await contactSchema.findOne({ $or: [{ fname }, { phno }] });
        let existingContact = await contactSchema.findOne( { phno } );

        if (existingContact) {
            return res.status(400).json({
                success: false,
                message: "Contact with this phone number already exists"
            })
        }

        // await contactSchema.create(req.body)   because we dont want to take risk to insert extra fields 
        await contactSchema.create({ fname, lname, phno, loc })

        return res.status(201).json({
            success:true,
            message:"contact saves sucessfully"
        })
    }
    catch(error){
        if (error.name === 'ValidationError') {
            return res.status(400).json({
                success: false,
                message: error.message
            })
        }else{
            return res.status(500).json({
                success: false,
                message: error.message
            })
        }
    }
}

exports.allContacts = async(req,res)=>{
    try {
        let data = await contactSchema.find()
        if(data.length===0){
            return res.status(404).json({
                success:false,
                message:"No contacts found"
            })
        }
        return res.status(200).json({
            success:true,
            message:"contact Fetched sucessfully",
            count:data.length,
            data
        })
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

//fetching single contact
exports.singleContact = async(req,res)=>{
    try{
        let data = await contactSchema.findOne({_id:req.params.id})
        if(!data){
            return res.status(404).json({
                success:false,
                message:"No contacts found"
            })
        }
        return res.status(200).json({
            success:true,
            message:"contact Fetched sucessfully",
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

//update 
exports.updateContact = async (req, res) => {
    try {
        let data = await contactSchema.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if(!data){
        return res.status(404).json({success:false,message:"no contact found with specified id"})
    }
    return res.status(200).json({
        success:true,message:"contact updated sucessfully",data
    })
    }catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

exports.deleteContact = async (req, res) => {
    try {
        let { id } = req.params;

        let data = await contactSchema.findByIdAndDelete(id);

        if (!data) {
            return res.status(404).json({
                success: false,
                message: "Contact not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Contact deleted successfully",
            data
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}