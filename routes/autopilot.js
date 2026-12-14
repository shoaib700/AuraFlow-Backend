import express from 'express';
import {autopilotEngine} from '../utils/ai.js';
const router=express.Router();
router.post('/',async(req,res)=>{
 const task=req.body?.task??req.body?.query;
 if(typeof task!=='string'||!task.trim()||task.length>4000)return res.status(400).json({error:'Task must contain 1–4000 characters'});
 if(!process.env.OPENAI_API_KEY)return res.status(503).json({error:'AI provider not configured'});
 try{const response=await autopilotEngine(task);res.json({status:'draft',executed:false,response});}
 catch{res.status(502).json({error:'AI provider failed'});}
});
export default router;
