import { motion } from "framer-motion";
import { Mail, Lock, ShieldCheck } from "lucide-react";
import api from "../Api/api.js";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();

    // reset old error
    setError("");

    try {
      setLoading(true);

      const res = await api.post("signin", { email, password });

      console.log("Login success:", res.data);

      // 👉 if your backend requires email verification check
      // if (!res.data.user.isVerified) {
      //   localStorage.setItem("verifyEmail", email);
      //   return navigate("/otp");
      // }

      navigate("/dashboard");
    } catch (err) {
      console.error("Login error:", err);

      // 🔥 extract backend error properly
      const message =
        err?.response?.data?.message ||
        err?.response?.data ||
        "Something went wrong";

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
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-center"
        >
          <div className="flex items-center gap-3 mb-4">
            <ShieldCheck className="text-emerald-400 w-8 h-8" />
            <h1 className="text-3xl font-bold">VerifyX</h1>
          </div>

          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
            Welcome Back to
            <span className="text-emerald-400"> Secure Access</span>
          </h2>

          <p className="mt-4 text-slate-300 text-lg">
            Login to continue with your secure email verification workflow.
          </p>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-slate-900/60 backdrop-blur-xl border border-slate-700 rounded-2xl p-8 shadow-2xl"
        >
          <h3 className="text-2xl font-bold mb-6">Login</h3>

          {/* ❌ ERROR MESSAGE */}
          {error && (
            <div className="bg-red-500/20 border border-red-500 text-red-300 p-3 rounded-lg text-sm mb-4">
              {error}
            </div>
          )}

          <form onSubmit={submit} className="space-y-4">
            <div className="relative">
              <Mail className="absolute left-3 top-3 text-slate-400" />
              <input
                type="email"
                placeholder="Email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none focus:border-emerald-400"
              />
            </div>

            <div className="relative">
              <Lock className="absolute left-3 top-3 text-slate-400" />
              <input
                type="password"
                placeholder="Password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none focus:border-emerald-400"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full font-bold py-3 rounded-lg transition ${
                loading
                  ? "bg-emerald-400 cursor-not-allowed"
                  : "bg-emerald-500 hover:bg-emerald-600 text-black"
              }`}
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
