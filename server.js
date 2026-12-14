import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import {connectDB} from './config/db.js';
import deals from './routes/deals.js';
import blogs from './routes/blogs.js';
import settings from './routes/settings.js';
import stats from './routes/stats.js';
import seo from './routes/seo.js';
import autopilot from './routes/autopilot.js';
import admin from './routes/admin.js';
import {requireAdmin} from './middleware/auth.js';
export function createApp(){
 const app=express();
 app.disable('x-powered-by');
 const origins=(process.env.ALLOWED_ORIGINS||'').split(',').map(x=>x.trim()).filter(Boolean);
 app.use(cors({origin:(origin,cb)=>cb(null,!origin||origins.includes(origin))}));
 app.use(express.json({limit:'32kb'}));
 app.use((req,res,next)=>{res.set('X-Content-Type-Options','nosniff');next();});
 app.get('/',(req,res)=>res.json({service:'AuraFlow Backend'}));
 app.get('/health',(req,res)=>{const ready=mongoose.connection.readyState===1;res.status(ready?200:503).json({ready});});
 app.use('/api/admin',admin);
 app.use('/api/deals',deals);
 app.use('/api/blogs',blogs);
 app.use('/api/settings',requireAdmin,settings);
 app.use('/api/stats',requireAdmin,stats);
 app.use('/api/seo',requireAdmin,seo);
 app.use('/api/autopilot',requireAdmin,autopilot);
 app.use((req,res)=>res.status(404).json({error:'Not found'}));
 app.use((err,req,res,next)=>{if(res.headersSent)return next(err);console.error('Request failed',err.name);res.status(err.status===400?400:err.status===413?413:500).json({error:'Request failed'});});
 return app;
}
async function start(){
 if(!process.env.ADMIN_USER||!process.env.ADMIN_PASS||!(process.env.ADMIN_LOGIN_TOKEN?.length>=32))throw new Error('Admin configuration missing or token too short');
 await connectDB();
 createApp().listen(process.env.PORT||5000);
}
if(process.env.NODE_ENV!=='test')start().catch(err=>{console.error('Startup failed:',err.name);process.exit(1);});
