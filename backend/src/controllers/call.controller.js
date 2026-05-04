const CallLog = require("../models/CallLog");

// Import services
const speechToText = require("../services/stt.service");
const detectIntent = require("../services/nlu.service");
const analyzeSentiment = require("../services/sentiment.service");
const scoreLead = require("../services/scoring.service");
const generateSummary = require("../services/summary.service");



// =============================
// PROCESS CALL
// =============================

exports.processCall = async (req, res) => {

    try {

        console.log("Processing call...");

        // Step 1 — Get audio
        const audioFile =
            req.body.audio || "sample.wav";

        // Step 2 — Speech to Text
        const transcript =
            await speechToText(audioFile);

        // Step 3 — Detect Intent
        const intent =
            detectIntent(transcript);

        // Step 4 — Sentiment
        const sentiment =
            analyzeSentiment(transcript);

        // Step 5 — Lead Score
        const leadScore =
            scoreLead(intent, sentiment);

        // Step 6 — Summary
        const summary =
            generateSummary(transcript);

        // Step 7 — Save to DB
        const newCall = new CallLog({

            phoneNumber:
                req.body.phoneNumber || "9999999999",

            transcript:
                transcript,

            intent:
                intent,

            sentiment:
                sentiment,

            leadScore:
                leadScore,

            summary:
                summary,

            response:
                "AI response generated",

            lead: null

        });

        await newCall.save();

        res.status(200).json({
            message: "Call processed successfully",
            data: newCall
        });

    }

    catch (error) {

        console.error("PROCESS CALL ERROR:", error);

        res.status(500).json({
            message: "Error processing call",
            error: error.message
        });

    }

};



// =============================
// GET ALL CALLS
// =============================

exports.getAllCalls = async (req, res) => {

    try {

        const calls =
            await CallLog.find();

        res.status(200).json(calls);

    }

    catch (error) {

        res.status(500).json({
            message: "Error fetching calls",
            error: error.message
        });

    }

};



// =============================
// GET CALL BY ID
// =============================

exports.getCallById = async (req, res) => {

    try {

        const call =
            await CallLog.findById(req.params.id);

        res.status(200).json(call);

    }

    catch (error) {

        res.status(500).json({
            message: "Error fetching call",
            error: error.message
        });

    }

};



// =============================
// DELETE CALL
// =============================

exports.deleteCall = async (req, res) => {

    try {

        await CallLog.findByIdAndDelete(
            req.params.id
        );

        res.status(200).json({
            message: "Call deleted successfully"
        });

    }

    catch (error) {

        res.status(500).json({
            message: "Error deleting call",
            error: error.message
        });

    }

};