import express from "express";
import { getResponse } from "../controllers/response.controller.js";

const router = express.Router();

router.post("/generate", getResponse);

export default router;