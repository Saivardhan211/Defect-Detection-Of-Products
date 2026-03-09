import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Sidebar from "../components/Sidebar";
import { applyTheme, getStoredTheme } from "../utils/theme";

export default function Settings() {
  const [theme, setTheme] = useState("Dark");
  const [emailNotif, setEmailNotif] = useState(true);

  useEffect(() => {
    const stored = getStoredTheme();
    setTheme(stored);
  }, []);

  const handleThemeChange = (value) => {
    setTheme(value);
    applyTheme(value);
  };

  return (
    <div className="flex min-h-screen bg-gray-50 text-gray-900 dark:bg-gradient-to-br dark:from-indigo-900 dark:via-purple-900 dark:to-pink-900 dark:text-white">
      <Sidebar />

      <div className="flex-1 flex flex-col items-center justify-center p-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, type: "spring", stiffness: 80 }}
          className="glass-card w-full max-w-md p-8 rounded-3xl backdrop-blur-xl bg-white/10 border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col items-center"
        >
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-3xl md:text-4xl font-bold mb-8 text-center bg-gradient-to-r from-pink-400 via-indigo-400 to-white text-transparent bg-clip-text drop-shadow-lg"
          >
            ⚙️ Application Settings
          </motion.h2>

          <div className="space-y-6 w-full text-left">
            {/* Theme Selector */}
            <div>
              <label className="text-lg font-semibold mb-2 block">Theme</label>
              <select
                value={theme}
                onChange={(e) => handleThemeChange(e.target.value)}
                className="w-full p-3 rounded-xl bg-white/20 text-white placeholder-white/50 focus:ring-2 focus:ring-indigo-400 outline-none transition shadow-[0_0_10px_rgba(255,255,255,0.2)]"
              >
                <option>Dark</option>
                <option>Light</option>
                <option>Auto</option>
              </select>
            </div>

            {/* Email Notifications Toggle */}
            <div className="flex items-center justify-between">
              <span className="text-lg font-semibold">Email Notifications</span>
              <motion.label
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="relative inline-flex items-center cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={emailNotif}
                  onChange={() => setEmailNotif(!emailNotif)}
                  className="sr-only peer"
                />
                <div className="w-14 h-7 bg-white/20 peer-focus:ring-2 peer-focus:ring-indigo-400 rounded-full peer peer-checked:bg-pink-500/50 transition-all"></div>
                <span className="absolute left-1 top-1 w-5 h-5 bg-white rounded-full transition-all peer-checked:translate-x-7 shadow-md"></span>
              </motion.label>
            </div>
          </div>

          {/* Save Button */}
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(255,255,255,0.5)" }}
            whileTap={{ scale: 0.97 }}
            className="mt-8 w-full py-3 rounded-xl font-bold text-lg bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-lg transition-all"
          >
            Save Settings
          </motion.button>

          {/* Optional Theme Preview */}
          <div
            className={`mt-6 w-full h-24 rounded-lg flex items-center justify-center border border-white/20 bg-white/10 backdrop-blur-md shadow-inner transition-colors ${
              theme === "Light" ? "bg-white/20" : theme === "Dark" ? "bg-black/20" : "bg-white/10"
            }`}
          >
            <span className="text-white/70">Theme Preview: {theme}</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
