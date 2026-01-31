import mongoose from "mongoose";

const volunteerSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true, // Prevent duplicate signups
  },
  password: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
    required: true,
  },
  availability: {
    type: String,
    required: true,
  },
  rolePreference: {
    type: String,
    required: true,
  },
  address: {
    street: { type: String, default: "" },
    city: { type: String, default: "" },
    state: { type: String, default: "" },
    postalCode: { type: String, default: "" },
    country: { type: String, default: "" }
  },
  schedule: {
    type: String,
    default: ""
  },
  status: {
    type: String,
    enum: ['Available', 'Hired', 'Applied'],
    default: 'Available',
  },
  hiredBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Charity',
    default: null,
  },
}, {
  timestamps: true, // createdAt & updatedAt
});

const Volunteer = mongoose.model("Volunteer", volunteerSchema);
export default Volunteer;
