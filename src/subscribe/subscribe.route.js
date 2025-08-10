const express = require("express");
const nodemailer = require("nodemailer");
require("dotenv").config();

const router = express.Router();

router.post("/subscribe", async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ error: "Email is required" });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS, // App password if Gmail
      },
    });

    await transporter.sendMail({
      from: `"Bookstore Newsletter" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_RECEIVER, // your receiving email
      subject: "New Newsletter Subscription",
      text: `New subscriber: ${email}`,
      html: `<h3>New subscriber:</h3><p>${email}</p>`,
    });

    res.status(200).json({ message: "Subscription successful!" });
  } catch (error) {
    console.error("Email send error:", error);
    res.status(500).json({ error: "Failed to send subscription email" });
  }
});

module.exports = router;
