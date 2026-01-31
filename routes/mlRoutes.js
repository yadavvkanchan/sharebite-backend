import express from "express";
import { getDonationData } from "../controllers/mlController.js";

const router = express.Router();

// API route for ML dashboard data
router.get("/data", getDonationData);

export default router;
