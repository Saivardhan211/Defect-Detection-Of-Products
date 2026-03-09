import React, { useState } from "react";

export default function ImageUploader({ onUpload }) {
  const [preview, setPreview] = useState(null);
  const [fileName, setFileName] = useState("");

  // Handle file selection and preview
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    const reader = new FileReader();

    reader.onloadend = () => {
      setPreview(reader.result);
      onUpload(file); // Pass file back to parent (e.g., for AI detection)
    };

    reader.readAsDataURL(file);
  };

  // Reset image preview
  const handleRemoveImage = () => {
    setPreview(null);
    setFileName("");
  };

  return (
    <div className="flex flex-col items-center space-y-5 w-full">
      {/* Upload Button */}
      <label
        className="cursor-pointer w-full text-center bg-gradient-to-r 
        from-indigo-500 to-purple-500 text-white font-semibold py-3 px-6 
        rounded-xl shadow-lg hover:scale-105 hover:from-purple-500 hover:to-pink-500 
        transition-all duration-300 ease-in-out"
      >
        📁 Upload Product Image
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />
      </label>

      {/* File Name Display */}
      {fileName && (
        <p className="text-white/80 text-sm tracking-wide">
          📂 <span className="font-medium">{fileName}</span>
        </p>
      )}

      {/* Image Preview Section */}
      {preview && (
        <div className="relative">
          <img
            src={preview}
            alt="Preview"
            className="w-64 h-64 object-cover rounded-xl border border-white/30 shadow-xl transition-transform hover:scale-105"
          />

          {/* Remove Button */}
          <button
            onClick={handleRemoveImage}
            className="absolute top-2 right-2 bg-red-600 hover:bg-red-700 
            text-white text-sm px-3 py-1 rounded-lg shadow-lg transition"
          >
            ✖
          </button>
        </div>
      )}
    </div>
  );
}
