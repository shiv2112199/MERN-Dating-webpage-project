import { userModel } from "../model/schema.js";
import bcrypt from "bcrypt"

export const userController = async (req, res) => {
    try {
        const { name, email, password, gender, age, location } = req.body;
        bcrypt.hash(password, 10, async (err, hashcode) => {
            if (err) {
                console.log(err)
            }
            const userDoc = { name, email, password: hashcode, gender, age };
            if (location && Array.isArray(location.coordinates) && location.coordinates.length === 2) {
                userDoc.location = location;
            }
            const result = new userModel(userDoc);
            await result.save();
            res.status(201).json({ message: "User register Successfully!", data: result });
        });
    }
    catch (err) {
        res.status(400).json({ message: "User can't register", err: err.message });
    }
}
