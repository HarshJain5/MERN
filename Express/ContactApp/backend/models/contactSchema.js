const { Schema, model } = require("mongoose");


let contactSchema = new Schema({
    fname: {
        type: String,
        required: true,
        unique: true,
        minLength:[2,"First name should be at least 2 characters long"],
        trim: true,
    }, 
    lname: {
        type: String,
        required: true,
        minLength:[2,"Last name should be at least 2 characters long"],
        trim: true,
    },
    phno: {
        type: String,
        required: true,
        unique: true,
        match: [/^[6-9][0-9]{9}$/, "Phone number should be a valid 10 digit number starting with 6,7,8 or 9"],
    },
    loc: {
        type: String,
        required: true,
        enum: {
            values: ["mobile", "sim", "email"],
            message: "Location should be either mobile, sim or email",

        },
        lowercase: true,
    }
},{versionKey:false,timestamps:true}
)

module.exports = model("Contact", contactSchema);