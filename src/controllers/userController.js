import bcrypt from 'bcrypt'
import User from '../models/User.js'
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'

dotenv.config()

export const doSignup = async (req,res) => {
    try{
        const { name , age , email , password } = req.body;
        const encryptPassword = await bcrypt.hash(password,10);

        const exist = await User.find({email});

        if(exist.length){
            return res.json({message:"User Is Already Registered"});
        }

        const user = await User.create({
            name : name,
            age : age,
            email : email,
            password : encryptPassword
        });

        const JWT_SECRET_KEY = process.env.JWT_SECRET_KEY
        const REFRESH_SECRET_KEY = process.env.REFRESH_SECRET_KEY

        const jwtToken = jwt.sign({
            name : name,
            email : email
        },
        JWT_SECRET_KEY,
        { expiresIn : "10m"});

        const refreshToken = jwt.sign({
            name : name,
            email : email
        },
        REFRESH_SECRET_KEY,
        { expiresIn : "7d"});
        
        res.cookie("accessToken",jwtToken);
        res.cookie("refreshToken",refreshToken);

        return res.status(201).json({message:"User Registered..","user":user,"accessToken":jwtToken,"refreshToken":refreshToken});
    }
    catch(err){
        res.status(400).json({error:err.message});
    }
}

export const doLogin = async (req,res) => {
    try{
        const { email , password } = req.body;

        const user = await User.findOne({email});
        if(!user){
            return res.status(401).json({message:"Invalid Credentials.."});
        }

        const isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.status(401).json({message:"Incorrect Email Or Password"});
        }

        const JWT_SECRET_KEY = process.env.JWT_SECRET_KEY
        const REFRESH_SECRET_KEY = process.env.REFRESH_SECRET_KEY

        const jwtToken = jwt.sign({
            id : user._id,
            name : user.name
        },
        JWT_SECRET_KEY,
        { expiresIn : "10m"});

        const refreshToken = jwt.sign({
            id : user._id,
            name : user.name
        },
        REFRESH_SECRET_KEY,
        { expiresIn : "7d"});
        
        res.cookie("accessToken",jwtToken);
        res.cookie("refreshToken",refreshToken);

        return res.status(201).json({message:"User LoggedIn..","user":user,"accessToken":jwtToken,"refreshToken":refreshToken});
    }
    catch(err){
        res.status(400).json({error:err.message});
    }
}
