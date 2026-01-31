import nodemailer from 'nodemailer';

const confirmationCodes = {}; // ✅ Use DB or Redis in production

// ✅ Send confirmation code
export const sendConfirmationCode = async (req, res) => {
  const { email } = req.body;

  const code = Math.floor(100000 + Math.random() * 900000); // 🔢 6-digit code
  confirmationCodes[email] = code;

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,  // 👈 from .env
      pass: process.env.EMAIL_PASS,  // 👈 App password, not your Gmail login
    },
  });

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: 'Your ShareBite Confirmation Code',
    text: `Your confirmation code is: ${code}`,
  };

  try {
    await transporter.sendMail(mailOptions);
    res.json({ success: true });
  } catch (error) {
    console.error('Email send error:', error);
    res.status(500).json({ message: 'Failed to send confirmation email' });
  }
};

// ✅ Verify confirmation code
export const verifyConfirmationCode = (req, res) => {
  const { email, code } = req.body;

  console.log("🧾 Stored codes:", confirmationCodes);
  console.log("📧 Email from frontend:", email);
  console.log("🔑 Code from frontend:", code);
  console.log("📦 Stored code for this email:", confirmationCodes[email]);

  if (confirmationCodes[email] && confirmationCodes[email] == code) {
    delete confirmationCodes[email]; // ✅ remove after success
    return res.json({ success: true });
  } else {
    return res.status(400).json({ success: false, message: 'Invalid confirmation code' });
  }
};
