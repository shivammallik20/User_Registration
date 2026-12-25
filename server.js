const express = require('express');
const connectDB =require("./config/db");
const cors =require("cors");
const UserModel=require("./models/user.models");

connectDB();

const app = express();

app.use(express.json());

app.use(cors({
    origin:"http://localhost:5173",
}),
);

app.post("/register",async(req,res)=>{

    try{
        let {fullName,email,password,mobile,address}=req.body;
        if(!fullName||!eamil||!password){
            return res.status(400).json({
                success:false,
                message:"all fields are required",
            });
        }

        let newUser= await UserModel.create({
            fullName,
            email,
            password,
            mobile,
            address
        });

        return res.status(201).json({
            success:true,
            message:"user registered successfully",
            user:newUser
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success:false,
            message:"internal server error"
        });
    }
});


app.get("/users",async(req,res)=>{
    try{
        let users= await UserModel.find();

        return res.status(200).json({
            message:"User fetched",
            success:true,
            data:user,
        });
    }
    catch(error){
        console.error(error);
        return res.status(500).json({
            success:false,
            message:"internal server error",
        });
    }
});

app.listen(3000,()=>{
    console.log("Sever is running on port 3000");
});


