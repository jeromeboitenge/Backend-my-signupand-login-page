import { Router } from "express";
import  Register from '../controller/userRegister';
import Login from '../controller/userLogin'


const router=Router()
//registraion router
router.post('/signup',Register)

router.post('/login',Login)


export default router