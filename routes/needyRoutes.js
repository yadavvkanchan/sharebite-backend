// sharebite-backend/routes/needyRoutes.js
import express from "express";
import { registerNeedy, checkNeedyEmail } from "../controllers/needyController.js";

const router = express.Router();

// ✅ POST /api/needy/check
router.post("/register", registerNeedy); // ✅ make sure this exists
router.post("/check", checkNeedyEmail);

export default router;
