import { motion } from "framer-motion";
import { Mail, Lock, User, ShieldCheck } from "lucide-react";
import { useState } from "react";
import api from "../Api/api.js";
import { useNavigate } from "react-router-dom";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      await api.post("signup", {
        email,
        password,
        name,
      });

      localStorage.setItem("verifyEmail", email);
      navigate("/otp");
    } catch (err) {
      const message = err?.response?.data?.message || "Something went wrong";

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

          <h2 className="text-4xl font-extrabold leading-tight">
            Create Your <span className="text-emerald-400">Secure Account</span>
          </h2>

          <p className="mt-4 text-slate-300">
            Sign up to start your secure email verification journey.
          </p>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-slate-900/60 backdrop-blur-xl border border-slate-700 rounded-2xl p-8 shadow-2xl"
        >
          <h3 className="text-2xl font-bold mb-6">Sign Up</h3>

          <form onSubmit={submit} className="space-y-4">
            {/* NAME */}
            <div className="relative">
              <User className="absolute left-3 top-3 text-slate-400" />
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full pl-10 p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none focus:border-emerald-400"
                required
              />
            </div>

            {/* EMAIL */}
            <div className="relative">
              <Mail className="absolute left-3 top-3 text-slate-400" />
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none focus:border-emerald-400"
                required
              />
            </div>

            {/* PASSWORD */}
            <div className="relative">
              <Lock className="absolute left-3 top-3 text-slate-400" />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none focus:border-emerald-400"
                required
              />
            </div>

            {/* ERROR MESSAGE */}
            {error && (
              <div className="text-red-400 text-sm bg-red-900/20 border border-red-500 p-2 rounded-lg">
                {error}
              </div>
            )}

            {/* BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-black font-bold py-3 rounded-lg transition disabled:opacity-50"
            >
              {loading ? "Creating..." : "Create Account"}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
