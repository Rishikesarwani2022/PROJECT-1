// utils/sendEmail.js
import nodemailer from "nodemailer";
import { config } from "dotenv";

config({ path: "./config.env" });

export const sendEmail = async ({ email, subject, message, userEmail, userName }) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.SMTP_MAIL,
        pass: process.env.SMTP_PASSWORD, // App Password here
      },
    });

    const mailOptions = {
      from: `"gym web application" <${process.env.SMTP_MAIL}>`,
      to: email, // your own email to receive contact messages
      subject,
      html: `
        <h2>💪 New Contact Request from GYM App</h2>
        <p><strong>Name:</strong> ${userName}</p>
        <p><strong>Email:</strong> ${userEmail}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
      replyTo: userEmail,
    };

    await transporter.sendMail(mailOptions);
    console.log("✅ Email sent successfully");
  } catch (error) {
    console.error("❌ Email not sent:", error);
    throw error;
  }
};