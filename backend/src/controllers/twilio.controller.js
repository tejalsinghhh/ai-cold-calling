
import twilio from "twilio";
import Call from "../models/call.model.js";

const getTwilioClient = () => {
  const { TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN } = process.env;

  if (!TWILIO_ACCOUNT_SID || !TWILIO_AUTH_TOKEN) {
    throw new Error("Twilio credentials are missing in .env");
  }

  return twilio(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN);
};

// Start an outbound call and save it in MongoDB
export const makeCall = async (req, res) => {
  let callRecord;

  try {
    const { to, customerName, company } = req.body;

    if (!to) {
      return res.status(400).json({
        success: false,
        message: "Customer phone number is required"
      });
    }

    const { TWILIO_PHONE_NUMBER, PUBLIC_BASE_URL } = process.env;

    if (!TWILIO_PHONE_NUMBER || !PUBLIC_BASE_URL) {
      return res.status(400).json({
        success: false,
        message: "Twilio configuration is missing"
      });
    }

    // Create a database record first
    callRecord = await Call.create({
      contact: customerName || "Unknown",
      customerName: customerName || "Unknown",
      company: company || "Unknown",
      phone: to,
      status: "Initiated",
      callStatus: "queued",
      callDirection: "Outbound",
      connected: false,
      analysisStatus: "Pending"
    });

    const client = getTwilioClient();

    const baseUrl = PUBLIC_BASE_URL.replace(/\/$/, "");

    const call = await client.calls.create({
      to,
      from: TWILIO_PHONE_NUMBER,

      url: `${baseUrl}/api/v1/twilio/voice?name=${encodeURIComponent(customerName || "there")}`,
      method: "POST",

      statusCallback: `${baseUrl}/api/v1/twilio/status`,
      statusCallbackMethod: "POST",
      statusCallbackEvent: [
        "initiated",
        "ringing",
        "answered",
        "completed"
      ]
    });

    // Save Twilio's call ID
    callRecord.callSid = call.sid;
    callRecord.callStatus = call.status;
    callRecord.status = "Initiated";
    callRecord.startedAt = new Date();

    await callRecord.save();

    return res.status(200).json({
      success: true,
      message: "Call initiated and saved successfully",
      callSid: call.sid,
      status: call.status,
      databaseId: callRecord._id
    });

  } catch (error) {
    console.error("Twilio Call Error:", error.message);

    if (callRecord) {
      callRecord.status = "Failed";
      callRecord.callStatus = "failed";
      await callRecord.save();
    }

    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Receive call status updates from Twilio
export const callStatusWebhook = async (req, res) => {
  try {
    const {
      CallSid,
      CallStatus,
      CallDuration
    } = req.body;

    if (!CallSid) {
      return res.sendStatus(400);
    }

    const callRecord = await Call.findOne({
      callSid: CallSid
    });

    if (!callRecord) {
      console.log("Call record not found:", CallSid);
      return res.sendStatus(200);
    }

    callRecord.callStatus = CallStatus;

    switch (CallStatus) {
      case "initiated":
        callRecord.status = "Initiated";
        break;

      case "ringing":
        callRecord.status = "Ringing";
        break;

      case "in-progress":
case "answered":
  callRecord.status = "Connected";
  callRecord.connected = true;
  break;

      case "completed":
        callRecord.status = callRecord.connected
          ? "Completed"
          : "Not Answered";

        callRecord.endedAt = new Date();

        if (CallDuration !== undefined) {
          const seconds = Number(CallDuration) || 0;
          const minutes = Math.floor(seconds / 60);
          const remainingSeconds = seconds % 60;

          callRecord.duration =
            `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
        }
        break;

      case "busy":
        callRecord.status = "Busy";
        break;

      case "no-answer":
        callRecord.status = "Not Answered";
        break;

      case "failed":
        callRecord.status = "Failed";
        break;

      default:
        callRecord.status = CallStatus;
    }

    await callRecord.save();

    console.log("Call updated:", CallSid, CallStatus);

    return res.sendStatus(200);

  } catch (error) {
    console.error("Call Status Webhook Error:", error.message);
    return res.sendStatus(500);
  }
};

// Twilio voice response
export const voiceResponse = (req, res) => {
  const twiml = new twilio.twiml.VoiceResponse();
  const customerName = req.query.name || "there";

  twiml.say(
    { voice: "Polly.Joanna", language: "en-US" },
    `Hello ${customerName}! This is an AI assistant calling to introduce our product. Is this a good time to talk?`
  );

  twiml.pause({ length: 2 });

  twiml.say(
    { voice: "Polly.Joanna", language: "en-US" },
    "Thank you for your time. Goodbye!"
  );

  res.type("text/xml");
  res.send(twiml.toString());
};
