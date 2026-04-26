import { motion } from "framer-motion";
import { ShieldCheck, LogOut, Mail, Lock, CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../Api/api.js";

export default function Dashboard() {
  const navigate = useNavigate();

  const user = { name: "User", email: "user@example.com" };

  const handleLogout = async () => {
    try {
      await api.post("logout");
      navigate("/signin");
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  const checks = [
    "Email verified via OTP",
    "Password hashed (bcrypt)",
    "HTTP-only JWT cookie",
    "Session active",
  ];

  const timeline = [
    { label: "Account created", sub: "Signup complete" },
    { label: "OTP sent to email", sub: "6-digit code" },
    { label: "Email verified", sub: "OTP matched" },
    { label: "Dashboard accessed", sub: "Now", active: true },
  ];

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-white p-6">
      <div className="max-w-4xl mx-auto">
        {/* TOPBAR */}
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-emerald-500 rounded-xl flex items-center justify-center">
              <ShieldCheck size={18} className="text-white" />
            </div>
            <span className="text-lg font-bold">VerifyX</span>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-400 hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/40 transition-all text-sm"
          >
            <LogOut size={14} /> Logout
          </button>
        </div>

        {/* HERO CARD */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-900/60 border border-slate-700 rounded-2xl p-6 mb-4 flex items-center justify-between"
        >
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center text-2xl font-bold text-emerald-400">
              {user.name[0]}
            </div>
            <div>
              <h2 className="text-xl font-bold">Welcome back, {user.name}</h2>
              <p className="text-slate-400 text-sm">{user.email}</p>
              <span className="inline-flex items-center gap-1.5 mt-2 bg-emerald-500/10 text-emerald-400 text-xs font-semibold px-3 py-1 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                Verified & Active
              </span>
            </div>
          </div>
          <div className="text-right hidden sm:block">
            <div className="text-xs text-slate-500 font-mono">SESSION</div>
            <div className="text-sm font-semibold mt-1">Active</div>
            <div className="text-xs text-slate-500 mt-1">JWT · HTTP-only</div>
          </div>
        </motion.div>

        {/* STATS */}
        <div className="grid grid-cols-3 gap-4 mb-4">
          {[
            {
              label: "Status",
              value: "Verified",
              sub: "Email confirmed",
              green: true,
            },
            { label: "Auth method", value: "JWT", sub: "bcrypt · OTP" },
            { label: "Logins", value: "1", sub: "This session" },
          ].map((s) => (
            <div key={s.label} className="bg-slate-800/60 rounded-xl p-4">
              <div className="text-xs uppercase tracking-wider text-slate-500 mb-1">
                {s.label}
              </div>
              <div
                className={`text-base font-bold ${s.green ? "text-emerald-400" : ""}`}
              >
                {s.value}
              </div>
              <div className="text-xs text-slate-500 mt-1">{s.sub}</div>
            </div>
          ))}
        </div>

        {/* BOTTOM ROW */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Security checklist */}
          <div className="bg-slate-900/60 border border-slate-700 rounded-2xl p-5">
            <div className="text-xs uppercase tracking-wider text-slate-500 mb-4">
              Security checklist
            </div>
            {checks.map((c) => (
              <div
                key={c}
                className="flex items-center gap-3 py-2 border-b border-slate-800 last:border-0 text-sm"
              >
                <div className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 size={11} className="text-emerald-400" />
                </div>
                {c}
              </div>
            ))}
          </div>

          {/* Auth timeline */}
          <div className="bg-slate-900/60 border border-slate-700 rounded-2xl p-5">
            <div className="text-xs uppercase tracking-wider text-slate-500 mb-4">
              Auth journey
            </div>
            {timeline.map((t, i) => (
              <div key={i} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-2 h-2 rounded-full mt-1 flex-shrink-0 ${t.active ? "bg-emerald-400 ring-2 ring-emerald-400/30" : "bg-emerald-600"}`}
                  />
                  {i < timeline.length - 1 && (
                    <div className="w-px flex-1 bg-slate-700 my-1" />
                  )}
                </div>
                <div className="pb-3">
                  <div className={`text-sm ${t.active ? "font-semibold" : ""}`}>
                    {t.label}
                  </div>
                  <div className="text-xs text-slate-500 font-mono">
                    {t.sub}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
