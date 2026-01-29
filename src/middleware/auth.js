import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'

dotenv.config();

const authMiddleware = (req,res,next) => {
    // Authorization: Bearer <accessToken>
    const authHeader = req.headers.authorization;

    if(!authHeader || !authHeader.startsWith("Bearer ")){ 
        return res.status(401).json({ message: "No token provided" }); 
    }

    const token = authHeader.split(" ")[1];

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY,(err,decode)=>{
            if(err){
                return res.status(403).json({message:"Invalid Token"});
            }
        }); 
        req.user = decoded; // attach user info 
        next(); // move to next middleware/route 
    } 
    catch(err){ 
        return res.status(401).json({ message: "Invalid or expired token" }); 
    }
}

export default authMiddleware