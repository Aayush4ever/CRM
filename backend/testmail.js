const nodemailer = require('nodemailer');
require('dotenv').config();

(async () => {
  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const info = await transporter.sendMail({
    from: `"CRM System" <${process.env.EMAIL_USER}>`,
    to: "aayush.oct21@gmail.com",
    subject: "Test Email",
    text: "If you receive this, your SMTP works! 🚀"
  });

  console.log("✅ Email sent:", info.messageId);
})();