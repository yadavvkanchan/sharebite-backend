import mongoose from "mongoose";

const donationSchema = new mongoose.Schema({
  fullName: String,
  email: String,
  phone: String,
  foodType: String,
  quantity: String,
  pickupLocation: String,
  date: String,
  time: String,
  foodItems: String,
  image: String,
  claimed: {
    type: Boolean,
    default: false,
  },
  accessedBy: String,
  accessedLocation: String,
}, { timestamps: true });

const Donation = mongoose.model("Donation", donationSchema);
export default Donation;
