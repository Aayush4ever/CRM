const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT || 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

async function sendEmail({ to, subject, text, html }) {
  if (!process.env.EMAIL_HOST) {
    console.log('Email not configured. Skipping sendEmail', { to, subject });
    return;
  }
  const info = await transporter.sendMail({ from: process.env.EMAIL_USER, to, subject, text, html });
  return info;
}

module.exports = { sendEmail };