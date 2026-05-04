import express from "express";

import authRoutes from "./routes/auth.routes.js";
import callRoutes from "./routes/call.routes.js";
import leadRoutes from "./routes/lead.routes.js";
import responseRoutes from "./routes/response.routes.js";
import callLogRoutes from "./routes/CallLog.routes.js";
import ttsRoutes from "./routes/tts.routes.js";

const app = express();

/* Middleware */
app.use(express.json());

/* Routes */

app.use("/api/v1/auth", authRoutes);

app.use("/api/v1/calls", callRoutes);

app.use("/api/v1/leads", leadRoutes);

app.use("/api/v1/response", responseRoutes);

app.use("/api/v1/calllogs", callLogRoutes);

app.use("/api/v1/tts", ttsRoutes);

/* Test route */

app.get("/", (req, res) => {
  res.send("API is running");
});

export default app;