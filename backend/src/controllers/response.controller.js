import { generateResponse } from "../utils/responseEngine.js";
import CallLog from "../models/CallLog.js";
import say from "say";

export const getResponse = async (req, res) => {
  try {
    const { intent, sentiment, callLogId } = req.body;

    if (!intent && !sentiment) {
      return res.status(400).json({ success: false, error: "Intent or sentiment is required" });
    }

    // Generate smart reply
    const replyText = generateResponse(intent, sentiment);

    // Save reply as agent turn in transcript
    if (callLogId) {
      await CallLog.findByIdAndUpdate(callLogId, {
        $push: {
          transcript: {
            speaker: "agent",
            text: replyText,
            sentiment: "Neutral",
            intent: "response",
          },
        },
      });
    }

    // Send response FIRST then speak
    res.status(200).json({
      success: true,
      reply: replyText,
      intent,
      sentiment,
    });

    // Speak after responding
    say.speak(replyText);

  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};