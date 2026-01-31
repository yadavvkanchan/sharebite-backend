import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import donationRoutes from "./routes/donationRoutes.js";
import charityRoutes from "./routes/charityRoutes.js"; // ← NEW charity route
import claimRoutes from "./routes/claim.js";
import donorRoutes from './routes/donorRoutes.js';
import checkNeedyRoute from "./routes/checkNeedyRoute.js";
import loginRoute from "./routes/loginRoute.js";
import needyRoutes from "./routes/needyRoutes.js";
import emailRoutes from './routes/emailRoutes.js';
import volunteerRoutes from "./routes/volunteerRoutes.js";
import mlRoutes from "./routes/mlRoutes.js";


dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/donations", donationRoutes);
app.use("/api/charity", charityRoutes); // ← New route to handle charity registration
app.use("/api/donations", claimRoutes);
app.use('/api/donors', donorRoutes);
app.use("/api/needy", checkNeedyRoute);
app.use("/api/login", loginRoute);
app.use("/api/needy", needyRoutes);       // handles /api/needy/register
app.use('/api', emailRoutes); // 👈 Mount under /api
app.use("/api/volunteers", volunteerRoutes);
app.use("/api/ml", mlRoutes);




// DB Connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log("✅ MongoDB connected.");
}).catch((err) => {
  console.error("❌ DB connection error:", err);
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
