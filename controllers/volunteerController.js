import Volunteer from "../models/Volunteer.js";
import Charity from '../models/Charity.js';
import nodemailer from 'nodemailer';
import bcrypt from "bcryptjs";

// 📌 Hire Volunteer
export const hireVolunteer = async (req, res) => {
  const { id } = req.params; // volunteer ID from URL
  const { charityId, charityName, schedule } = req.body;

  try {
    const volunteer = await Volunteer.findById(id);
    if (!volunteer) {
      return res.status(404).json({ message: "Volunteer not found" });
    }

    if (volunteer.status === 'Hired') {
      return res.status(400).json({ message: "Volunteer already hired" });
    }

    volunteer.status = 'Hired';
    volunteer.hiredBy = charityId;
    volunteer.schedule = schedule;
    await volunteer.save();

    await sendVolunteerEmail(
      volunteer.email,
      volunteer.fullName,
      charityName,
      schedule,
      volunteer.rolePreference
    );

    res.status(200).json({ message: "Volunteer hired and notified via email" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to hire volunteer", error: err.message });
  }
};

// 📌 Register Volunteer (with address)
export const registerVolunteer = async (req, res) => {
  try {
    const {
      fullName,
      email,
      password,
      phone,
      availability,
      rolePreference,
      address // { street, city, state, postalCode, country }
    } = req.body;

    // Check if already exists
    const existing = await Volunteer.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Volunteer already registered." });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const newVolunteer = new Volunteer({
      fullName,
      email,
      password: hashedPassword,
      phone,
      availability,
      rolePreference,
      address: {
        street: address?.street || "",
        city: address?.city || "",
        state: address?.state || "",
        postalCode: address?.postalCode || "",
        country: address?.country || ""
      }
    });

    await newVolunteer.save();

    res.status(201).json({ message: "Volunteer registered successfully!" });
  } catch (error) {
    console.error("❌ Error registering volunteer:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// 📌 Get All Volunteers
export const getVolunteers = async (req, res) => {
  try {
    const volunteers = await Volunteer.find();
    res.status(200).json(volunteers);
  } catch (error) {
    res.status(500).json({ message: "Error fetching volunteers" });
  }
};

// 📌 Email Helper
const sendVolunteerEmail = async (email, name, charityName, schedule, role) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      },
    });

    const mailOptions = {
      from: `"ShareBite Team" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "You've Been Hired as a Volunteer!",
      html: `
        <h2>Hi ${name},</h2>
        <p>You've been hired by <strong>${charityName}</strong> to volunteer.</p>
        <p><strong>Role:</strong> ${role}</p>
        <p><strong>Schedule:</strong> ${schedule}</p>
        <p>Thank you for supporting the community!</p>
        <br />
        <p>- ShareBite Team</p>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log(`📨 Email sent to ${email}`);
  } catch (err) {
    console.error("❌ Error sending email:", err.message);
  }
};

// 📌 Update Volunteer Role
export const updateVolunteerRole = async (req, res) => {
  try {
    const { id } = req.params;
    const { rolePreference } = req.body;

    const volunteer = await Volunteer.findById(id);
    if (!volunteer) {
      return res.status(404).json({ message: 'Volunteer not found' });
    }

    volunteer.rolePreference = rolePreference;
    volunteer.status = 'Applied';
    await volunteer.save();

    res.json(volunteer);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};
