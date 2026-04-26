import { Router } from "express";
import {
  signup,
  verifyEmail,
  signin,
  logout,
  resendOTP,
} from "../controllers/user.controller.js";
export const userroute = Router();

userroute.post("/signup", signup);
userroute.post("/verify-email", verifyEmail);

userroute.post(
  "/signin",
  (req, res, next) => {
    console.log("Signin route hit with body:", req.body);
    next();
  },
  signin,
);
userroute.post("/logout", logout);
userroute.post("/resend-otp", resendOTP);
