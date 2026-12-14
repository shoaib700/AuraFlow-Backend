import express from 'express';
import {autopilotEngine} from '../utils/ai.js';
const router=express.Router();
router.post('/',async(req,res)=>{
 const {keyword,limit=5}=req.body||{};
 if(typeof keyword!=='string'||!keyword.trim()||keyword.length>200||!Number.isInteger(limit)||limit<1||limit>10)return res.status(400).json({error:'Valid keyword and limit (1–10) required'});
 if(!process.env.OPENAI_API_KEY)return res.status(503).json({error:'AI provider not configured'});
 try{const draft=await autopilotEngine('Draft '+limit+' distinct SEO page ideas with titles, descriptions and slugs for keyword: '+JSON.stringify(keyword)+'. Do not invent search volumes or rankings.');res.json({status:'draft',published:false,draft});}
 catch{res.status(502).json({error:'AI provider failed'});}
});
export default router;
