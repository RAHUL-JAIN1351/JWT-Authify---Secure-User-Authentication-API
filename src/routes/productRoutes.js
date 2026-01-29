import { Router } from "express"
import authMiddleware from "../middleware/Auth.js";

const router = Router();

router.get('/',authMiddleware,(req,res)=>{
    res.send("Products Can Be Viewed")
});

export default router