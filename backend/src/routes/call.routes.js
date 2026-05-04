import express from "express";
import Call from "../models/call.model.js";
import { detectIntent, detectSentiment, leadScore } from "../utils/ai.js";

const router = express.Router();

// GET /api/calls — fetch all calls, newest first
router.get("/", async (req, res) => {
  try {
    const calls = await Call.find().sort({ createdAt: -1 }).limit(50);
    res.json({ success: true, calls });
  } catch (err) {
    console.error("GET /api/calls error:", err);
    res.status(500).json({ success: false, message: "Failed to fetch calls" });
  }
});

// GET /api/calls/:id — fetch single call
router.get("/:id", async (req, res) => {
  try {
    const call = await Call.findById(req.params.id);
    if (!call) return res.status(404).json({ success: false, message: "Call not found" });
    res.json({ success: true, call });
  } catch (err) {
    console.error("GET /api/calls/:id error:", err);
    res.status(500).json({ success: false, message: "Failed to fetch call" });
  }
});

// POST /api/calls/process — process a new call with AI
router.post("/process", async (req, res) => {
  try {
    const { transcript, contact, company, phone, duration } = req.body;

    if (!transcript) {
      return res.status(400).json({ success: false, message: "Transcript is required" });
    }

    // Run AI analysis in parallel
    const [intent, sentiment, score] = await Promise.all([
      detectIntent(transcript),
      detectSentiment(transcript),
      leadScore(transcript),
    ]);

    const call = await Call.create({
      contact: contact || "Unknown",
      company: company || "Unknown",
      phone: phone || "",
      duration: duration || "0:00",
      transcript,
      intent,
      sentiment,
      score,
      status: "Completed",
    });

    res.status(201).json({ success: true, call });
  } catch (err) {
    console.error("POST /api/calls/process error:", err);
    res.status(500).json({ success: false, message: "Failed to process call" });
  }
});

// DELETE /api/calls/:id
router.delete("/:id", async (req, res) => {
  try {
    const call = await Call.findByIdAndDelete(req.params.id);
    if (!call) return res.status(404).json({ success: false, message: "Call not found" });
    res.json({ success: true, message: "Call deleted" });
  } catch (err) {
    console.error("DELETE /api/calls/:id error:", err);
    res.status(500).json({ success: false, message: "Failed to delete call" });
  }
});

export default router;