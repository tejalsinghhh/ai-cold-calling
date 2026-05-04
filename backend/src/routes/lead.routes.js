import express from "express";
import {
  createLead,
  getAllLeads,
  getLeadById,
  updateLead,
} from "../controllers/lead.controller.js";

const router = express.Router();

router.post("/", createLead);
router.get("/", getAllLeads);
router.get("/:id", getLeadById);
router.put("/:id", updateLead);

export default router;