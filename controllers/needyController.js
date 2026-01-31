// controllers/needyController.js
import Needy from "../models/Needy.js";
import bcrypt from "bcryptjs";

export const registerNeedy = async (req, res) => {
  try {
    const {
      fullName,
      email,
      phone,
      address, // expect an object here
      reason,
      password,
    } = req.body;

    // Validate input
    if (
      !fullName ||
      !email ||
      !password ||
      !phone ||
      !address ||
      !address.roomNo ||
      !address.street ||
      !address.city ||
      !address.state ||
      !address.pincode ||
      !reason
    ) {
      return res.status(400).json({ error: "All fields are required" });
    }

    // Check if email already exists
    const existingNeedy = await Needy.findOne({ email });
    if (existingNeedy) {
      return res.status(409).json({ error: "Email already registered" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create needy user
    const newNeedy = await Needy.create({
      fullName,
      email,
      phone,
      address, // nested object
      reason,
      password: hashedPassword,
    });

    // Send response
    res.status(201).json({
      message: "Needy person registered successfully",
      data: {
        id: newNeedy._id,
        fullName: newNeedy.fullName,
        email: newNeedy.email,
      },
    });
  } catch (err) {
    console.error("Needy registration error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

// ✅ Function to check if email exists in Needy collection
export const checkNeedyEmail = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ exists: false });

    const user = await Needy.findOne({ email });

    if (user) {
      return res.status(200).json({ exists: true });
    } else {
      return res.status(404).json({ exists: false });
    }
  } catch (err) {
    console.error("Error in needy check:", err);
    res.status(500).json({ exists: false, error: "Internal server error" });
  }
};
