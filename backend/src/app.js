console.log("🔥 APP.JS IS DEFINITELY RUNNING");
import express from "express";
import authRoutes from "./routes/auth.routes.js";

const app = express();

app.use(express.json());

app.use((req, res, next) => {
  console.log("➡️ HIT:", req.method, req.url);
  next();
});
app.use("/api/v1/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("Backend running successfully 🚀");
});

export default app;
