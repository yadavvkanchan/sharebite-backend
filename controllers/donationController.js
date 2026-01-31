import Donation from "../models/Donation.js";
import sendEmail from "../utils/sendEmail.js";
import Charity from "../models/Charity.js";

// Create donation (POST)
export const createDonation = async (req, res) => {
  try {
    const newDonation = new Donation(req.body);
    await newDonation.save();
    // After newDonation.save()
    const donorDonationCount = await Donation.countDocuments({ email: newDonation.email });

    res.status(201).json({
      message: "Donation saved and emails sent.",
      donorDonationCount, // 👈 Add this to the response
    });


    // 🔔 Fetch all registered charities
    const charities = await Charity.find();

    // 🔁 Loop through charities and send email
    for (const charity of charities) {
      await sendEmail({
        to: charity.email, // Assuming each charity has an 'email' field
        subject: "New Food Donation Available!",
        text: `
          Hello ${charity.name || "Charity"},
          
          A new food donation has just been listed on ShareBite!

          🧑 Food Donor: ${newDonation.fullName}
          📦 Food Type: ${newDonation.foodType}
          🍱 Food Item: ${newDonation.foodItems}
          🍽️ Quantity: ${newDonation.quantity}
          📍 Pickup Location: ${newDonation.pickupLocation}
          📅 Date: ${newDonation.date}
          ⏰ Time: ${newDonation.time}

          Please log in to claim the donation if you're interested.

          ShareBite Team
        `
      });
    }

  } catch (err) {
    console.error("Error creating donation:", err);
    res.status(500).json({ error: "Failed to save donation or send emails." });
  }
};


// Get all donations (GET)
export const getAllDonations = async (req, res) => {
  try {
    const donations = await Donation.find().sort({ createdAt: -1 });
    res.json(donations);
  } catch (err) {
    console.error("Error fetching donations:", err);
    res.status(500).json({ error: "Failed to fetch donations." });
  }
};

export const claimDonation = async (req, res) => {
  const { donationId } = req.params;
  const { accessedBy, accessedLocation } = req.body;

  try {
    const donation = await Donation.findByIdAndUpdate(
      donationId,
      {
        claimed: true,
        accessedBy,
        accessedLocation,
      },
      { new: true }
    );

    if (!donation) {
      return res.status(404).json({ error: "Donation not found." });
    }

    // ✅ Fetch all registered charities
    const charities = await Charity.find();

    // ✅ Send emails
    for (const charity of charities) {
      const subject = "🚨 Food Donation Accessed";
      const text = `Hello ${charity.orgName},

      A food donation has just been accessed.

      🍲 Food Type: ${donation.foodType}
      📍 Location: ${donation.accessedLocation}
      👤 Claimed By: ${donation.accessedBy}

      Please check the system for more details.

      — Team ShareBite`;

      await sendEmail({ to: charity.email, subject, text });
    }

    res.status(200).json({
      message: "Donation claimed and notification emails sent to charities.",
      donation,
    });
  } catch (error) {
    console.error("Claim donation error:", error);
    res.status(500).json({ error: "Something went wrong." });
  }
};

export const getDonationCountByEmail = async (req, res) => {
  const { email } = req.params;

  try {
    const count = await Donation.countDocuments({ email });
    res.json({ count });
  } catch (err) {
    console.error("Error fetching donation count", err);
    res.status(500).json({ message: "Server error" });
  }
};
