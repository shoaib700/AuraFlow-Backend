import express from "express";
import { getStats } from "../controllers/statsController.js";
const router = express.Router();
router.get("/", (req,res,next)=>Promise.resolve(getStats(req,res)).catch(next));
export default router;
