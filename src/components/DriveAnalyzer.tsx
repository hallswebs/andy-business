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
    if (score >= 4) return "text-gold-500";
    return "text-red-500";
  };

  return (
    <section className="py-24 px-6 bg-gradient-to-br from-charcoal-800 to-black">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-gold-500/20 text-gold-400 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-gold-500"></span>
            </span>
            AI-Powered
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Driveway Analyzer
          </h2>
          <p className="text-stone-400 text-lg max-w-2xl mx-auto">
            Upload a photo of your driveway and our AI will analyze its condition, 
            estimate size, and provide a personalized quote.
          </p>
        </div>

        <div className="bg-charcoal-800 rounded-3xl shadow-2xl p-6 md:p-12">
          {!analysis ? (
            <>
              {/* Upload Area */}
              <div className="mb-6">
                {!image ? (
                  <label className="block cursor-pointer">
                    <div className="border-2 border-dashed border-white/20 rounded-2xl p-8 md:p-12 text-center hover:border-gold-500 active:border-gold-500 transition-colors bg-charcoal-900/50">
                      <div className="text-5xl md:text-6xl mb-4">📸</div>
                      <h3 className="text-lg md:text-xl font-bold text-white mb-2">
                        Upload Your Driveway Photo
                      </h3>
                      <p className="text-stone-400 mb-4 text-sm md:text-base">
                        Take a clear photo showing the full driveway
                      </p>
                      <span className="inline-block px-6 py-3 bg-gold-500 hover:bg-gold-600 active:bg-gold-600 text-white font-semibold rounded-full transition-all text-base">
                        Take or Choose Photo
                      </span>
                      <p className="text-xs md:text-sm text-stone-400 mt-3">
                        JPG, PNG up to 10MB
                      </p>
                    </div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                ) : (
                  <div className="relative">
                    <div className="relative aspect-video rounded-2xl overflow-hidden bg-white/10">
                      <Image
                        src={image}
                        alt="Your driveway"
                        fill
                        className="object-contain"
                      />
                    </div>
                    <button
                      onClick={resetAnalyzer}
                      className="absolute top-4 right-4 p-2 bg-charcoal-900/50 hover:bg-charcoal-900/70 text-white rounded-full transition-colors"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                )}
              </div>

              {error && (
                <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400">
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
                      ? "bg-white/10 text-stone-500 cursor-not-allowed"
                      : "bg-gold-500 hover:bg-gold-600 active:bg-gold-600 text-white"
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
              <div className="mt-8 p-6 bg-charcoal-900/50 rounded-xl">
                <h4 className="font-semibold text-white mb-3">📷 Tips for best results:</h4>
                <ul className="text-sm text-stone-400 space-y-2">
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
                  <h3 className="text-2xl font-bold text-white mb-2">
                    AI Analysis Complete
                  </h3>
                  <p className="text-stone-400">{analysis.currentCondition}</p>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid md:grid-cols-3 gap-4 mb-8">
                <div className="bg-gradient-to-br from-gold-500/10 to-orange-500/10 rounded-xl p-6 text-center">
                  <p className="text-sm text-gold-400 font-medium mb-1">Estimated Size</p>
                  <p className="text-3xl font-bold text-white">{analysis.estimatedSize}</p>
                </div>
                <div className="bg-gradient-to-br from-white/10 to-white/5 rounded-xl p-6 text-center">
                  <p className="text-sm text-stone-400 font-medium mb-1">Condition Score</p>
                  <p className={`text-3xl font-bold ${getConditionColor(analysis.conditionScore)}`}>
                    {analysis.conditionScore}/10
                  </p>
                </div>
                <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-xl p-6 text-center">
                  <p className="text-sm text-green-400 font-medium mb-1">Estimated Cost</p>
                  <p className="text-2xl font-bold text-white">{analysis.estimatedCost}</p>
                </div>
              </div>

              {/* Preparation Needed */}
              <div className="mb-6 p-6 bg-charcoal-900/50 rounded-xl">
                <h4 className="font-bold text-white mb-2">🔧 Preparation Needed</h4>
                <p className="text-stone-400">{analysis.preparationNeeded}</p>
              </div>

              {/* Recommended Colours */}
              <div className="mb-6 p-6 bg-charcoal-900/50 rounded-xl">
                <h4 className="font-bold text-white mb-3">🎨 Recommended Colours</h4>
                <div className="flex flex-wrap gap-2">
                  {analysis.recommendedColours.map((colour, i) => (
                    <span
                      key={i}
                      className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-stone-300 font-medium"
                    >
                      {colour}
                    </span>
                  ))}
                </div>
              </div>

              {/* Notes */}
              {analysis.notes && (
                <div className="mb-8 p-6 bg-gold-500/10 border border-gold-500/20 rounded-xl">
                  <h4 className="font-bold text-gold-400 mb-2">💡 Expert Notes</h4>
                  <p className="text-gold-300">{analysis.notes}</p>
                </div>
              )}

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact"
                  className="flex-1 py-4 bg-gold-500 hover:bg-gold-600 text-white font-bold text-lg rounded-xl transition-all text-center"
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
                className="w-full mt-4 py-3 text-stone-500 hover:text-stone-300 font-medium transition-colors"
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
