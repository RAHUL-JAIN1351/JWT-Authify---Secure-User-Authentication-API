import { Router } from "express"
import { doSignup , doLogin } from '../controllers/userController.js'

const router = Router();

router.post('/signup',doSignup);

router.post('/login',doLogin);

export default router