import mongoose from "mongoose";

const charitySchema = new mongoose.Schema(
  {
    orgName: { type: String, required: true },
    email: { type: String, required: true },
    password: { type: String, required: true, },
    contactPerson: { type: String, required: true },
    phone: { type: String, required: true },
    address: {
      flat: { type: String, required: true },
      street: { type: String, required: true },
      area: { type: String, required: true },
      city: { type: String, required: true },
      state: { type: String },
      pincode: { type: String, required: true },
    },

  },
  { timestamps: true }
);

// Prevent model overwrite error in dev
export default mongoose.models.Charity || mongoose.model("Charity", charitySchema);
