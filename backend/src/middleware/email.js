import { log } from "console";
import { transporter } from "./email.config.js";
export const sendVerificationCode = async (user) => {
  try {
    console.log("ENTER INTO THE MAIL BLOCK ..... ");
    log("Preparing to send verification email to:", user);
    log("User email:", process.env.SMTP_USER);

    const info = await transporter.sendMail({
      from: `${process.env.SMTP_USER}`, // sender address
      to: `${user.email}`,
      subject: "Email Verification", // subject line
      text: "Test email testing here !!!", // plain text body
      html: `
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #e5e5e5; border-radius: 10px;">
  
  <h2 style="color: #333; text-align: center;">
    Verify Your Email
  </h2>

  <p style="font-size: 16px; color: #555;">
    Hi ${user.name || "User"},
  </p>

  <p style="font-size: 16px; color: #555;">
    Thank you for signing up. Please use the following verification code to activate your account:
  </p>

  <div style="text-align: center; margin: 30px 0;">
    <span style="
      display: inline-block;
      font-size: 32px;
      letter-spacing: 6px;
      font-weight: bold;
      color: #222;
      background: #f4f4f4;
      padding: 15px 25px;
      border-radius: 8px;
    ">
      ${user.verificationCode}
    </span>
  </div>

  <p style="font-size: 14px; color: #777;">
    This code will expire in <b>10 minutes</b>.
  </p>

  <p style="font-size: 14px; color: #777;">
    If you did not create this account, you can safely ignore this email.
  </p>

  <hr style="margin: 20px 0; border: none; border-top: 1px solid #ddd;" />

  <p style="font-size: 12px; color: #999; text-align: center;">
    © 2026 Your App Name. All rights reserved.
  </p>
</div>
`, // HTML body
    });

    console.log("Message sent: %s", info.response);
    return true;
  } catch (error) {
    console.error("Error while sending mail:", error);
    return false;
  }
};

export const welcomeEmail = async (user) => {
  try {
    const info = await transporter.sendMail({
      from: `${process.env.SMTP_USER}`, // sender address
      to: `${user.email}`,
      subject: "Welcome to Our App", // subject line
      text: "Test email testing here !!!", // plain text body
      html: `
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 24px; border: 1px solid #e5e5e5; border-radius: 12px; background-color: #ffffff;">
  
  <h2 style="color: #222; text-align: center; margin-bottom: 20px;">
    🎉 Welcome to Our App
  </h2>

  <p style="font-size: 16px; color: #555; line-height: 1.6;">
    Hi <b>${user.name || "User"}</b>,
  </p>

  <p style="font-size: 16px; color: #555; line-height: 1.6;">
    We’re excited to let you know that your account has been successfully created and your email has been verified.
  </p>

  <p style="font-size: 16px; color: #555; line-height: 1.6;">
    You’re all set to start exploring the platform, access your dashboard, and enjoy all the features we’ve built for you.
  </p>

  <div style="text-align: center; margin: 35px 0;">
    <a href="${process.env.signin_url}" style="
      display: inline-block;
      background-color: #222;
      color: #fff;
      text-decoration: none;
      padding: 14px 28px;
      border-radius: 8px;
      font-size: 16px;
      font-weight: bold;
    ">
      Login to Your Account
    </a>
  </div>

  <p style="font-size: 14px; color: #777; line-height: 1.6;">
    If you have any questions, feel free to reply to this email.  
    Our team is always here to help.
  </p>

  <hr style="margin: 24px 0; border: none; border-top: 1px solid #ddd;" />

  <p style="font-size: 12px; color: #999; text-align: center;">
    © 2026 Your App Name. All rights reserved.
  </p>
</div>
`, // HTML body
    });

    console.log("Message sent: %s", info);
  } catch (error) {
    console.error("Error while sending mail:", error);
  }
};
