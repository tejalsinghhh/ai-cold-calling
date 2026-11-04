import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.routes.js";
import callRoutes from "./routes/call.routes.js";
import leadRoutes from "./routes/lead.routes.js";
import responseRoutes from "./routes/response.routes.js";
import callLogRoutes from "./routes/CallLog.routes.js";
import ttsRoutes from "./routes/tts.routes.js";
import twilioRoutes from "./routes/twilio.routes.js";
const app = express();

/* Middleware */
app.use(cors());
app.use(express.json());

/* Routes */

app.use("/api/v1/auth", authRoutes);

app.use("/api/v1/calls", callRoutes);

app.use("/api/v1/leads", leadRoutes);

app.use("/api/v1/response", responseRoutes);

app.use("/api/v1/calllogs", callLogRoutes);

app.use("/api/v1/tts", ttsRoutes);
app.use("/api/v1/twilio", twilioRoutes);

/* Test route */

app.get("/", (req, res) => {
  res.send("API is running");
});

export default app;