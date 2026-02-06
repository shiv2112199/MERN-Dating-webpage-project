import { userModel } from "../model/schema.js";

export const getController = async (req, res)=>{
    try{
        const result = await userModel.find();
        res.status(200).json({ message: "All user get successfully.", data: result });
    }
    catch (err) {
        res.status(400).json({ message: "Can't get all users.", err: err.message });
    }
}