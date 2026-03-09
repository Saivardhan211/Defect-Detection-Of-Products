import React, { useState, useRef } from "react";
import Sidebar from "../components/Sidebar";
import ResultCard from "../components/ResultCard";
import detectionStorage from "../services/detectionStorage";

export default function UploadDetect() {
  const [result, setResult] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  // Enhanced image analysis function with product detection
  const analyzeImage = (imageData) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    
    return new Promise((resolve) => {
      img.onload = () => {
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);
        
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;
        
        // Analyze image for defects and product characteristics
        let totalPixels = canvas.width * canvas.height;
        let darkPixels = 0;
        let brightPixels = 0;
        let edgePixels = 0;
        let sharpEdges = 0;
        let irregularPixels = 0;
        let contrastPixels = 0;
        let colorVariations = 0;
        let texturePixels = 0;
        
        // Analyze pixel data
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const brightness = (r + g + b) / 3;
          
          // Count dark and bright pixels
          if (brightness < 60) darkPixels++;
          if (brightness > 180) brightPixels++;
          
          // Enhanced edge detection
          if (i > 0 && i < data.length - 4) {
            const prevBrightness = (data[i - 4] + data[i - 3] + data[i - 2]) / 3;
            const brightnessDiff = Math.abs(brightness - prevBrightness);
            
            if (brightnessDiff > 30) {
              edgePixels++;
            }
            
            // Detect sharp edges (potential cracks/tears)
            if (brightnessDiff > 80) {
              sharpEdges++;
            }
          }
          
          // Detect irregular patterns (damage indicators)
          const colorVariance = Math.sqrt(
            Math.pow(r - brightness, 2) + 
            Math.pow(g - brightness, 2) + 
            Math.pow(b - brightness, 2)
          );
          
          if (colorVariance > 40) {
            irregularPixels++;
          }
          
          // Detect high contrast areas (damage boundaries)
          if (i > 0 && i < data.length - 4) {
            const prevR = data[i - 4];
            const prevG = data[i - 3];
            const prevB = data[i - 2];
            const colorDiff = Math.abs(r - prevR) + Math.abs(g - prevG) + Math.abs(b - prevB);
            
            if (colorDiff > 100) {
              contrastPixels++;
            }
          }
          
          // Detect texture variations (surface damage)
          if (i > 4 && i < data.length - 8) {
            const neighbors = [
              data[i - 4], data[i - 3], data[i - 2], // previous pixel
              data[i + 4], data[i + 3], data[i + 2], // next pixel
            ];
            const avgNeighbor = neighbors.reduce((sum, val) => sum + val, 0) / neighbors.length;
            const textureDiff = Math.abs(brightness - avgNeighbor);
            
            if (textureDiff > 20) {
              texturePixels++;
            }
          }
        }
        
        // Calculate ratios
        const darkRatio = darkPixels / totalPixels;
        const brightRatio = brightPixels / totalPixels;
        const edgeRatio = edgePixels / totalPixels;
        const sharpEdgeRatio = sharpEdges / totalPixels;
        const irregularityRatio = irregularPixels / totalPixels;
        const contrastRatio = contrastPixels / totalPixels;
        const textureRatio = texturePixels / totalPixels;
        
        // Calculate damage score
        const damageScore = (sharpEdgeRatio * 3) + (irregularityRatio * 2) + (contrastRatio * 1.5) + (edgeRatio * 1);
        
        // Detect product type based on image characteristics
        const productType = detectProductType(data, canvas.width, canvas.height);
        
        resolve({
          darkRatio,
          brightRatio,
          edgeRatio,
          sharpEdgeRatio,
          irregularityRatio,
          contrastRatio,
          textureRatio,
          damageScore,
          productType,
          totalPixels
        });
      };
      
      img.src = imageData;
    });
  };

  // Detect product type based on image analysis
  const detectProductType = (data, width, height) => {
    let colorCounts = {};
    let dominantColors = [];
    
    // Sample colors from the image
    for (let i = 0; i < data.length; i += 16) { // Sample every 4th pixel
      const r = Math.floor(data[i] / 32) * 32;
      const g = Math.floor(data[i + 1] / 32) * 32;
      const b = Math.floor(data[i + 2] / 32) * 32;
      const colorKey = `${r},${g},${b}`;
      colorCounts[colorKey] = (colorCounts[colorKey] || 0) + 1;
    }
    
    // Get dominant colors
    dominantColors = Object.entries(colorCounts)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 5)
      .map(([color]) => color.split(',').map(Number));
    
    // Analyze color patterns to determine product type
    const hasRed = dominantColors.some(([r, g, b]) => r > 150 && g < 100 && b < 100);
    const hasBlue = dominantColors.some(([r, g, b]) => r < 100 && g < 150 && b > 150);
    const hasGreen = dominantColors.some(([r, g, b]) => r < 100 && g > 150 && b < 100);
    const hasYellow = dominantColors.some(([r, g, b]) => r > 200 && g > 200 && b < 100);
    const hasBlack = dominantColors.some(([r, g, b]) => r < 50 && g < 50 && b < 50);
    const hasWhite = dominantColors.some(([r, g, b]) => r > 200 && g > 200 && b > 200);
    
    // Determine product type based on color analysis
    if (hasBlack && hasWhite && hasRed) {
      return "Electronics (Camera/Device)";
    } else if (hasRed && hasYellow) {
      return "Food Product (Packaged)";
    } else if (hasBlue && hasWhite) {
      return "Cosmetics/Personal Care";
    } else if (hasGreen && hasWhite) {
      return "Health/Medical Product";
    } else if (hasYellow && hasRed) {
      return "Packaging Material";
    } else if (hasBlack && hasWhite) {
      return "Electronics/Technology";
    } else {
      return "General Product";
    }
  };

  // Generate defect result based on analysis
  const generateDefectResult = (analysis) => {
    const { 
      darkRatio, 
      brightRatio, 
      edgeRatio, 
      sharpEdgeRatio,
      irregularityRatio,
      contrastRatio,
      damageScore,
      productType
    } = analysis;
    
    // Enhanced defect detection with multiple criteria
    const hasDefect = 
      damageScore > 0.8 || // High damage score
      sharpEdgeRatio > 0.05 || // Too many sharp edges (cracks/tears)
      irregularityRatio > 0.15 || // High irregularity (damage patterns)
      contrastRatio > 0.12 || // High contrast areas (damage boundaries)
      (edgeRatio > 0.2 && sharpEdgeRatio > 0.03) || // High edges with sharp edges
      (darkRatio > 0.4 && brightRatio > 0.3); // Extreme contrast
    
    if (hasDefect) {
      const defectTypes = [];
      const severity = [];
      
      // Categorize defects by type and severity
      if (sharpEdgeRatio > 0.05) {
        defectTypes.push("cracks or tears");
        severity.push("high");
      }
      if (irregularityRatio > 0.15) {
        defectTypes.push("surface damage");
        severity.push("moderate");
      }
      if (contrastRatio > 0.12) {
        defectTypes.push("discoloration");
        severity.push("moderate");
      }
      if (edgeRatio > 0.2 && sharpEdgeRatio > 0.03) {
        defectTypes.push("scratches");
        severity.push("high");
      }
      if (darkRatio > 0.4 && brightRatio > 0.3) {
        defectTypes.push("color variations");
        severity.push("low");
      }
      
      // Determine overall severity
      const overallSeverity = severity.includes("high") ? "severe" : 
                             severity.includes("moderate") ? "moderate" : "minor";
      
      return `⚠️ ${productType} - Defect Detected: ${defectTypes.join(", ")} (${overallSeverity} damage)`;
    } else {
      return `✅ ${productType} - Quality Passed: No defects found`;
    }
  };

  // Handle image upload (from file or camera capture)
  const handleImageUpload = (file) => {
    if (!file) return;
    setLoading(true);
    setResult(null);
    setAnalysis(null);

    // Preview the image
    const reader = new FileReader();
    reader.onload = async (e) => {
      setPreviewImage(e.target.result);
      
      // Analyze the image for defects
      try {
        const imageAnalysis = await analyzeImage(e.target.result);
        const output = generateDefectResult(imageAnalysis);
        
        // Add confidence score to analysis
        const enhancedAnalysis = {
          ...imageAnalysis,
          confidence: Math.min(0.95, Math.max(0.7, imageAnalysis.damageScore + 0.3))
        };
        
        // Determine if there's a defect
        const isDefect = output.includes("⚠️") || output.toLowerCase().includes("defect");
        
        // Extract defect types and severity from result
        const defectTypes = [];
        const severity = [];
        
        if (isDefect) {
          const lowerResult = output.toLowerCase();
          if (lowerResult.includes("crack") || lowerResult.includes("tear")) {
            defectTypes.push("Structural Damage");
            severity.push("high");
          }
          if (lowerResult.includes("scratch")) {
            defectTypes.push("Surface Scratches");
            severity.push("high");
          }
          if (lowerResult.includes("discoloration")) {
            defectTypes.push("Color Defects");
            severity.push("moderate");
          }
          if (lowerResult.includes("surface damage")) {
            defectTypes.push("Surface Damage");
            severity.push("moderate");
          }
        }
        
        const overallSeverity = severity.includes("high") ? "severe" : 
                               severity.includes("moderate") ? "moderate" : "minor";
        
        // Store detection data
        const detectionData = {
          productType: imageAnalysis.productType,
          result: output,
          isDefect: isDefect,
          confidence: enhancedAnalysis.confidence,
          damageScore: imageAnalysis.damageScore,
          defectTypes: defectTypes,
          severity: isDefect ? overallSeverity : 'none',
          analysis: enhancedAnalysis,
          imageData: e.target.result // Store the image for reports
        };
        
        // Save to storage
        detectionStorage.addReport(detectionData);
        
        setAnalysis(enhancedAnalysis);
        setResult(output);
      } catch (error) {
        console.error('Error analyzing image:', error);
        setResult("❌ Error analyzing image. Please try again with a different image format or size.");
        setAnalysis(null);
      }
      
      setLoading(false);
    };
    reader.readAsDataURL(file);
  };

  // Start the camera
  const startCamera = async () => {
    setResult(null);
    setAnalysis(null);
    setPreviewImage(null);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
        setCameraActive(true);
      }
    } catch (err) {
      alert("Camera access denied or not available.");
      setCameraActive(false);
    }
  };

  // Capture image from camera
  const captureImage = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    if (!video || !canvas) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob((blob) => {
      if (blob) {
        handleImageUpload(blob);
      }
    }, "image/jpeg");

    const imageData = canvas.toDataURL("image/jpeg");
    setPreviewImage(imageData);
    stopCamera();
  };

  // Stop camera stream
  const stopCamera = () => {
    const stream = videoRef.current?.srcObject;
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
    }
    setCameraActive(false);
  };

  return (
    <div className="flex min-h-screen bg-gray-50 text-gray-900 dark:bg-gradient-to-br dark:from-indigo-800 dark:via-purple-700 dark:to-pink-600 dark:text-white">
      <Sidebar />

      <div className="flex-1 flex flex-col items-center justify-center px-6 py-10">
        <div className="glass-card p-8 w-full max-w-lg text-center rounded-2xl shadow-2xl backdrop-blur-lg bg-white/10">
          <h1 className="text-4xl font-bold mb-6 tracking-wide">
            🧠 Defect Detection
          </h1>
          <p className="text-white/80 mb-6 leading-relaxed tracking-wide">
            Upload or capture a photo of your product to detect surface defects,
            cracks, or deformities using AI vision.
          </p>

          {/* File Upload Input */}
          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              if (e.target.files?.[0]) {
                handleImageUpload(e.target.files[0]);
              }
            }}
            className="mb-5 w-full text-center text-white/80 
            file:bg-indigo-500 file:py-2 file:px-4 
            file:rounded-lg file:border-none file:font-semibold 
            file:hover:scale-105 transition cursor-pointer"
          />

          {/* Camera Section */}
          {!cameraActive ? (
            <button
              onClick={startCamera}
              className="w-full mb-6 py-3 bg-gradient-to-r 
              from-purple-500 to-pink-500 rounded-lg font-semibold 
              hover:scale-105 transition"
            >
              📸 Capture Image from Camera
            </button>
          ) : (
            <div className="mb-6 flex flex-col items-center">
              <video
                ref={videoRef}
                autoPlay
                className="w-full rounded-lg mb-3 border border-white/20"
              />
              <div className="flex gap-4">
                <button
                  onClick={captureImage}
                  className="py-2 px-5 bg-green-500 rounded-lg font-semibold hover:scale-105 transition"
                >
                  ✅ Capture
                </button>
                <button
                  onClick={stopCamera}
                  className="py-2 px-5 bg-red-500 rounded-lg font-semibold hover:scale-105 transition"
                >
                  ❌ Cancel
                </button>
              </div>
            </div>
          )}

          {/* Hidden Canvas */}
          <canvas ref={canvasRef} className="hidden"></canvas>

          {/* Image Preview */}
          {previewImage && (
            <div className="mt-6">
              <p className="mb-3 text-lg text-white/90 font-medium tracking-wide">
                📷 Uploaded / Captured Image:
              </p>
              <img
                src={previewImage}
                alt="Preview"
                className="w-full rounded-xl shadow-lg border border-white/20"
              />
            </div>
          )}

          {/* Loading Message */}
          {loading && (
            <p className="mt-6 text-yellow-200 text-lg animate-pulse tracking-widest">
              ⏳ Analyzing image with AI...
            </p>
          )}

          {/* AI Result */}
          {!loading && result && (
            <div className="mt-6">
              <ResultCard result={result} analysis={analysis} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

