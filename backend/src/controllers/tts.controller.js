import say from "say";
import CallLog from "../models/CallLog.js";
import AudioFile from "../models/AudioFile.js";

export const speak = async (req, res) => {
  try {
    const { text, callLogId } = req.body;

    if (!text) {
      return res.status(400).json({ success: false, error: "Text is required" });
    }

    // Speak the text using Mac's built-in voice
    say.speak(text, null, 1.0, (err) => {
      if (err) console.error("TTS error:", err);
    });

    // Save record to DB if callLogId is provided
    if (callLogId) {
      const call = await CallLog.findById(callLogId);
      if (call) {
        const audio = await AudioFile.create({
          callLog: callLogId,
          text,
          filePath: "mac-builtin-tts",
          status: "Played",
        });

        // Also update the last transcript turn with audioUrl
        await CallLog.findByIdAndUpdate(callLogId, {
          $set: {
            [`transcript.${call.transcript.length - 1}.audioUrl`]: "mac-builtin-tts",
          },
        });
      }
    }

    res.status(200).json({
      success: true,
      message: "Speaking text",
      text,
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

export const stopSpeaking = async (req, res) => {
  try {
    say.stop();
    res.status(200).json({ success: true, message: "Stopped speaking" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};