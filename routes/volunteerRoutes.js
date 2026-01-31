import express from "express";
import { getVolunteers, registerVolunteer, hireVolunteer, updateVolunteerRole } from "../controllers/volunteerController.js";


const router = express.Router();

router.get("/", getVolunteers); // ✅ New route
router.post("/register", registerVolunteer);
router.put("/hire/:id", hireVolunteer); // ✅ New route
router.put('/apply/:id', updateVolunteerRole);

export default router;
