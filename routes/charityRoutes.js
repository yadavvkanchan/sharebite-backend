import express from "express";
import { registerCharity } from "../controllers/charityController.js";

const router = express.Router();

// POST /api/charity/register
router.post("/register", registerCharity);

export default router;
