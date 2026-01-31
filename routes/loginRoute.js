import express from "express";
import bcrypt from "bcryptjs";
import Donor from "../models/Donor.js";
import Charity from "../models/Charity.js";
import Needy from "../models/Needy.js";
import Volunteer from "../models/Volunteer.js"; // ✅ NEW IMPORT

const router = express.Router();

router.post("/", async (req, res) => {
  const { email, password } = req.body;

  try {
    // Step 1: Try Donor collection
    let user = await Donor.findOne({ email });
    let role = "donor";

    // Step 2: If not found, try Charity
    if (!user) {
      user = await Charity.findOne({ email });
      role = "charity";
    }

    // Step 3: If still not found, try Needy
    if (!user) {
      user = await Needy.findOne({ email });
      role = "needy";
    }

    // ✅ Step 4: If still not found, try Volunteer
    if (!user) {
      user = await Volunteer.findOne({ email });
      role = "volunteer";
    }


    // Step 5: If still not found, invalid email
    if (!user) {
      return res.status(400).json({ message: "Email not registered" });
    }

    // Step 6: Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }

    // Step 7: Return success
    return res.status(200).json({
      message: "Login successful",
      role,
      user: {
        id: user._id,
        email: user.email,
        fullName: user.fullName || user.name, // depending on your schema
      },
    });

  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
