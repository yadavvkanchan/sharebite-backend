import Donation from "../models/Donation.js";
import Charity from "../models/Charity.js";
import resend from "../utils/sendEmail.js"; // your resend instance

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

    // Notify all registered charities using Resend
    const charities = await Charity.find();

    for (const charity of charities) {
      await resend.emails.send({
        from: "sharebite@yourdomain.com", // ✅ your verified Resend sender
        to: charity.email,
        subject: "🚨 Food Donation Accessed",
        text: `Hi ${charity.orgName},

A food donation has just been accessed:

🍱 Food Type: ${donation.foodType}
📍 Accessed Location: ${donation.accessedLocation}
👤 Accessed By: ${donation.accessedBy}

Please take action if necessary.

- ShareBite Team`,
      });
    }

    res.json({ message: "Donation claimed and charities notified.", donation });
  } catch (err) {
    console.error("❌ Error:", err);
    res.status(500).json({ error: "Failed to claim donation." });
  }
};
