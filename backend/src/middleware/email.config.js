import dotenv from "dotenv";
dotenv.config();

import nodemailer from "nodemailer";
// Create a transporter using SMTP
export const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: `agrahariaakriti1@gmail.com`,
    pass: `shuc dxrr keug xcio`,
  },
});
