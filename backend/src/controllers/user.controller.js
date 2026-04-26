import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";
import { sendVerificationCode, welcomeEmail } from "../middleware/email.js";
import { log } from "node:console";
// import

export const generateVerificationCode = () => {
  const verificationCodeTime = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes from now
  const verificationCode = Math.floor(10000 + Math.random() * 900000);

  return [verificationCode, verificationCodeTime];
};
export const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ message: "Name, email and password are required" });
    }

    const isUserExist = await User.findOne({ email });
    if (isUserExist) {
      return res
        .status(400)
        .json({ message: "User already exists", data: isUserExist });
    }
    const hashpassword = bcrypt.hashSync(password, 10);
    const [verificationCode, verificationCodeTime] = generateVerificationCode();
    const newUser = new User({
      name,
      email,
      password: hashpassword,
      verificationCode,
      verificationCodeTime,
    });

    await newUser.save();
    await sendVerificationCode(newUser);
    log("Signup successful for email: hhhhhhhhhhhhhhhhhhh..........", email);
    res
      .status(201)
      .json({ message: "User created successfully", data: newUser });
  } catch (error) {
    res.status(500).json({ message: "Error occurred while signing up" });
  }
};

export const verifyEmail = async (req, res) => {
  try {
    const { code } = req.body;
    const timeLimit = new Date(Date.now()); // 10 minutes from now

    const user = await User.findOne({ verificationCode: code });
    log("Verification attempt with code:", typeof code);
    log(
      "Verification attempt with code:",
      typeof code === "string" ? code : "Invalid",
    );
    if (!user) {
      return res
        .status(400)
        .json({ message: "Invalid verification code or expired" });
    }
    if (user.verificationCodeTime < timeLimit) {
      return res.status(400).json({
        message: "Verification code has expired. Please request a new one.",
      });
    }
    user.isVerified = true;
    user.verificationCode = undefined;
    user.verificationCodeTime = undefined;
    await user.save();

    await welcomeEmail(user);
    return res.json({ message: "Email verified successfully" });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Error occurred while verifying email" });
  }
};

export const signin = async (req, res) => {
  try {
    log("Signin request received with body:", req.body);
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }
    if (!user.isVerified) {
      return res.status(403).json({
        message: "Please verify your email first",
      });
    }
    const comaprePassword = bcrypt.compareSync(password, user.password);
    if (!comaprePassword) {
      return res.status(400).json({ message: "Invalid email or password" });
    }
    const options = {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "none",
      maxAge: 24 * 60 * 60 * 1000, // 1 day
      path: "/",
    };

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    return res
      .cookie("token", token, options)
      .json({ message: "Login successful" });
  } catch (error) {
    return res.status(500).json({ message: "Error occurred while logging in" });
  }
};

export const logout = async (req, res) => {
  try {
    const options = {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "none",
      maxAge: 24 * 60 * 60 * 1000,
      path: "/",
    };
    return res
      .status(200)
      .clearCookie("token", options)
      .json({ message: "Logout successful" });
  } catch (error) {
    log("Error during logout:", error);
    return res
      .status(500)
      .json({ message: "Error occurred while logging out" });
  }
};

export const resendOTP = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    const [verificationCode, verificationCodeTime] = generateVerificationCode();
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }
    user.verificationCode = verificationCode;
    user.verificationCodeTime = verificationCodeTime;
    await user.save();
    await sendVerificationCode(user);
  } catch (error) {
    log("Error during resend OTP:", error);
    return res
      .status(500)
      .json({ message: "Error occurred while resending OTP" });
  }
};
