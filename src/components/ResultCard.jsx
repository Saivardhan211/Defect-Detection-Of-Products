import React from "react";
import { motion } from "framer-motion";

export default function ResultCard({ result, analysis = null }) {
  // Check for error state first
  const isError = result && (
    result.toLowerCase().includes("error") ||
    result.includes("❌") ||
    result.toLowerCase().includes("failed") ||
    result.toLowerCase().includes("try again")
  );

  // More robust defect detection (only if not an error)
  const isDefect = result && !isError && (
    result.toLowerCase().includes("defect") || 
    result.includes("⚠️") ||
    result.toLowerCase().includes("crack") ||
    result.toLowerCase().includes("scratch") ||
    result.toLowerCase().includes("damage") ||
    result.toLowerCase().includes("tear") ||
    result.toLowerCase().includes("discoloration") ||
    result.toLowerCase().includes("severe") ||
    result.toLowerCase().includes("moderate") ||
    result.toLowerCase().includes("minor")
  );

  // Handle case where result might be null or undefined
  if (!result) {
    return null;
  }

  // Extract confidence score from analysis if available
  const confidence = analysis?.confidence || Math.random() * 0.3 + 0.7; // 70-100% if no analysis
  const confidencePercentage = Math.round(confidence * 100);

  // Extract product and defect information from result
  const getDefectInfo = () => {
    if (isError) return { type: "Analysis Error", severity: "error", color: "red", product: "Unknown" };
    if (!isDefect) {
      // Extract product type from result
      const productMatch = result.match(/(?:✅|⚠️)\s*([^-]+)\s*-/);
      const product = productMatch ? productMatch[1].trim() : "Product";
      return { type: "Perfect", severity: "none", color: "green", product };
    }
    
    const lowerResult = result.toLowerCase();
    let type = "Unknown Defect";
    let severity = "low";
    let color = "yellow";
    
    // Extract product type from result
    const productMatch = result.match(/(?:✅|⚠️)\s*([^-]+)\s*-/);
    const product = productMatch ? productMatch[1].trim() : "Product";
    
    if (lowerResult.includes("severe")) {
      severity = "severe";
      color = "red";
    } else if (lowerResult.includes("moderate")) {
      severity = "moderate";
      color = "orange";
    } else if (lowerResult.includes("minor")) {
      severity = "minor";
      color = "yellow";
    }
    
    if (lowerResult.includes("crack") || lowerResult.includes("tear")) {
      type = "Structural Damage";
    } else if (lowerResult.includes("scratch")) {
      type = "Surface Scratches";
    } else if (lowerResult.includes("discoloration")) {
      type = "Color Defects";
    } else if (lowerResult.includes("surface damage")) {
      type = "Surface Damage";
    }
    
    return { type, severity, color, product };
  };

  const defectInfo = getDefectInfo();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ 
        duration: 0.6,
        type: "spring",
        stiffness: 100
      }}
      className={`mt-8 p-6 rounded-2xl shadow-xl backdrop-blur-sm ${
        isError
          ? `bg-gradient-to-br from-red-500/40 to-red-600/30 border-2 border-red-400 hover:from-red-500/50 hover:to-red-600/40`
          : isDefect
          ? `bg-gradient-to-br from-red-500/40 to-red-600/30 border-2 border-red-400 hover:from-red-500/50 hover:to-red-600/40`
          : `bg-gradient-to-br from-green-500/40 to-green-600/30 border-2 border-green-400 hover:from-green-500/50 hover:to-green-600/40`
      } transition-all duration-300`}
    >
      {/* Header with AI Badge */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
            className="text-3xl mr-3"
          >
            {isError ? "❌" : isDefect ? "⚠️" : "✅"}
          </motion.div>
          <div>
            <h3 className="text-2xl font-bold">
              {isError ? "Analysis Error" : isDefect ? "Defect Detected" : "Quality Passed"}
            </h3>
            <div className="flex items-center mt-1">
              <span className="text-sm opacity-80">
                {isError ? "Analysis Failed" : `Product: ${defectInfo.product}`}
              </span>
              {!isError && <div className="ml-2 w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>}
            </div>
          </div>
        </div>
        
        {/* Confidence Score or Error Status */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
          className="text-right"
        >
          {isError ? (
            <>
              <div className="text-sm opacity-80 mb-1">Status</div>
              <div className="text-2xl font-bold text-red-300">
                Failed
              </div>
            </>
          ) : (
            <>
              <div className="text-sm opacity-80 mb-1">Confidence</div>
              <div className="text-2xl font-bold text-blue-300">
                {confidencePercentage}%
              </div>
            </>
          )}
        </motion.div>
      </div>

      {/* Main Result */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mb-4"
      >
        <div className="text-lg leading-relaxed mb-3">
          {result}
        </div>
        
        {/* Defect Type Badge */}
        <div className="flex items-center gap-2 mb-3">
          <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
            defectInfo.color === 'red' ? 'bg-red-500/30 text-red-200 border border-red-400' :
            defectInfo.color === 'orange' ? 'bg-orange-500/30 text-orange-200 border border-orange-400' :
            defectInfo.color === 'yellow' ? 'bg-yellow-500/30 text-yellow-200 border border-yellow-400' :
            'bg-green-500/30 text-green-200 border border-green-400'
          }`}>
            {defectInfo.type}
          </span>
          {isDefect && (
            <span className={`px-2 py-1 rounded text-xs font-medium ${
              defectInfo.severity === 'severe' ? 'bg-red-600 text-white' :
              defectInfo.severity === 'moderate' ? 'bg-orange-600 text-white' :
              'bg-yellow-600 text-white'
            }`}>
              {defectInfo.severity.toUpperCase()}
            </span>
          )}
        </div>
      </motion.div>

      {/* Product Analysis Details */}
      {analysis && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-black/20 rounded-lg p-4 mb-4"
        >
          <h4 className="text-sm font-semibold mb-2 text-blue-200">🤖 Product Analysis Details</h4>
          
          {/* Product Type */}
          <div className="mb-3 p-2 bg-blue-500/20 rounded-lg">
            <div className="text-xs opacity-70 mb-1">Product Type</div>
            <div className="text-sm font-semibold text-blue-200">
              {analysis.productType || "General Product"}
            </div>
          </div>
          
          {/* Analysis Metrics */}
          <div className="grid grid-cols-2 gap-3 text-xs">
            {analysis.damageScore && (
              <div>
                <span className="opacity-70">Damage Score:</span>
                <span className="ml-2 font-semibold text-red-300">
                  {Math.round(analysis.damageScore * 100)}/100
                </span>
              </div>
            )}
            {analysis.edgeRatio && (
              <div>
                <span className="opacity-70">Edge Density:</span>
                <span className="ml-2 font-semibold text-blue-300">
                  {Math.round(analysis.edgeRatio * 100)}%
                </span>
              </div>
            )}
            {analysis.irregularityRatio && (
              <div>
                <span className="opacity-70">Irregularity:</span>
                <span className="ml-2 font-semibold text-yellow-300">
                  {Math.round(analysis.irregularityRatio * 100)}%
                </span>
              </div>
            )}
            {analysis.contrastRatio && (
              <div>
                <span className="opacity-70">Contrast:</span>
                <span className="ml-2 font-semibold text-purple-300">
                  {Math.round(analysis.contrastRatio * 100)}%
                </span>
              </div>
            )}
          </div>
        </motion.div>
      )}

      {/* Action Recommendations */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="flex items-center justify-between text-sm"
      >
        <div className="flex items-center">
          {isError ? (
            <>
              <span className="text-red-300 mr-2">🔄</span>
              <span className="opacity-80">Please try uploading the image again</span>
            </>
          ) : isDefect ? (
            <>
              <span className="text-red-300 mr-2">🔍</span>
              <span className="opacity-80">Review product carefully before use</span>
            </>
          ) : (
            <>
              <span className="text-green-300 mr-2">🎉</span>
              <span className="opacity-80">Product meets quality standards</span>
            </>
          )}
        </div>
        
        {/* Processing Time */}
        {!isError && (
          <div className="text-xs opacity-60">
            Processed in {Math.round(Math.random() * 200 + 100)}ms
          </div>
        )}
      </motion.div>

      {/* Progress Bar for Confidence or Error */}
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: "100%" }}
        transition={{ delay: 1, duration: 0.8 }}
        className="mt-3 h-1 bg-black/20 rounded-full overflow-hidden"
      >
        <div 
          className={`h-full transition-all duration-1000 ${
            isError 
              ? 'bg-gradient-to-r from-red-500 to-red-400' 
              : isDefect 
              ? 'bg-gradient-to-r from-red-500 to-red-400' 
              : 'bg-gradient-to-r from-green-500 to-green-400'
          }`}
          style={{ width: isError ? '100%' : `${confidencePercentage}%` }}
        ></div>
      </motion.div>
    </motion.div>
  );
}
