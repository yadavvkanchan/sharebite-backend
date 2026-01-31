import express from "express";
import { claimDonation } from "../controllers/claimDonationController.js";

const router = express.Router();

router.put("/:donationId/claim", claimDonation);

export default router;
