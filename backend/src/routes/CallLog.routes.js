import express from "express";
import {
  createCall,
  addTranscriptTurn,
  endCall,
  getAllCalls,
  getCallById,
} from "../controllers/CallLog.controller.js";

const router = express.Router();

router.post("/", createCall);
router.get("/", getAllCalls);
router.get("/:id", getCallById);
router.put("/:id/transcript", addTranscriptTurn);
router.put("/:id/end", endCall);

export default router;