import { useState } from "react";
import { motion } from "framer-motion";
import ImageUploader from "../components/ImageUploader";
import ResultCard from "../components/ResultCard";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [result, setResult] = useState(null);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/");
  };

  const features = [
    {
      title: "Real-time Detection",
      desc: "Analyze product images instantly with high-accuracy AI models.",
      icon: "⚡",
    },
    {
      title: "Detailed Reports",
      desc: "Get comprehensive reports with defect locations and metrics.",
      icon: "📊",
    },
    {
      title: "Easy Integration",
      desc: "Integrate seamlessly with your production systems.",
      icon: "🔌",
    },
  ];

  const navItems = [
    { name: "Dashboard", icon: "🏠" },
    { name: "Upload & Detect", icon: "📸" },
    { name: "Reports", icon: "📊" },
    { name: "Settings", icon: "⚙️" },
  ];

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 text-white">
      {/* Sidebar */}
      <aside className="w-72 bg-white/10 backdrop-blur-md shadow-2xl p-8 flex flex-col justify-between border-r border-white/20">
        <div>
          <h2 className="text-2xl font-extrabold text-white mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-300">
            🤖 Defect Detection
          </h2>

          {/* Navigation */}
          <nav className="flex flex-col gap-6">
            {navItems.map((item) => (
              <motion.button
                key={item.name}
                whileHover={{ scale: 1.07, x: 8 }}
                whileTap={{ scale: 0.97 }}
                className="w-full py-3 px-5 rounded-xl text-white/90 font-semibold flex items-center gap-4 justify-start hover:bg-gradient-to-r from-pink-500/30 via-purple-500/30 to-indigo-500/30 transition-all shadow-sm hover:shadow-lg border border-white/10 backdrop-blur-sm tracking-wide space-x-2"
                style={{
                  letterSpacing: "5px", // adds spacing between letters
                  wordSpacing: "4px", // adds spacing between words
                }}
              >
                <span className="text-xl">{item.icon}</span>
                <span className="text-base">{item.name}</span>
              </motion.button>
            ))}
          </nav>
        </div>

        <button
          onClick={handleLogout}
          className="mt-10 py-3 px-4 bg-gradient-to-r from-red-500 to-pink-500 rounded-xl font-semibold hover:opacity-90 transition shadow-lg tracking-wide"
          style={{
            letterSpacing: "0.5px",
            wordSpacing: "3px",
          }}
        >
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-start p-10">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-300 drop-shadow-lg tracking-wide"
          style={{ wordSpacing: "6px" }}
        >
          Product Defect Detection
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-white/70 text-lg md:text-xl mb-10 max-w-3xl text-center leading-relaxed"
          style={{ wordSpacing: "4px" }}
        >
          Experience AI-driven inspection technology that enhances quality
          control and boosts production efficiency in real-time.
        </motion.p>

        {/* Upload & Result Cards */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-6xl"
        >
          <div className="p-6 rounded-3xl backdrop-blur-xl bg-white/10 border border-white/20 shadow-lg hover:shadow-2xl transition transform hover:scale-105">
            <ImageUploader onResult={setResult} />
          </div>

          <div className="p-6 rounded-3xl backdrop-blur-xl bg-white/10 border border-white/20 shadow-lg hover:shadow-2xl transition transform hover:scale-105">
            <ResultCard result={result} />
          </div>
        </motion.div>

        {/* Feature Highlights */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-12 w-full max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              whileHover={{ scale: 1.05, y: -5 }}
              className="p-6 bg-white/10 backdrop-blur-md rounded-2xl shadow-md hover:shadow-xl transition text-center tracking-wide"
              style={{ wordSpacing: "3px" }}
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-white/80 text-sm">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </main>
    </div>
  );
}
