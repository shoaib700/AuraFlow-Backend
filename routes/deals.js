import express from "express";
import { getDeals } from "../controllers/dealsController.js";
const router = express.Router();
router.get("/", (req,res,next)=>Promise.resolve(getDeals(req,res)).catch(next));
export default router;
