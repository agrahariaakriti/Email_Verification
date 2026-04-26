import { motion } from "framer-motion";
import { MailCheck, ShieldCheck } from "lucide-react";
import { useRef, useState, useEffect } from "react";
import api from "../Api/api.js";
import { useNavigate } from "react-router-dom";

export default function OtpVerificationPage() {
  const inputRefs = useRef([]);
  const navigate = useNavigate();

  const [otp, setOtp] = useState(Array(6).fill(""));
  const [timeLeft, setTimeLeft] = useState(60);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);

  // ⏱️ TIMER
  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (seconds) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min}:${sec < 10 ? "0" : ""}${sec}`;
  };

  // 🔁 RESEND OTP
  const handleResendOTP = async () => {
    const email = localStorage.getItem("verifyEmail");

    if (!email) {
      navigate("/signup");
      return;
    }

    try {
      setResendLoading(true);
      setError("");

      await api.post("resend-otp", { email });

      // reset everything
      setTimeLeft(60);
      setOtp(Array(6).fill(""));
      inputRefs.current[0]?.focus();
    } catch (err) {
      const message =
        err?.response?.data?.message ||
        err?.response?.data ||
        "Failed to resend OTP";

      setError(message);
    } finally {
      setResendLoading(false);
    }
  };

  // ✍️ INPUT
  const handleChange = (e, index) => {
    const value = e.target.value.replace(/\D/, "");
    if (!value) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (index < 5) inputRefs.current[index + 1]?.focus();
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    const pasteData = e.clipboardData.getData("text").slice(0, 6);
    if (!/^\d+$/.test(pasteData)) return;

    const newOtp = pasteData.split("");
    setOtp(newOtp);
  };

  // ✅ SUBMIT OTP
  const handleSubmit = async (e) => {
    e.preventDefault();

    const finalOtp = otp.join("");

    if (finalOtp.length !== 6) {
      setError("Please enter complete OTP");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const res = await api.post("verify-email", { code: finalOtp });

      console.log("OTP verified:", res.data);

      localStorage.removeItem("verifyEmail");

      navigate("/signin");
    } catch (err) {
      const message =
        err?.response?.data?.message ||
        err?.response?.data ||
        "Invalid or expired OTP";

      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 flex items-center justify-center p-6 text-white">
      <div className="w-full max-w-5xl grid md:grid-cols-2 gap-10">
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col justify-center"
        >
          <div className="flex items-center gap-3 mb-4">
            <ShieldCheck className="text-emerald-400 w-8 h-8" />
            <h1 className="text-3xl font-bold">VerifyX</h1>
          </div>

          <h2 className="text-4xl font-extrabold">
            Enter Your <span className="text-emerald-400">6-Digit OTP</span>
          </h2>

          <p className="mt-4 text-slate-300">
            Check your email for the verification code.
          </p>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-slate-900/60 border border-slate-700 rounded-2xl p-8"
        >
          <div className="flex items-center gap-2 mb-4">
            <MailCheck className="text-emerald-400" />
            <h3 className="text-2xl font-bold">OTP Verification</h3>
          </div>

          {/* ❌ ERROR */}
          {error && (
            <div className="bg-red-500/20 border border-red-500 text-red-300 p-3 rounded-lg text-sm mb-4">
              {error}
            </div>
          )}

          {/* ⏱️ TIMER */}
          <p className="text-center text-sm mb-6">
            OTP expires in{" "}
            <span className="text-emerald-400 font-semibold">
              {formatTime(timeLeft)}
            </span>
          </p>

          {/* FORM */}
          <form onSubmit={handleSubmit}>
            <div
              className="flex justify-between gap-3 mb-6"
              onPaste={handlePaste}
            >
              {[...Array(6)].map((_, index) => (
                <input
                  key={index}
                  ref={(el) => (inputRefs.current[index] = el)}
                  type="text"
                  maxLength="1"
                  value={otp[index]}
                  onChange={(e) => handleChange(e, index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  className="w-12 h-14 text-center text-xl font-bold rounded-lg bg-slate-800 border border-slate-700"
                />
              ))}
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 rounded-lg font-bold ${
                loading
                  ? "bg-emerald-400 cursor-not-allowed"
                  : "bg-emerald-500 hover:bg-emerald-600 text-black"
              }`}
            >
              {loading ? "Verifying..." : "Verify & Login"}
            </button>
          </form>

          {/* RESEND */}
          <p className="text-center text-sm mt-4">
            Didn’t receive the code?{" "}
            <button
              type="button"
              onClick={handleResendOTP}
              disabled={timeLeft > 0 || resendLoading}
              className={`text-emerald-400 ${
                timeLeft > 0 || resendLoading
                  ? "opacity-50 cursor-not-allowed"
                  : "cursor-pointer"
              }`}
            >
              {resendLoading ? "Sending..." : "Resend OTP"}
            </button>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
