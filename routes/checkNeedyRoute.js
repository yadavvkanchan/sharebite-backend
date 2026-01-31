  import express from "express";
  import Needy from "../models/Needy.js";

  const router = express.Router();

  router.post("/check", async (req, res) => {
    console.log("🔍 check route hit");
    try {
      const { email } = req.body;
      console.log("🔍 Email received:", email); // 🟢 Add this line


      if (!email) {
        return res.status(400).json({ error: "Email is required" });
      }

      const needy = await Needy.findOne({ email });

      if (needy) {
        return res.json({ exists: true });
      } else {
        return res.json({ exists: false });
      }
    } catch (err) {
      console.error("Error checking needy:", err);
      res.status(500).json({ error: "Server error" });
    }
  });

  export default router;
