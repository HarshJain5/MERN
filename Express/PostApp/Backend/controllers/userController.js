const userSchema = require("../models/userSchema");
const bcrypt = require("bcrypt")
const jwt = require('jsonwebtoken')

exports.registerUser = async (req, res) => {
    try {
        let { username, password, role } = req.body

        if (!username || !password) {
            return res.status(400).json({
                success: false,
                message: "username and password are required"
            });
        }

        let existingUser = await userSchema.findOne({ username });
        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "User already exists"
            });
        }

        password = await bcrypt.hash(password,10)
        await userSchema.create({ username, password, role });

        return res.status(201).json({
            success: true,
            message: "user created successfully"
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

exports.loginUser = async (req, res) => {
    try {
        const { username, password } = req.body || {};

        if (!username || !password) {
            return res.status(400).json({
                success: false,
                message: "username and password are required"
            });
        }

        let user = await userSchema.findOne({ username });
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "Username not Found"
            });
        }
        let isMatch = await bcrypt.compare(password,user.password)
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Password Mismatched"
            });
        }else{
            let token = await jwt.sign({_id:user._id},process.env.SECRET_KEY,{expiresIn:"40m"})
            return res.status(200).json({
            success: true,
            message: "login successful",
            data: {
                _id: user._id,
                username: user.username,
                role: user.role
            },token
        });
        }
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// exports.allUsers = async (req, res) => {
//     try {
//         let data = await userSchema.find();
//         if (data.length === 0) {
//             return res.status(404).json({
//                 success: false,
//                 message: "No users found"
//             });
//         }
//         return res.status(200).json({
//             success: true,
//             message: "users fetched successfully",
//             count: data.length,
//             data
//         });
//     }
//     catch (error) {
//         return res.status(500).json({
//             success: false,
//             message: error.message
//         });
//     }
// };

// exports.singleUser = async (req, res) => {
//     try {
//         let data = await userSchema.findById(req.params.id);
//         if (!data) {
//             return res.status(404).json({
//                 success: false,
//                 message: "No user found"
//             });
//         }
//         return res.status(200).json({
//             success: true,
//             message: "user fetched successfully",
//             data
//         });
//     }
//     catch (error) {
//         return res.status(500).json({
//             success: false,
//             message: error.message
//         });
//     }
// };

// exports.updateUser = async (req, res) => {
//     try {
//         let data = await userSchema.findByIdAndUpdate(req.params.id, req.body || {}, { new: true, runValidators: true });
//         if (!data) {
//             return res.status(404).json({
//                 success: false,
//                 message: "no user found with specified id"
//             });
//         }
//         return res.status(200).json({
//             success: true,
//             message: "user updated successfully",
//             data
//         });
//     }
//     catch (error) {
//         return res.status(500).json({
//             success: false,
//             message: error.message
//         });
//     }
// };

// exports.deleteUser = async (req, res) => {
//     try {
//         let data = await userSchema.findByIdAndDelete(req.params.id);
//         if (!data) {
//             return res.status(404).json({
//                 success: false,
//                 message: "User not found"
//             });
//         }
//         return res.status(200).json({
//             success: true,
//             message: "User deleted successfully",
//             data
//         });
//     }
//     catch (error) {
//         return res.status(500).json({
//             success: false,
//             message: error.message
//         });
//     }
// };
