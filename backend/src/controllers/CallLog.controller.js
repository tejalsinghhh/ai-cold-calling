import CallLog from "../models/CallLog.js";
import Lead from "../models/Lead.js";

export const createCall = async (req, res) => {
  try {
    const { leadId } = req.body;
    const lead = await Lead.findById(leadId);
    if (!lead) return res.status(404).json({ success: false, error: "Lead not found" });

    const call = await CallLog.create({ lead: leadId });

    await Lead.findByIdAndUpdate(leadId, {
      totalCalls: lead.totalCalls + 1,
      lastCallAt: new Date(),
      status: "Contacted",
    });

    res.status(201).json({ success: true, data: call });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

export const addTranscriptTurn = async (req, res) => {
  try {
    const { speaker, text, sentiment, intent, audioUrl } = req.body;
    const call = await CallLog.findByIdAndUpdate(
      req.params.id,
      { $push: { transcript: { speaker, text, sentiment, intent, audioUrl } } },
      { new: true }
    );
    if (!call) return res.status(404).json({ success: false, error: "Call not found" });
    res.status(200).json({ success: true, data: call });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

export const endCall = async (req, res) => {
  try {
    const { outcome, overallSentiment } = req.body;
    const call = await CallLog.findById(req.params.id);
    if (!call) return res.status(404).json({ success: false, error: "Call not found" });

    const durationSeconds = Math.floor((new Date() - call.startedAt) / 1000);

    const updated = await CallLog.findByIdAndUpdate(
      req.params.id,
      { status: "Completed", endedAt: new Date(), durationSeconds, outcome, overallSentiment },
      { new: true }
    );
    res.status(200).json({ success: true, data: updated });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

export const getAllCalls = async (req, res) => {
  try {
    const calls = await CallLog.find().populate("lead", "name phone company").sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: calls.length, data: calls });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

export const getCallById = async (req, res) => {
  try {
    const call = await CallLog.findById(req.params.id).populate("lead", "name phone company");
    if (!call) return res.status(404).json({ success: false, error: "Call not found" });
    res.status(200).json({ success: true, data: call });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};