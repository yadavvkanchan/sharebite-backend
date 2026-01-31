import express from "express";
import {
  createDonation,
  getAllDonations,
  claimDonation,
  getDonationCountByEmail,
} from "../controllers/donationController.js";

const router = express.Router();

router.post("/", createDonation); // POST /api/donations
router.get("/", getAllDonations); // GET /api/donations
router.patch("/:donationId/claim", claimDonation); // PATCH /api/donations/:donationId/claim
router.get("/count/:email", getDonationCountByEmail); // new route

export default router;
