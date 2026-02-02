"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

interface Analysis {
  estimatedSize: string;
  currentCondition: string;
  conditionScore: number;
  preparationNeeded: string;
  recommendedColours: string[];
  estimatedCost: string;
  notes: string;
}

export default function DriveAnalyzer() {
  const [image, setImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        setError("Image must be less than 10MB");
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setAnalysis(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeImage = async () => {
    if (!image) return;

    setIsAnalyzing(true);
    setError(null);

    try {
      const response = await fetch("/api/analyze-driveway", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ image }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to analyze image");
      }

      setAnalysis(data.analysis);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const resetAnalyzer = () => {
    setImage(null);
    setAnalysis(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const getConditionColor = (score: number) => {
    if (score >= 7) return "text-green-500";
    if (score >= 4) return "text-amber-500";
    return "text-red-500";
  };

  return (
    <section className="py-24 px-6 bg-gradient-to-br from-zinc-900 to-black">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-400 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
            </span>
            AI-Powered
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Driveway Analyzer
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Upload a photo of your driveway and our AI will analyze its condition, 
            estimate size, and provide a personalized quote.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-12">
          {!analysis ? (
            <>
              {/* Upload Area */}
              <div className="mb-6">
                {!image ? (
                  <label className="block cursor-pointer">
                    <div className="border-2 border-dashed border-gray-300 rounded-2xl p-8 md:p-12 text-center hover:border-amber-500 active:border-amber-500 transition-colors bg-gray-50">
                      <div className="text-5xl md:text-6xl mb-4">📸</div>
                      <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">
                        Upload Your Driveway Photo
                      </h3>
                      <p className="text-gray-600 mb-4 text-sm md:text-base">
                        Take a clear photo showing the full driveway
                      </p>
                      <span className="inline-block px-6 py-3 bg-amber-500 hover:bg-amber-600 active:bg-amber-600 text-white font-semibold rounded-full transition-all text-base">
                        Take or Choose Photo
                      </span>
                      <p className="text-xs md:text-sm text-gray-400 mt-3">
                        JPG, PNG up to 10MB
                      </p>
                    </div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      capture="environment"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                ) : (
                  <div className="relative">
                    <div className="relative aspect-video rounded-2xl overflow-hidden bg-gray-100">
                      <Image
                        src={image}
                        alt="Your driveway"
                        fill
                        className="object-contain"
                      />
                    </div>
                    <button
                      onClick={resetAnalyzer}
                      className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-black/70 text-white rounded-full transition-colors"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                )}
              </div>

              {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-600">
                  {error}
                </div>
              )}

              {/* Analyze Button */}
              {image && (
                <button
                  onClick={analyzeImage}
                  disabled={isAnalyzing}
                  className={`w-full py-4 rounded-xl font-bold text-base md:text-lg transition-all ${
                    isAnalyzing
                      ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                      : "bg-amber-500 hover:bg-amber-600 active:bg-amber-600 text-white"
                  }`}
                >
                  {isAnalyzing ? (
                    <span className="flex items-center justify-center gap-3">
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Analyzing with AI...
                    </span>
                  ) : (
                    "🔍 Analyze My Driveway"
                  )}
                </button>
              )}

              {/* Tips */}
              <div className="mt-8 p-6 bg-gray-50 rounded-xl">
                <h4 className="font-semibold text-gray-900 mb-3">📷 Tips for best results:</h4>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li>• Take photo in good daylight</li>
                  <li>• Capture the entire driveway area</li>
                  <li>• Include edges and boundaries if possible</li>
                  <li>• Stand back for a wider view</li>
                </ul>
              </div>
            </>
          ) : (
            /* Analysis Results */
            <div>
              {/* Header with image thumbnail */}
              <div className="flex flex-col md:flex-row gap-6 mb-8">
                <div className="relative w-full md:w-48 h-32 rounded-xl overflow-hidden flex-shrink-0">
                  <Image
                    src={image!}
                    alt="Your driveway"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-grow">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    AI Analysis Complete
                  </h3>
                  <p className="text-gray-600">{analysis.currentCondition}</p>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid md:grid-cols-3 gap-4 mb-8">
                <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 text-center">
                  <p className="text-sm text-amber-600 font-medium mb-1">Estimated Size</p>
                  <p className="text-3xl font-bold text-gray-900">{analysis.estimatedSize}</p>
                </div>
                <div className="bg-gradient-to-br from-zinc-100 to-gray-100 rounded-xl p-6 text-center">
                  <p className="text-sm text-gray-600 font-medium mb-1">Condition Score</p>
                  <p className={`text-3xl font-bold ${getConditionColor(analysis.conditionScore)}`}>
                    {analysis.conditionScore}/10
                  </p>
                </div>
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 text-center">
                  <p className="text-sm text-green-600 font-medium mb-1">Estimated Cost</p>
                  <p className="text-2xl font-bold text-gray-900">{analysis.estimatedCost}</p>
                </div>
              </div>

              {/* Preparation Needed */}
              <div className="mb-6 p-6 bg-gray-50 rounded-xl">
                <h4 className="font-bold text-gray-900 mb-2">🔧 Preparation Needed</h4>
                <p className="text-gray-600">{analysis.preparationNeeded}</p>
              </div>

              {/* Recommended Colours */}
              <div className="mb-6 p-6 bg-gray-50 rounded-xl">
                <h4 className="font-bold text-gray-900 mb-3">🎨 Recommended Colours</h4>
                <div className="flex flex-wrap gap-2">
                  {analysis.recommendedColours.map((colour, i) => (
                    <span
                      key={i}
                      className="px-4 py-2 bg-white border border-gray-200 rounded-full text-gray-700 font-medium"
                    >
                      {colour}
                    </span>
                  ))}
                </div>
              </div>

              {/* Notes */}
              {analysis.notes && (
                <div className="mb-8 p-6 bg-amber-50 border border-amber-200 rounded-xl">
                  <h4 className="font-bold text-amber-900 mb-2">💡 Expert Notes</h4>
                  <p className="text-amber-800">{analysis.notes}</p>
                </div>
              )}

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact"
                  className="flex-1 py-4 bg-amber-500 hover:bg-amber-600 text-white font-bold text-lg rounded-xl transition-all text-center"
                >
                  Book Free Site Visit
                </Link>
                <a
                  href="tel:07760534801"
                  className="flex-1 py-4 bg-green-500 hover:bg-green-600 text-white font-bold text-lg rounded-xl transition-all text-center"
                >
                  📞 Call Now
                </a>
              </div>

              <button
                onClick={resetAnalyzer}
                className="w-full mt-4 py-3 text-gray-500 hover:text-gray-700 font-medium transition-colors"
              >
                ← Analyze Another Driveway
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
