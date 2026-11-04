
import mongoose from "mongoose";

const callSchema = new mongoose.Schema(
  {
    contact: { type: String, default: "Unknown" },
    company: { type: String, default: "Unknown" },
    phone: { type: String, default: "" },

    // Call details
    duration: { type: String, default: "0:00" },
    transcript: { type: String, default: "" },
    customerResponse: { type: String, default: "" },

    // AI analysis
    intent: { type: String, default: "Pending" },
    sentiment: { type: String, default: "Pending" },
    score: { type: Number, default: 0 },
    leadScore: { type: Number, default: 0 },
    summary: { type: String, default: "" },

    // Call status
    status: {
      type: String,
      default: "Initiated"
    },
    callStatus: {
      type: String,
      default: "queued"
    },
    connected: {
      type: Boolean,
      default: false
    },
    analysisStatus: {
      type: String,
      default: "Pending"
    },

    // Twilio tracking
    callSid: {
      type: String,
      default: "",
      index: true
    },
    callDirection: {
      type: String,
      default: "Outbound"
    },
    startedAt: { type: Date },
    endedAt: { type: Date },

    // Existing compatibility fields
    customerName: { type: String }
  },
  { timestamps: true }
);

export default mongoose.model("Call", callSchema);
