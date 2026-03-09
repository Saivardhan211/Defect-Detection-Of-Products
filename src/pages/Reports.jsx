import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Sidebar from "../components/Sidebar";
import detectionStorage from "../services/detectionStorage";

export default function Reports() {
  const [search, setSearch] = useState("");
  const [reports, setReports] = useState([]);
  const [statistics, setStatistics] = useState(null);
  const [filter, setFilter] = useState("all"); // all, defects, perfect
  const [sortBy, setSortBy] = useState("newest"); // newest, oldest, product, confidence

  // Load reports on component mount
  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = () => {
    const allReports = detectionStorage.getAllReports();
    setReports(allReports);
    setStatistics(detectionStorage.getStatistics());
  };

  // Filter and sort reports
  const getFilteredAndSortedReports = () => {
    let filtered = reports;

    // Apply search filter
    if (search) {
      filtered = filtered.filter(
        (r) =>
          r.productType.toLowerCase().includes(search.toLowerCase()) ||
          r.date.includes(search) ||
          r.result.toLowerCase().includes(search.toLowerCase()) ||
          r.defectTypes.some(type => type.toLowerCase().includes(search.toLowerCase()))
      );
    }

    // Apply result filter
    if (filter === "defects") {
      filtered = filtered.filter(r => r.isDefect);
    } else if (filter === "perfect") {
      filtered = filtered.filter(r => !r.isDefect);
    }

    // Apply sorting
    switch (sortBy) {
      case "newest":
        return filtered.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
      case "oldest":
        return filtered.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
      case "product":
        return filtered.sort((a, b) => a.productType.localeCompare(b.productType));
      case "confidence":
        return filtered.sort((a, b) => b.confidence - a.confidence);
      default:
        return filtered;
    }
  };

  const filteredReports = getFilteredAndSortedReports();

  // Clear all reports
  const clearAllReports = () => {
    if (window.confirm("Are you sure you want to clear all reports? This action cannot be undone.")) {
      detectionStorage.clearAllReports();
      loadReports();
    }
  };

  // Delete a specific report
  const deleteReport = (reportId) => {
    if (window.confirm("Are you sure you want to delete this report?")) {
      detectionStorage.deleteReport(reportId);
      loadReports();
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50 text-gray-900 dark:bg-gradient-to-r dark:from-indigo-800 dark:via-purple-700 dark:to-pink-600 dark:text-white">
      <Sidebar />

      <div className="flex-1 flex flex-col items-center p-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-6xl mb-6"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center drop-shadow-lg">
            📊 Detection Reports
          </h2>
          
          {/* Statistics Cards */}
          {statistics && (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
                className="bg-white/20 rounded-xl p-4 text-center backdrop-blur-sm"
              >
                <div className="text-2xl font-bold text-blue-300">{statistics.total}</div>
                <div className="text-sm opacity-80">Total Scans</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="bg-white/20 rounded-xl p-4 text-center backdrop-blur-sm"
              >
                <div className="text-2xl font-bold text-green-300">{statistics.perfect}</div>
                <div className="text-sm opacity-80">Perfect Products</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                className="bg-white/20 rounded-xl p-4 text-center backdrop-blur-sm"
              >
                <div className="text-2xl font-bold text-red-300">{statistics.defects}</div>
                <div className="text-sm opacity-80">Defects Found</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
                className="bg-white/20 rounded-xl p-4 text-center backdrop-blur-sm"
              >
                <div className="text-2xl font-bold text-yellow-300">{statistics.defectRate}%</div>
                <div className="text-sm opacity-80">Defect Rate</div>
              </motion.div>
            </div>
          )}

          {/* Controls */}
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            {/* Search */}
            <input
              type="text"
              placeholder="Search by product, date, result, or defect type..."
              className="flex-1 p-3 rounded-xl bg-white/20 placeholder-white/70 text-white focus:ring-2 focus:ring-indigo-400 outline-none"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            
            {/* Filter */}
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="p-3 rounded-xl bg-white/20 text-white focus:ring-2 focus:ring-indigo-400 outline-none"
            >
              <option value="all">All Results</option>
              <option value="defects">Defects Only</option>
              <option value="perfect">Perfect Only</option>
            </select>
            
            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="p-3 rounded-xl bg-white/20 text-white focus:ring-2 focus:ring-indigo-400 outline-none"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="product">Product Name</option>
              <option value="confidence">Confidence</option>
            </select>
            
            {/* Clear All Button */}
            <button
              onClick={clearAllReports}
              className="px-4 py-3 bg-red-500/30 hover:bg-red-500/50 rounded-xl transition-colors text-red-200 font-semibold"
            >
              Clear All
            </button>
          </div>
        </motion.div>

        {/* Table Card */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="glass-card w-full max-w-6xl p-6 rounded-2xl backdrop-blur-lg bg-white/10 border border-white/20 shadow-lg overflow-x-auto"
        >
          <table className="w-full border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-white/20">
                <th className="p-3 border border-white/20 text-left">#</th>
                <th className="p-3 border border-white/20 text-left">Product Type</th>
                <th className="p-3 border border-white/20 text-left">Date & Time</th>
                <th className="p-3 border border-white/20 text-left">Result</th>
                <th className="p-3 border border-white/20 text-left">Confidence</th>
                <th className="p-3 border border-white/20 text-left">Defect Types</th>
                <th className="p-3 border border-white/20 text-left">Severity</th>
                <th className="p-3 border border-white/20 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredReports.map((r, i) => (
                <motion.tr
                  key={r.id}
                  whileHover={{ scale: 1.01, backgroundColor: "rgba(255,255,255,0.05)" }}
                  transition={{ duration: 0.2 }}
                  className={`border-b border-white/20`}
                >
                  <td className="p-3 text-sm opacity-70">{i + 1}</td>
                  <td className="p-3 font-medium">
                    <div className="flex items-center">
                      <span className="text-sm">{r.productType}</span>
                    </div>
                  </td>
                  <td className="p-3 text-sm">
                    <div>{r.date}</div>
                    <div className="text-xs opacity-70">{r.time}</div>
                  </td>
                  <td className="p-3">
                    <span
                      className={`px-3 py-1 rounded-full font-semibold text-sm ${
                        r.isDefect
                          ? "bg-red-500/30 text-red-300 border border-red-400/50"
                          : "bg-green-500/30 text-green-300 border border-green-400/50"
                      }`}
                    >
                      {r.isDefect ? "Defect Found" : "Quality Passed"}
                    </span>
                  </td>
                  <td className="p-3">
                    <div className="flex items-center">
                      <span className="text-sm font-semibold text-blue-300">
                        {Math.round(r.confidence * 100)}%
                      </span>
                    </div>
                  </td>
                  <td className="p-3">
                    <div className="flex flex-wrap gap-1">
                      {r.defectTypes.length > 0 ? (
                        r.defectTypes.map((type, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-1 bg-orange-500/30 text-orange-200 text-xs rounded border border-orange-400/50"
                          >
                            {type}
                          </span>
                        ))
                      ) : (
                        <span className="text-xs opacity-70">None</span>
                      )}
                    </div>
                  </td>
                  <td className="p-3">
                    {r.isDefect ? (
                      <span
                        className={`px-2 py-1 rounded text-xs font-semibold ${
                          r.severity === 'severe' ? 'bg-red-600 text-white' :
                          r.severity === 'moderate' ? 'bg-orange-600 text-white' :
                          'bg-yellow-600 text-white'
                        }`}
                      >
                        {r.severity.toUpperCase()}
                      </span>
                    ) : (
                      <span className="text-xs opacity-70">N/A</span>
                    )}
                  </td>
                  <td className="p-3">
                    <button
                      onClick={() => deleteReport(r.id)}
                      className="text-red-400 hover:text-red-300 text-sm font-semibold transition-colors"
                    >
                      Delete
                    </button>
                  </td>
                </motion.tr>
              ))}
              {filteredReports.length === 0 && (
                <tr>
                  <td colSpan="8" className="text-center p-8 text-white/70">
                    <div className="flex flex-col items-center">
                      <div className="text-4xl mb-2">📊</div>
                      <div className="text-lg font-semibold mb-2">No reports found</div>
                      <div className="text-sm opacity-80">
                        {reports.length === 0 
                          ? "Start by uploading and analyzing products to see reports here."
                          : "Try adjusting your search or filter criteria."
                        }
                      </div>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </motion.div>
      </div>
    </div>
  );
}
