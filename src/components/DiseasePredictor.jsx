import React, { useState } from "react";
import { FaUpload, FaSpinner } from "react-icons/fa";
import { useDropzone } from "react-dropzone";
import { callGemini } from "./api";

const DiseasePredictor = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [mainDisease, setMainDisease] = useState("");
  const [report, setReport] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const DIAGNOSIS_PROMPT = `You are a plant pathologist helping a farmer in India.
Look at this photo of a crop or leaf and diagnose it.

Reply in exactly this format, in plain text without Markdown:
Plant: <plant or crop name, or "Unknown">
Disease: <most likely disease name, "Healthy" if the plant looks healthy, or "Not a plant" if the photo shows no plant>
Confidence: <High, Medium or Low>
Symptoms seen: <what in the photo points to this>
Cause: <pathogen or condition>
Treatment: <2-4 practical steps, including organic options where possible>
Prevention: <2-3 short tips>`;

  const onDrop = (acceptedFiles) => {
    const file = acceptedFiles[0];
    if (!file) return setError("Please select a valid image.");

    const validTypes = ["image/jpeg", "image/png", "image/jpg", "image/webp"];
    if (!validTypes.includes(file.type)) return setError("Invalid file type. Please upload JPEG/PNG/WEBP.");

    if (file.size > 5 * 1024 * 1024) return setError("File size exceeds 5MB. Please upload a smaller image.");

    setSelectedFile(file);
    setError("");
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });

  const toBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result.split(",")[1]);
      reader.onerror = (error) => reject(error);
      reader.readAsDataURL(file);
    });

  const extractMainDisease = (text) => {
    const line = text.split("\n").find((l) => /^\s*disease\s*:/i.test(l));
    return line ? line.split(":").slice(1).join(":").trim() : "Unknown";
  };

  const formatReport = (text) => {
    return text
      .replace(/\*/g, "")
      .replace(/^\s*[-•]\s*/gm, "")
      .replace(/\n+/g, "\n")
      .replace(/[ \t]{2,}/g, " ")
      .trim();
  };

  const handleUpload = async () => {
    if (!selectedFile) return setError("Please select an image.");
    setLoading(true);
    setMainDisease("");
    setReport("");
    setError("");

    try {
      const base64Image = await toBase64(selectedFile);

      const rawText = await callGemini([
        { text: DIAGNOSIS_PROMPT },
        { inlineData: { mimeType: selectedFile.type, data: base64Image } },
      ]);

      setMainDisease(extractMainDisease(rawText));
      setReport(formatReport(rawText));
    } catch (err) {
      console.error("Error:", err);
      setError(err.message || "Failed to analyze image. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white px-4 py-8 sm:p-10">
      <div className="max-w-4xl mx-auto bg-white shadow-2xl rounded-3xl p-8 sm:p-10 border border-green-100">
        <h1 className="text-4xl font-bold text-center mb-10 text-green-700">
          🌾 Smart Crop Disease Detector
        </h1>

        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-xl p-8 transition-all duration-300 ease-in-out text-center cursor-pointer ${
            isDragActive ? "border-green-500 bg-green-50" : "border-gray-300 bg-gray-50"
          }`}
        >
          <input {...getInputProps()} />
          <p className="text-gray-600 text-lg">
            {isDragActive ? "Drop the image here..." : "Drag & drop an image here, or click to select"}
          </p>
        </div>

        {selectedFile && (
          <div className="mt-6 flex justify-center">
            <img
              src={URL.createObjectURL(selectedFile)}
              alt="Selected"
              className="w-full max-w-xs h-auto object-cover rounded-xl border"
            />
          </div>
        )}

        <div className="text-center mt-6">
          <button
            onClick={handleUpload}
            className={`bg-green-500 text-white px-6 py-2 rounded-xl hover:bg-green-600 transition flex items-center justify-center gap-2 shadow-md ${
              loading ? "opacity-50 cursor-not-allowed" : ""
            }`}
            disabled={loading}
          >
            {loading ? <FaSpinner className="animate-spin" /> : <FaUpload />}
            {loading ? "Analyzing..." : "Upload & Detect"}
          </button>

          {error && <p className="text-red-500 mt-4 font-medium">{error}</p>}
        </div>

        {loading && (
          <div className="text-center mt-6">
            <FaSpinner className="animate-spin text-green-500 text-4xl mx-auto" />
            <p className="mt-2 text-gray-700">Analyzing image...</p>
          </div>
        )}

        {mainDisease && (
          <div className="bg-green-100 rounded-xl shadow-lg p-6 mt-10">
            <h3 className="text-2xl font-bold text-black">
              🌿 Main Disease Detected: <span className="font-semibold">{mainDisease}</span>
            </h3>
          </div>
        )}

        {report && (
          <div className="bg-gray-50 rounded-xl shadow-lg p-6 mt-6 border border-gray-200">
            <h3 className="text-xl font-bold text-gray-800 mb-2" style={{ color: "#1f2937" }}>📄 Diagnostic Report</h3>
            <div className="text-base text-gray-700 whitespace-pre-wrap leading-relaxed">
              {report}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DiseasePredictor;
