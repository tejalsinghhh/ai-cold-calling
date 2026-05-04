import express from "express";
import { speak, stopSpeaking } from "../controllers/tts.controller.js";

const router = express.Router();

router.post("/speak", speak);
router.post("/stop", stopSpeaking);

export default router;