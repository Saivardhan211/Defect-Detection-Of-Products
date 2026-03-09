import React from "react";
import Sidebar from "../components/Sidebar";

export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-indigo-800 via-purple-700 to-pink-600 text-white">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-10">
        {/* Glass Card */}
        <div className="glass-card w-full max-w-3xl p-10 rounded-2xl backdrop-blur-lg bg-white/10 border border-white/20 shadow-xl transform transition hover:scale-105 duration-300">
          <h1 className="text-5xl font-extrabold mb-4 text-white drop-shadow-lg">
            Welcome to Defect Detection of product
          </h1>
          <p className="text-lg text-white/90 mb-6 leading-relaxed">
            Automatically detect defects in manufactured products using our
            advanced AI vision models. Upload images, analyze them, and generate
            detailed quality reports instantly.
          </p>
          <button className="bg-gradient-to-r from-indigo-500 to-pink-500 py-3 px-8 rounded-xl text-lg font-semibold shadow-lg hover:shadow-2xl hover:scale-105 transition duration-300">
            Get Started 🚀
          </button>
        </div>

        {/* Optional Features Section */}
        <div className="mt-12 w-full max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="feature-card p-6 bg-white/10 backdrop-blur-md rounded-xl shadow-md hover:shadow-xl transition transform hover:-translate-y-2">
            <h2 className="text-xl font-bold mb-2">Real-time Detection</h2>
            <p className="text-white/80 text-sm">
              Upload images and get defect analysis in real-time with
              high-accuracy AI models.
            </p>
          </div>
          <div className="feature-card p-6 bg-white/10 backdrop-blur-md rounded-xl shadow-md hover:shadow-xl transition transform hover:-translate-y-2">
            <h2 className="text-xl font-bold mb-2">Detailed Reports</h2>
            <p className="text-white/80 text-sm">
              Receive comprehensive reports with defect localization and metrics
              for better decision making.
            </p>
          </div>
          <div className="feature-card p-6 bg-white/10 backdrop-blur-md rounded-xl shadow-md hover:shadow-xl transition transform hover:-translate-y-2">
            <h2 className="text-xl font-bold mb-2">Easy Integration</h2>
            <p className="text-white/80 text-sm">
              Integrate with your existing production systems seamlessly.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
