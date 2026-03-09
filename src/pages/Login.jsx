import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGoogle, FaGithub, FaMoon, FaSun } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function AdvancedLoginUltra() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  // --- Theme Toggle
  const toggleTheme = () => {
    const body = document.querySelector("body");
    setDarkMode(!darkMode);
    body.classList.toggle("dark");
  };

  // --- Reusable Variants for Animations
  const fadeInUp = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  // --- Simple Password Strength Rating
  const strengthLabel = () => {
    const len = form.password.length;
    if (len > 8) return { label: "Strong", color: "text-green-500" };
    if (len > 4) return { label: "Medium", color: "text-yellow-500" };
    return { label: "Weak", color: "text-red-500" };
  };

  // --- Simulated Login Handler
  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    setTimeout(() => {
      if (form.email === "admin@example.com" && form.password === "123456") {
        localStorage.setItem("isLoggedIn", "true");
        if (remember) localStorage.setItem("userEmail", form.email);
        setMessage("✅ Login Successful! Redirecting...");
        setTimeout(() => navigate("/dashboard"), 1500);
      } else {
        setMessage("❌ Invalid credentials! Try again.");
      }
      setLoading(false);
    }, 1600);
  };

  // --- Core UI
  return (
    <div
      className={`min-h-screen flex items-center justify-center px-4 transition-all duration-700 ${
        darkMode
          ? "bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white"
          : "bg-gradient-to-br from-gray-100 via-white to-gray-50 text-gray-800"
      }`}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className={`w-full max-w-md p-10 rounded-3xl shadow-2xl backdrop-blur-lg ${
          darkMode ? "bg-gray-800/80" : "bg-white/80"
        }`}
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-3xl font-bold tracking-tight">Welcome Back 👋</h1>
          <button
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="text-2xl p-2 rounded-full transition hover:scale-110"
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>
        </div>

        {/* Social Login */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="flex gap-4 mb-8"
        >
          <button
            type="button"
            className="flex-1 py-2 bg-red-500 hover:bg-red-600 rounded-lg flex items-center justify-center gap-2 text-white font-semibold shadow-md transition"
          >
            <FaGoogle /> Google
          </button>
          <button
            type="button"
            className="flex-1 py-2 bg-gray-700 hover:bg-gray-800 rounded-lg flex items-center justify-center gap-2 text-white font-semibold shadow-md transition"
          >
            <FaGithub /> GitHub
          </button>
        </motion.div>

        <div className="relative flex items-center justify-center mb-8">
          <div className="flex-grow h-px bg-gray-400/50"></div>
          <span className="px-4 text-xs opacity-70 uppercase tracking-widest">or</span>
          <div className="flex-grow h-px bg-gray-400/50"></div>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-7">
          {/* Email */}
          <motion.div variants={fadeInUp} initial="hidden" animate="visible">
            <label className="block mb-2 text-sm font-medium">Email Address</label>
            <input
              type="email"
              required
              placeholder="user@example.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className={`w-full p-3 rounded-lg border text-sm focus:outline-none focus:ring-2 transition-all ${
                darkMode
                  ? "bg-gray-700 border-gray-600 focus:ring-indigo-400"
                  : "bg-gray-50 border-gray-300 focus:ring-indigo-500"
              }`}
            />
          </motion.div>

          {/* Password */}
          <motion.div variants={fadeInUp} initial="hidden" animate="visible">
            <label className="block mb-2 text-sm font-medium">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                placeholder="••••••••"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className={`w-full p-3 rounded-lg border text-sm pr-10 focus:outline-none focus:ring-2 transition-all ${
                  darkMode
                    ? "bg-gray-700 border-gray-600 focus:ring-pink-400"
                    : "bg-gray-50 border-gray-300 focus:ring-pink-500"
                }`}
              />
              <button
                type="button"
                className="absolute right-3 top-2.5 text-sm opacity-70 hover:opacity-100"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>

            <p className={`text-xs mt-2 font-semibold ${strengthLabel().color}`}>
              Strength: {strengthLabel().label}
            </p>
          </motion.div>

          {/* Options */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="flex items-center justify-between text-sm"
          >
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              Remember Me
            </label>
            <button type="button" className="text-indigo-500 hover:underline">
              Forgot Password?
            </button>
          </motion.div>

          {/* Submit */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            disabled={loading}
            className="w-full py-3 mt-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
          >
            {loading ? "Authenticating..." : "Sign In"}
          </motion.button>

          {/* Message */}
          <AnimatePresence>
            {message && (
              <motion.p
                key={message}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className={`text-center mt-4 text-sm font-medium ${
                  message.includes("Invalid") ? "text-red-500" : "text-green-500"
                }`}
              >
                {message}
              </motion.p>
            )}
          </AnimatePresence>
        </form>

        {/* Footer */}
        <p className="text-sm text-center mt-10">
          Don’t have an account?{" "}
          <button className="text-pink-500 hover:underline transition">
            Create Account
          </button>
        </p>
      </motion.div>
    </div>
  );
}
