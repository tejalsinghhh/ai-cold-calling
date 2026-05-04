const mongoose = require("mongoose");

const leadSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
    },
    company: {
      type: String,
      trim: true,
    },

    // Populated by Aditya's lead scoring module (Phase 3)
    score: {
      type: String,
      enum: ["Hot", "Warm", "Cold", "Unscored"],
      default: "Unscored",
    },
    scoreValue: {
      type: Number,
      default: 0, // 0–100 numeric score
    },

    status: {
      type: String,
      enum: ["New", "Contacted", "Follow-up", "Converted", "Rejected"],
      default: "New",
    },

    totalCalls: {
      type: Number,
      default: 0,
    },
    lastCallAt: {
      type: Date,
    },

    notes: {
      type: String,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Lead", leadSchema);