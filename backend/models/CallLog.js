const mongoose = require("mongoose");

// A single turn in the conversation (one exchange)
const turnSchema = new mongoose.Schema(
  {
    speaker: {
      type: String,
      enum: ["agent", "customer"],
      required: true,
    },
    // Raw transcript text — written by Aditya's STT module
    text: {
      type: String,
      required: true,
    },
    // Populated by Aditya's sentiment module (Phase 2)
    sentiment: {
      type: String,
      enum: ["Positive", "Neutral", "Negative", "Objection", "Unknown"],
      default: "Unknown",
    },
    // Populated by Aditya's NLU module (Phase 2)
    intent: {
      type: String,
      default: null,
    },
    // Audio file path for TTS output — written by Tejal's TTS module
    audioUrl: {
      type: String,
      default: null,
    },
    timestamp: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: false }
);

const callLogSchema = new mongoose.Schema(
  {
    lead: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Lead",
      required: true,
    },

    status: {
      type: String,
      enum: ["In Progress", "Completed", "Failed", "No Answer"],
      default: "In Progress",
    },

    startedAt: {
      type: Date,
      default: Date.now,
    },
    endedAt: {
      type: Date,
    },
    durationSeconds: {
      type: Number,
      default: 0,
    },

    // Array of conversation turns — appended in real time
    transcript: [turnSchema],

    // Populated by Aditya's call summary module (Phase 3)
    summary: {
      type: String,
      default: null,
    },

    // Overall call sentiment — computed after call ends
    overallSentiment: {
      type: String,
      enum: ["Positive", "Neutral", "Negative", "Mixed", "Unknown"],
      default: "Unknown",
    },

    // Outcome set by the agent or AI after the call
    outcome: {
      type: String,
      enum: ["Interested", "Not Interested", "Callback Scheduled", "Converted", "Unknown"],
      default: "Unknown",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("CallLog", callLogSchema);