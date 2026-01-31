// utils/sendEmail.js
import { Resend } from 'resend';
import dotenv from 'dotenv';
dotenv.config();

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function sendEmail({ to, subject, text }) {
  try {
    const response = await resend.emails.send({
      from: 'ShareBite <onboarding@resend.dev>',
      to,
      subject,
      text,
    });

    console.log('✅ Email sent to:', to, '\nResponse:', response);
    return response;
  } catch (error) {
    console.error('❌ Failed to send email:', error);
    throw error; // 🔥 Re-throw so we can catch in claimDonation
  }
}
