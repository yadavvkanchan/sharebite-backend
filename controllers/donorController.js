// controllers/donorController.js
import Donor from "../models/Donor.js";
import bcrypt from "bcryptjs";

export const registerDonor = async (req, res) => {
  try {
    const { fullName, email, phone, password, address } = req.body;

    if (!fullName || !email || !phone || !password || !address) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const donor = new Donor({
      fullName,
      email,
      phone,
      password: hashedPassword,
      address: {
        roomNo: address.roomNo,
        street: address.street,
        city: address.city,
        state: address.state,
        zipCode: address.zipCode,
        country: address.country || "India"
      }
    });

    await donor.save();
    res.status(201).json({ message: "Donor registered successfully", donor });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error registering donor" });
  }
};
