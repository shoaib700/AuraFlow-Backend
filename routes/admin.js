import express from 'express';
import {equal} from '../middleware/auth.js';
const router=express.Router();
let attempts=0,windowStart=Date.now();
router.post('/verify',(req,res)=>{
 if(Date.now()-windowStart>=60000){attempts=0;windowStart=Date.now();}
 if(++attempts>20)return res.status(429).json({error:'Try again later'});
 const {user,pass}=req.body||{};
 if(equal(user,process.env.ADMIN_USER)&&equal(pass,process.env.ADMIN_PASS)&&process.env.ADMIN_LOGIN_TOKEN?.length>=32){
 res.set('Cache-Control','no-store');return res.json({success:true,token:process.env.ADMIN_LOGIN_TOKEN});
 }
 res.status(401).json({success:false,message:'Invalid credentials'});
});
export default router;
