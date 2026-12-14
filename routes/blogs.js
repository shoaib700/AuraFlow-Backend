import express from "express";
import { getBlogs } from "../controllers/blogsController.js";
const router = express.Router();
router.get("/", (req,res,next)=>Promise.resolve(getBlogs(req,res)).catch(next));
export default router;
