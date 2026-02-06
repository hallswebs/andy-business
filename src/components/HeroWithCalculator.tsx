"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

// London area pricing (per m²) - full excavation installation
const BASE_PRICE = 100; // Average London price per m²

export default function HeroWithCalculator() {
  const [showCalculator, setShowCalculator] = useState(false);
  const [length, setLength] = useState<string>("");
  const [width, setWidth] = useState<string>("");
  const [useCustomArea, setUseCustomArea] = useState(false);
  const [customArea, setCustomArea] = useState<string>("");
  const [showEstimate, setShowEstimate] = useState(false);

  const calculateArea = (): number => {
    if (useCustomArea) {
      return parseFloat(customArea) || 0;
    }
    const l = parseFloat(length) || 0;
    const w = parseFloat(width) || 0;
    return l * w;
  };

  const area = calculateArea();
  const totalEstimate = area * BASE_PRICE;
  const lowEstimate = Math.round(totalEstimate * 0.85);
  const highEstimate = Math.round(totalEstimate * 1.2);

  const handleCalculate = () => {
    if (area > 0) {
      setShowEstimate(true);
    }
  };

  const resetCalculator = () => {
    setLength("");
    setWidth("");
    setCustomArea("");
    setShowEstimate(false);
  };

  const closeCalculator = () => {
    setShowCalculator(false);
    resetCalculator();
  };

  return (
    <section className="relative bg-black pt-20">
      {/* Hero Image - Landscape Banner */}
      <div className="relative w-full h-[50vh] md:h-[60vh]">
        <Image
          src="/Images/resin%20drive%20gerrards%20x.jpg"
          alt="Premium Resin Driveway by Halls Landscape Construction"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black" />
        
        {/* Centered Content Over Image */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <Image
            src="/Images/logo.jpg"
            alt="Halls Landscape Construction"
            width={140}
            height={140}
            className="rounded-full shadow-2xl mb-6 border-4 border-white/20"
          />
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Halls Landscape Construction
          </h1>
          <p className="text-amber-400 text-lg md:text-2xl font-medium mb-4">
            South England&apos;s Leading Resin Driveway Specialists
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-white/90 text-sm md:text-base mb-8">
            <span className="flex items-center gap-1">
              <span className="text-yellow-400">★★★★★</span> 5.0 Rating
            </span>
            <span>•</span>
            <span>10 Year Guarantee</span>
            <span>•</span>
            <span>Vuba Approved</span>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => setShowCalculator(true)}
              className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-black font-bold rounded-full transition-all text-lg shadow-lg hover:scale-105"
            >
              Get Instant Quote
            </button>
            <a
              href="tel:07760534801"
              className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-full transition-all text-lg backdrop-blur-sm border border-white/20"
            >
              📞 07760 534801
            </a>
          </div>
        </div>
      </div>

      {/* Contact Section Below */}
      <div className="bg-black py-8 px-6">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="https://wa.me/447557996465"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-full transition-all text-center"
          >
            WhatsApp Us
          </a>
          <Link
            href="/contact"
            className="px-6 py-3 border-2 border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-black font-semibold rounded-full transition-all text-center"
          >
            Book Free Site Visit
          </Link>
        </div>
      </div>

      {/* Calculator Popup Modal */}
      {showCalculator && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={closeCalculator}
          />
          
          {/* Modal */}
          <div className="relative bg-white rounded-3xl shadow-2xl p-6 md:p-8 max-w-md w-full max-h-[90vh] overflow-y-auto">
            {/* Close Button */}
            <button
              onClick={closeCalculator}
              className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="text-center mb-6">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Get Your Instant Quote
              </h2>
              <p className="text-gray-600 text-sm">
                Full excavation & resin installation
              </p>
            </div>

            {!showEstimate ? (
              <>
                {/* Area Input */}
                <div className="mb-5">
                  <div className="flex gap-2 mb-3">
                    <button
                      onClick={() => setUseCustomArea(false)}
                      className={`flex-1 py-2 px-3 rounded-lg font-medium text-sm transition-all ${
                        !useCustomArea
                          ? "bg-amber-500 text-white"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      Length × Width
                    </button>
                    <button
                      onClick={() => setUseCustomArea(true)}
                      className={`flex-1 py-2 px-3 rounded-lg font-medium text-sm transition-all ${
                        useCustomArea
                          ? "bg-amber-500 text-white"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      Enter m²
                    </button>
                  </div>

                  {!useCustomArea ? (
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">
                          Length (m)
                        </label>
                        <input
                          type="number"
                          inputMode="decimal"
                          value={length}
                          onChange={(e) => setLength(e.target.value)}
                          placeholder="e.g. 10"
                          min="0"
                          step="0.1"
                          className="w-full px-3 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-base"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">
                          Width (m)
                        </label>
                        <input
                          type="number"
                          inputMode="decimal"
                          value={width}
                          onChange={(e) => setWidth(e.target.value)}
                          placeholder="e.g. 5"
                          min="0"
                          step="0.1"
                          className="w-full px-3 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-base"
                        />
                      </div>
                    </div>
                  ) : (
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Total Area (m²)
                      </label>
                      <input
                        type="number"
                        inputMode="decimal"
                        value={customArea}
                        onChange={(e) => setCustomArea(e.target.value)}
                        placeholder="e.g. 50"
                        min="0"
                        step="0.1"
                        className="w-full px-3 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-base"
                      />
                    </div>
                  )}

                  {area > 0 && (
                    <p className="mt-2 text-amber-600 font-semibold text-sm text-center">
                      Area: {area.toFixed(1)} m²
                    </p>
                  )}
                </div>

                {/* What's Included */}
                <div className="bg-gray-50 rounded-xl p-3 mb-5 text-xs text-gray-600 text-center">
                  <span className="font-semibold text-gray-900">Includes:</span> Full excavation, sub-base, tarmac, edging, Vuba resin & 10yr guarantee
                </div>

                {/* Calculate Button */}
                <button
                  onClick={handleCalculate}
                  disabled={area <= 0}
                  className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${
                    area > 0
                      ? "bg-amber-500 hover:bg-amber-600 text-white transform hover:scale-[1.02]"
                      : "bg-gray-200 text-gray-400 cursor-not-allowed"
                  }`}
                >
                  Get My Quote
                </button>
              </>
            ) : (
              /* Results */
              <div className="text-center">
                <div className="bg-gradient-to-br from-zinc-900 to-black rounded-2xl p-6 text-white mb-4">
                  <p className="text-amber-400 font-semibold text-sm uppercase tracking-wide mb-2">
                    Your Estimate
                  </p>
                  <div className="text-3xl md:text-4xl font-bold mb-2">
                    £{lowEstimate.toLocaleString()} - £{highEstimate.toLocaleString()}
                  </div>
                  <p className="text-gray-400 text-sm mb-4">Based on {area.toFixed(1)} m² at London prices</p>
                  <div className="bg-white/10 rounded-lg p-3 text-xs">
                    <p className="text-gray-300">Full installation includes: excavation, sub-base, tarmac, edging, Vuba resin & 10yr guarantee</p>
                  </div>
                </div>

                <p className="text-gray-500 text-xs mb-4">
                  Contact us now for your free, no-obligation quote.
                </p>

                <div className="space-y-2">
                  <Link
                    href="/contact"
                    className="block w-full py-3 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-xl transition-all"
                  >
                    Book Free Site Visit
                  </Link>
                  <a
                    href="tel:07760534801"
                    className="block w-full py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-xl transition-all"
                  >
                    📞 Call Now
                  </a>
                  <button
                    onClick={resetCalculator}
                    className="w-full py-2 text-gray-500 hover:text-gray-700 font-medium transition-all text-sm"
                  >
                    ← Calculate Again
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
