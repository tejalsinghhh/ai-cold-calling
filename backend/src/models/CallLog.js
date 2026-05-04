const mongoose = require("mongoose");

const CallLogSchema = new mongoose.Schema({

    phoneNumber: {
        type: String,
        required: true
    },

    transcript: {
        type: String
    },

    intent: {
        type: String
    },

    sentiment: {
        type: String
    },

    leadScore: {
        type: String
    },

    summary: {
        type: String
    },

    response: {
        type: String
    },

    lead: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Lead",
        default: null
    }

}, {
    timestamps: true
});

module.exports = mongoose.model(
    "CallLog",
    CallLogSchema
);