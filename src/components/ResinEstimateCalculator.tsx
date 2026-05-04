"use client";

import { useState } from "react";

// London area pricing (per m²)
const BASE_PRICES = {
  existing: 65, // Overlay on good existing base
  overlay: 85, // Prep work on existing tarmac/concrete
  newBase: 110, // Full excavation with new sub-base
};

export default function ResinEstimateCalculator() {
  const [length, setLength] = useState<string>("");
  const [width, setWidth] = useState<string>("");
  const [useCustomArea, setUseCustomArea] = useState(false);
  const [customArea, setCustomArea] = useState<string>("");
  const [baseType, setBaseType] = useState<keyof typeof BASE_PRICES>("overlay");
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
  const pricePerSqm = BASE_PRICES[baseType];
  const totalEstimate = area * pricePerSqm;
  const lowEstimate = Math.round(totalEstimate * 0.9);
  const highEstimate = Math.round(totalEstimate * 1.15);

  const handleCalculate = () => {
    if (area > 0) {
      setShowEstimate(true);
    }
  };

  const resetCalculator = () => {
    setLength("");
    setWidth("");
    setCustomArea("");
    setBaseType("overlay");
    setShowEstimate(false);
  };

  return (
    <section className="py-24 px-6 bg-gradient-to-br from-gold-500/10 to-orange-500/10">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-gold-400 font-semibold tracking-widest uppercase mb-3">
            Instant Pricing
          </p>
          <h2 className="text-4xl font-bold text-white mb-4">
            Get Your Free Estimate
          </h2>
          <p className="text-stone-400 text-lg max-w-2xl mx-auto">
            Use our calculator to get an instant estimate for your resin bound driveway. 
            Prices are based on current London area averages.
          </p>
        </div>

        <div className="bg-charcoal-800 rounded-3xl shadow-xl p-8 md:p-12">
          {/* Area Input Section */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-white mb-4">
              1. Enter Your Driveway Dimensions
            </h3>
            
            {/* Toggle between dimension input and custom area */}
            <div className="flex gap-4 mb-6">
              <button
                onClick={() => setUseCustomArea(false)}
                className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all ${
                  !useCustomArea
                    ? "bg-gold-500 text-white"
                    : "bg-white/10 text-stone-400 hover:bg-white/20"
                }`}
              >
                Length × Width
              </button>
              <button
                onClick={() => setUseCustomArea(true)}
                className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all ${
                  useCustomArea
                    ? "bg-gold-500 text-white"
                    : "bg-white/10 text-stone-400 hover:bg-white/20"
                }`}
              >
                I Know My m²
              </button>
            </div>

            {!useCustomArea ? (
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-stone-300 mb-2">
                    Length (metres)
                  </label>
                  <input
                    type="number"
                    inputMode="decimal"
                    value={length}
                    onChange={(e) => setLength(e.target.value)}
                    placeholder="e.g. 10"
                    min="0"
                    step="0.1"
                    className="w-full px-4 py-3 border border-white/20 rounded-xl focus:ring-2 focus:ring-gold-500 focus:border-gold-500 text-base bg-charcoal-900 text-white placeholder-stone-600"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-300 mb-2">
                    Width (metres)
                  </label>
                  <input
                    type="number"
                    inputMode="decimal"
                    value={width}
                    onChange={(e) => setWidth(e.target.value)}
                    placeholder="e.g. 5"
                    min="0"
                    step="0.1"
                    className="w-full px-4 py-3 border border-white/20 rounded-xl focus:ring-2 focus:ring-gold-500 focus:border-gold-500 text-base bg-charcoal-900 text-white placeholder-stone-600"
                  />
                </div>
              </div>
            ) : (
              <div>
                <label className="block text-sm font-medium text-stone-300 mb-2">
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
                  className="w-full px-4 py-3 border border-white/20 rounded-xl focus:ring-2 focus:ring-gold-500 focus:border-gold-500 text-base bg-charcoal-900 text-white placeholder-stone-600"
                />
              </div>
            )}

            {area > 0 && (
              <p className="mt-3 text-gold-400 font-semibold">
                Total Area: {area.toFixed(1)} m²
              </p>
            )}
          </div>

          {/* Base Preparation Selection */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-white mb-4">
              2. Current Base Condition
            </h3>
            <div className="grid md:grid-cols-3 gap-4">
              <button
                onClick={() => setBaseType("existing")}
                className={`p-4 rounded-xl border-2 transition-all text-left ${
                  baseType === "existing"
                    ? "border-gold-500 bg-gold-500/10"
                    : "border-white/10 hover:border-gold-300"
                }`}
              >
                <div className="font-bold text-white mb-1">Good Condition</div>
                <div className="text-sm text-stone-400">Solid, level existing base</div>
              </button>
              <button
                onClick={() => setBaseType("overlay")}
                className={`p-4 rounded-xl border-2 transition-all text-left ${
                  baseType === "overlay"
                    ? "border-gold-500 bg-gold-500/10"
                    : "border-white/10 hover:border-gold-300"
                }`}
              >
                <div className="font-bold text-white mb-1">Needs Prep</div>
                <div className="text-sm text-stone-400">Minor repairs needed</div>
              </button>
              <button
                onClick={() => setBaseType("newBase")}
                className={`p-4 rounded-xl border-2 transition-all text-left ${
                  baseType === "newBase"
                    ? "border-gold-500 bg-gold-500/10"
                    : "border-white/10 hover:border-gold-300"
                }`}
              >
                <div className="font-bold text-white mb-1">New Base</div>
                <div className="text-sm text-stone-400">Full sub-base required</div>
              </button>
            </div>
          </div>

          {/* Calculate Button */}
          <div className="flex gap-4">
            <button
              onClick={handleCalculate}
              disabled={area <= 0}
              className={`flex-1 py-4 rounded-xl font-bold text-lg transition-all ${
                area > 0
                  ? "bg-gold-500 hover:bg-gold-600 text-white transform hover:scale-[1.02]"
                  : "bg-white/10 text-stone-400 cursor-not-allowed"
              }`}
            >
              Calculate Estimate
            </button>
            {showEstimate && (
              <button
                onClick={resetCalculator}
                className="px-6 py-4 rounded-xl font-bold text-lg bg-white/10 text-stone-400 hover:bg-white/20 transition-all"
              >
                Reset
              </button>
            )}
          </div>

          {/* Estimate Display */}
          {showEstimate && area > 0 && (
            <div className="mt-8 p-8 bg-gradient-to-br from-charcoal-800 to-black rounded-2xl text-white">
              <div className="text-center">
                <p className="text-gold-400 font-semibold tracking-widest uppercase mb-2">
                  Your Estimate
                </p>
                <div className="text-4xl md:text-5xl font-bold mb-2">
                  £{lowEstimate.toLocaleString()} - £{highEstimate.toLocaleString()}
                </div>
                <p className="text-stone-400 mb-6">Based on {area.toFixed(1)} m² at London prices</p>

                <div className="grid grid-cols-2 gap-4 text-sm mb-8 max-w-sm mx-auto">
                  <div className="bg-white/10 rounded-xl p-4">
                    <div className="text-stone-400 text-xs">Area</div>
                    <div className="font-bold text-lg">{area.toFixed(1)} m²</div>
                  </div>
                  <div className="bg-white/10 rounded-xl p-4">
                    <div className="text-stone-400 text-xs">Base Type</div>
                    <div className="font-bold text-lg capitalize">
                      {baseType === "existing" ? "Overlay" : baseType === "overlay" ? "Prep" : "Full Excavation"}
                    </div>
                  </div>
                </div>

                <p className="text-stone-400 text-sm mb-6">
                  Final price depends on access, drainage & finish. Get an accurate quote with a free site visit.
                </p>

                <a
                  href="/contact"
                  className="inline-block px-10 py-4 bg-gold-500 hover:bg-gold-600 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105 text-lg"
                >
                  Get Your Free Quote
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Price Breakdown Info */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-white mb-2">Vuba</div>
            <div className="text-stone-400">Approved Installers</div>
          </div>
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-white mb-2">2-3 Days</div>
            <div className="text-stone-400">Typical installation time</div>
          </div>
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-white mb-2">10 Year</div>
            <div className="text-stone-400">Guarantee included</div>
          </div>
        </div>
      </div>
    </section>
  );
}
