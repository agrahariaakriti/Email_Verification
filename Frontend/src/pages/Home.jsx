import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Lock, ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [tab, setTab] = useState("login");
  const navigate = useNavigate();

  const handleContinue = (type) => {
    setTab(type);
    if (type === "login") {
      navigate("/signin");
    } else {
      navigate("/signup");
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 flex items-center justify-center p-6 text-white">
      <div className="w-full max-w-6xl grid md:grid-cols-2 gap-10">
        {/* LEFT HERO SECTION */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-center"
        >
          <div className="flex items-center gap-3 mb-4">
            <ShieldCheck className="text-emerald-400 w-8 h-8" />
            <h1 className="text-3xl font-bold">VerifyX</h1>
          </div>

          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
            Secure Email Verification
            <span className="text-emerald-400"> System</span>
          </h2>

          <p className="mt-4 text-slate-300 text-lg">
            Modern authentication system using JWT cookies, bcrypt hashing, and
            email OTP verification with production-ready patterns.
          </p>

          <div className="mt-6 space-y-3 text-slate-300">
            <div className="flex items-center gap-2">
              <Mail className="w-5 h-5 text-emerald-400" />
              Email OTP Verification
            </div>
            <div className="flex items-center gap-2">
              <Lock className="w-5 h-5 text-emerald-400" />
              Secure Password Hashing
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              HTTP-only JWT Cookies
            </div>
          </div>
        </motion.div>

        {/* RIGHT CTA CARD */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-slate-900/60 backdrop-blur-xl border border-slate-700 rounded-2xl p-8 shadow-2xl flex flex-col justify-center"
        >
          <h3 className="text-2xl font-bold mb-3">Get Started</h3>
          <p className="text-slate-400 mb-8">
            Choose how you want to continue with your secure authentication
            flow.
          </p>

          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => handleContinue("login")}
              className={`p-5 rounded-2xl border transition-all duration-300 text-left hover:scale-[1.02] ${
                tab === "login"
                  ? "bg-emerald-500 text-black border-emerald-400 shadow-lg shadow-emerald-500/20"
                  : "bg-slate-800/80 text-slate-200 border-slate-700 hover:border-emerald-400"
              }`}
            >
              <div className="text-lg font-bold mb-1">Sign In</div>
              <p
                className={`text-sm ${
                  tab === "login" ? "text-slate-900" : "text-slate-400"
                }`}
              >
                Access your existing account
              </p>
            </button>

            <button
              onClick={() => handleContinue("signup")}
              className={`p-5 rounded-2xl border transition-all duration-300 text-left hover:scale-[1.02] ${
                tab === "signup"
                  ? "bg-emerald-500 text-black border-emerald-400 shadow-lg shadow-emerald-500/20"
                  : "bg-slate-800/80 text-slate-200 border-slate-700 hover:border-emerald-400"
              }`}
            >
              <div className="text-lg font-bold mb-1">Sign Up</div>
              <p
                className={`text-sm ${
                  tab === "signup" ? "text-slate-900" : "text-slate-400"
                }`}
              >
                Create a new secure account
              </p>
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
