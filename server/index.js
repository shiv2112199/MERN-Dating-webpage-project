import express from "express";
import connectDB from "./db/connectDB.js";
import cors from "cors"
import { userController } from "./controller/userController.js";
import { loginController } from "./controller/loginController.js";
import { getController } from "./controller/getController.js";
import { getNearbyUsers } from "./controller/getNearByUser.js";


const app = express();
app.use(express.json());

connectDB();

const PORT = 3000;

app.use(cors({
    origin : "http://localhost:5173",
    methods : ["get","post","delete", "put"],
    credentials : true
}))

app.get("/", (req, res)=> {
    res.send("Hello")
})


app.post("/api/register",userController)
app.post("/api/login",loginController)
app.get("/api/alluser",getController)
app.get("/api/nearby-user", getNearbyUsers)


app.listen(PORT, ()=>{
    console.log("Server running on port :",PORT)
})
