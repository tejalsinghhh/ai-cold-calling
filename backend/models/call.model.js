import mongoose from "mongoose";
const callSchema = new mongoose.Schema(
  {
    customerName: {
      type: String,
      required: true,
    },
    customerResponse: {
      type: String,
      required: true,
    },
    intent: {
      type: String,
    },
    sentiment: {
      type: String,
    },
    leadScore: {
      type: Number,
    },
    // 👇 ADD THIS
    summary: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Call", callSchema);