import bcrypt from "bcrypt";
import { userModel } from "../model/schema.js";
import jwt from 'jsonwebtoken';
const YOUR_SECRE$T_KEY = "fuifngeg424@#"

export const loginController = async (req,res)=>{
    try {
        console.log("checkUser endpoint called")
        const {email, password} = req.body
        console.log("received email:", email, "password:", password)
        const user = await userModel.findOne({email});
        
        // Check if user exists before comparing password
        if (!user) {
            return res.status(401).json({ success: false, message: "Invalid username and password" })
        }
        
        const isPasswordMatch = await bcrypt.compare(password, user.password)
        console.log("bcrypt compare result:", isPasswordMatch)
        
        if (isPasswordMatch) {
            // token generate
            let token = await jwt.sign({"tokenId": user._id}, YOUR_SECRE$T_KEY, {expiresIn: "1h"});
            console.log("token generated:", token)
            console.log("User Login Data:", { userId: user._id, email: user.email, name: user.name })
            console.log("Token Details:", { token: token, expiresIn: "1h" })
            
            return res
                .status(200)
                .json({ success: true, message: "Login Successfully", token: token });
        } else {
            return res
                .status(401)
                .json({ success: false, message: "Invalid username and password" });
        }
    } catch(err) {
        console.log("checkUser error:", err)
        return res.status(500).json({ success: false, message: "Error during login", error: err.message })
    }
}