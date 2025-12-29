const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

const otpStore = {};

let transporter;

async function setupTransporter() {
  // Create a test account for Ethereal
  const testAccount = await nodemailer.createTestAccount();

  transporter = nodemailer.createTransport({
    host: 'smtp.ethereal.email',
    port: 587,
    secure: false, // true for 465, false for other ports
    auth: {
      user: testAccount.user, // generated ethereal user
      pass: testAccount.pass, // generated ethereal password
    },
  });

  console.log('Ethereal test account:', testAccount);
}

setupTransporter();

app.post("/send-otp", async (req, res) => {
  const { email } = req.body;
  const otp = Math.floor(100000 + Math.random() * 900000);
  otpStore[email] = otp;

  try {
    const info = await transporter.sendMail({
      from: `"Test" <${transporter.options.auth.user}>`, // sender address
      to: email, // list of receivers
      subject: "Your OTP", // Subject line
      text: `Your OTP is ${otp}`, // plain text body
    });

    console.log(`OTP sent to ${email}: ${otp}`);
    console.log("Message sent: %s", info.messageId);
    console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
  } catch (error) {
    console.error("Error sending email:", error);
    // For testing, still proceed
  }

  res.json({ success: true });
});

app.post("/verify-otp", (req, res) => {
  const { email, otp } = req.body;
  if (otpStore[email] == otp) {
    delete otpStore[email];
    return res.json({ success: true });
  }
  res.status(400).json({ success: false });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});
