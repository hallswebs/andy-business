"use client";

import { useState } from "react";
import Link from "next/link";

// London area pricing (per m²) - full excavation installation
const BASE_PRICE = 100; // Average London price per m²

export default function ResinEstimateBubble() {
  const [isOpen, setIsOpen] = useState(false);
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

  const closeModal = () => {
    setIsOpen(false);
    resetCalculator();
  };

  return (
    <>
      {/* Floating Bubble Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 bg-gold-500 hover:bg-gold-600 text-white p-4 rounded-full shadow-2xl transition-all transform hover:scale-105 flex items-center gap-2"
        aria-label="Get instant resin driveway estimate"
      >
        <div className="flex items-center gap-3">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
          <span className="hidden md:inline font-semibold pr-1">Get Instant Quote</span>
        </div>
      </button>

      {/* Pulsing indicator */}
      <div className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-40 pointer-events-none">
        <div className="w-14 h-14 bg-gold-500 rounded-full animate-ping opacity-30"></div>
      </div>

      {/* Modal Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-charcoal-900/60 backdrop-blur-sm"
            onClick={closeModal}
          ></div>

          {/* Modal Content */}
          <div className="relative bg-charcoal-800 rounded-3xl shadow-2xl w-full max-w-lg mx-4 max-h-[85vh] overflow-y-auto border border-white/10">
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 p-2 text-stone-400 hover:text-stone-600 transition-colors z-10"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Header */}
            <div className="bg-gradient-to-br from-gold-500 to-orange-500 p-6 rounded-t-3xl">
              <h2 className="text-2xl font-bold text-white">
                Instant Resin Driveway Quote
              </h2>
              <p className="text-gold-300 mt-1">
                Full excavation & installation • London prices
              </p>
            </div>

            {/* Calculator Body */}
            <div className="p-6">
              {!showEstimate ? (
                <>
                  {/* Area Input Section */}
                  <div className="mb-6">
                    <h3 className="text-lg font-bold text-white mb-3">
                      Enter Your Driveway Size
                    </h3>
                    
                    {/* Toggle */}
                    <div className="flex gap-2 mb-4">
                      <button
                        onClick={() => setUseCustomArea(false)}
                        className={`flex-1 py-2 px-3 rounded-lg font-medium text-sm transition-all ${
                          !useCustomArea
                            ? "bg-gold-500 text-black"
                            : "bg-white/10 text-stone-400 hover:bg-white/20"
                        }`}
                      >
                        Length × Width
                      </button>
                      <button
                        onClick={() => setUseCustomArea(true)}
                        className={`flex-1 py-2 px-3 rounded-lg font-medium text-sm transition-all ${
                          useCustomArea
                            ? "bg-gold-500 text-black"
                            : "bg-white/10 text-stone-400 hover:bg-white/20"
                        }`}
                      >
                        I Know My m²
                      </button>
                    </div>

                    {!useCustomArea ? (
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-sm font-medium text-stone-400 mb-1">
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
                            className="w-full px-4 py-3 bg-charcoal-900 border border-white/20 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-gold-500 text-base text-white placeholder-stone-600"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-stone-400 mb-1">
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
                            className="w-full px-4 py-3 bg-charcoal-900 border border-white/20 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-gold-500 text-base text-white placeholder-stone-600"
                          />
                        </div>
                      </div>
                    ) : (
                      <div>
                        <label className="block text-sm font-medium text-stone-400 mb-1">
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
                          className="w-full px-4 py-3 bg-charcoal-900 border border-white/20 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-gold-500 text-base text-white placeholder-stone-600"
                        />
                      </div>
                    )}

                    {area > 0 && (
                      <p className="mt-2 text-gold-400 font-semibold text-sm">
                        Total Area: {area.toFixed(1)} m²
                      </p>
                    )}
                  </div>

                  {/* What's Included */}
                  <div className="bg-charcoal-900/50 rounded-xl p-4 mb-6">
                    <h4 className="font-semibold text-white mb-2">Full Excavation Includes:</h4>
                    <ul className="text-sm text-stone-400 space-y-1">
                      <li>✓ Complete excavation & removal</li>
                      <li>✓ New MOT Type 1 sub-base</li>
                      <li>✓ Tarmac base layer</li>
                      <li>✓ Edging & drainage</li>
                      <li>✓ Premium Vuba resin application</li>
                      <li>✓ 10 year guarantee</li>
                    </ul>
                  </div>

                  {/* Calculate Button */}
                  <button
                    onClick={handleCalculate}
                    disabled={area <= 0}
                    className={`w-full py-3 rounded-xl font-bold text-lg transition-all ${
                      area > 0
                        ? "bg-gold-500 hover:bg-gold-400 text-black"
                        : "bg-white/10 text-stone-600 cursor-not-allowed"
                    }`}
                  >
                    Calculate Estimate
                  </button>
                </>
              ) : (
                /* Estimate Display */
                <div className="text-center">
                  <div className="bg-charcoal-900 rounded-2xl p-6 text-white mb-6 border border-white/10">
                    <p className="text-gold-400 font-semibold text-sm uppercase tracking-wide mb-2">
                      Your Estimate
                    </p>
                    <div className="text-2xl md:text-3xl font-bold mb-2">
                      £{lowEstimate.toLocaleString()} - £{highEstimate.toLocaleString()}
                    </div>
                    <p className="text-stone-400 text-sm mb-3">Based on {area.toFixed(1)} m²</p>
                    <div className="bg-white/10 rounded-lg p-2 text-xs">
                      <p className="text-stone-300">Full installation inc. excavation, sub-base & 10yr guarantee</p>
                    </div>
                  </div>

                  <p className="text-stone-500 text-xs mb-4">
                    Contact us now for your free, no-obligation quote.
                  </p>

                  <div className="space-y-3">
                    <Link
                      href="/contact"
                      className="block w-full py-3 bg-gold-500 hover:bg-gold-600 text-white font-semibold rounded-xl transition-all"
                    >
                      Get Accurate Quote
                    </Link>
                    <button
                      onClick={resetCalculator}
                      className="w-full py-3 bg-white/10 hover:bg-white/20 text-stone-300 font-semibold rounded-xl transition-all"
                    >
                      Calculate Again
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
