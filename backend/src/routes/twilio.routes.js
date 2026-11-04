
import express from "express";

import {
  makeCall,
  voiceResponse,
  callStatusWebhook
} from "../controllers/twilio.controller.js";

const router = express.Router();

router.post("/call", makeCall);
router.post("/voice", voiceResponse);
router.post("/status", callStatusWebhook);

export default router;
