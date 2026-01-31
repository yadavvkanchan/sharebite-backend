import Needy from "../models/Needy.js";
import Donation from "../models/Donation.js";

// Optional: Map pickupLocation to state if Donation.state not stored
const cityToStateMap = {
  "Mumbai": "Maharashtra",
  "Pune": "Maharashtra",
  "Delhi": "Delhi",
  // add more as per your data
};

export const getDonationData = async (req, res) => {
  try {
    const needy = await Needy.find({});
    const donations = await Donation.find({});

    // Aggregate needy counts
    const needyMap = {};
    needy.forEach(n => {
      const city = n.address.city;
      const state = n.address.state;
      const key = `${state}-${city}`;
      if (!needyMap[key]) needyMap[key] = { state, city, needy_count: 0 };
      needyMap[key].needy_count += 1;
    });

    // Aggregate donation counts
    const donationMap = {};
    donations.forEach(d => {
      const city = d.pickupLocation?.trim() || "Unknown City";
      const state = cityToStateMap[city] || "Unknown State"; // map city → state
      const key = `${state}-${city}`;
      if (!donationMap[key]) donationMap[key] = { state, city, donations: 0 };
      donationMap[key].donations += 1;
    });

    // Merge maps
    const finalData = Object.keys(needyMap).map(key => ({
      state: needyMap[key].state,
      city: needyMap[key].city,
      needy_count: needyMap[key].needy_count,
      donations: donationMap[key]?.donations || 0
    }));

    res.json({ success: true, data: finalData });

  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error fetching ML data" });
  }
};
