// controllers/charityController.js
import Charity from "../models/Charity.js";
import bcrypt from "bcryptjs";

export const registerCharity = async (req, res) => {
  try {
    const { orgName, email, contactPerson, phone, address, password } = req.body;

    // Destructure address fields properly
    const { flat, street, area, city, pincode } = address || {};

    // Validate input
    if (
      !orgName || !email || !password || !contactPerson || !phone ||
      !flat || !street || !area || !city || !pincode
    ) {
      return res.status(400).json({ error: "All fields are required" });
    }

    // Check if email already exists
    const existingCharity = await Charity.findOne({ email });
    if (existingCharity) {
      return res.status(409).json({ error: "Email already registered" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create charity
    const newCharity = await Charity.create({
      orgName,
      email,
      password: hashedPassword,
      contactPerson,
      phone,
      address: { flat, street, area, city, pincode }
    });

    res.status(201).json({
      message: "Charity registered successfully",
      data: {
        id: newCharity._id,
        orgName: newCharity.orgName,
        email: newCharity.email,
      },
    });
  } catch (err) {
    console.error("Charity registration error:", err);
    res.status(500).json({ error: "Server error" });
  }
};
