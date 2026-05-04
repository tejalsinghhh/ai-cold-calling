import express from "express";
import { register, login } from "../controllers/auth.controller.js";

const router = express.Router();

router.post("/login", login);   // ✅ correct
router.post("/register", register);

export default router;