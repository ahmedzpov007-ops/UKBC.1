require("dotenv").config();

const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: false }));
app.use(express.static(__dirname));

const phonePattern = /^\d{10}$/;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function cleanPhone(phone) {
  return String(phone || "").replace(/\D/g, "");
}

async function sendSms(name, phone, email, message) {
  const ownerPhone = cleanPhone(process.env.OWNER_PHONE);
  if (!process.env.FAST2SMS_API_KEY || !ownerPhone) {
    throw new Error("Fast2SMS configuration is missing");
  }

  const smsText = `New Hire Me request! Name: ${name}, Phone: ${phone}, Email: ${email}, Msg: ${message || "No message"}`;
  const body = new URLSearchParams({
    authorization: process.env.FAST2SMS_API_KEY,
    route: "q",
    message: smsText,
    language: "english",
    flash: "0",
    numbers: ownerPhone
  });

  const response = await fetch("https://www.fast2sms.com/dev/bulkV2", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body
  });

  const result = await response.json().catch(() => ({}));
  if (!response.ok || result.return === false) {
    throw new Error(result.message || "Fast2SMS could not send the SMS");
  }
}

async function sendEmail(name, phone, email, message) {
  if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
    throw new Error("Gmail configuration is missing");
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD
    }
  });

  const to = process.env.GMAIL_TO || process.env.GMAIL_USER;
  await transporter.sendMail({
    from: `"${name}" <${process.env.GMAIL_USER}>`,
    to,
    replyTo: email,
    subject: `New Hire Me request from ${name}`,
    text: `New Hire Me request!\n\nName: ${name}\nPhone: ${phone}\nEmail: ${email}\nMessage: ${message || "No message"}`
  });
}

app.post("/api/hire", async (req, res) => {
  const name = String(req.body.name || "").trim();
  const phone = String(req.body.phone || "").trim();
  const email = String(req.body.email || "").trim();
  const message = String(req.body.message || "").trim();

  if (!name) {
    return res.status(400).json({ success: false, error: "Name is required." });
  }

  if (!phonePattern.test(cleanPhone(phone))) {
    return res.status(400).json({ success: false, error: "Phone number must contain exactly 10 digits." });
  }

  if (!emailPattern.test(email)) {
    return res.status(400).json({ success: false, error: "Please enter a valid email address." });
  }

  const results = await Promise.allSettled([
    sendSms(name, phone, email, message),
    sendEmail(name, phone, email, message)
  ]);

  const smsFailed = results[0].status === "rejected";
  const emailFailed = results[1].status === "rejected";

  if (smsFailed && emailFailed) {
    console.error("SMS failed:", results[0].reason);
    console.error("Email failed:", results[1].reason);
    return res.status(502).json({
      success: false,
      error: "Your request could not be sent. Please try again or call us."
    });
  }

  if (smsFailed) console.error("SMS failed:", results[0].reason);
  if (emailFailed) console.error("Email failed:", results[1].reason);

  return res.json({
    success: true,
    message: "Thanks! I'll contact you soon",
    smsSent: !smsFailed,
    emailSent: !emailFailed
  });
});

app.listen(PORT, () => {
  console.log(`UK Boom website running at http://localhost:${PORT}`);
});
