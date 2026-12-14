import express from "express";
import { getSettings } from "../controllers/settingsController.js";
const router = express.Router();
router.get("/", (req,res,next)=>Promise.resolve(getSettings(req,res)).catch(next));
export default router;
