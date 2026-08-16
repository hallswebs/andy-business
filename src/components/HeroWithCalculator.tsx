"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

// ---------------------------------------------------------------------------
//  PRICING — Andy, these are the only numbers you need to change.
//
//  Set against 2026 market rates for London, Surrey and Berkshire, where
//  installed resin-bound runs roughly £80-£135/m². These sit mid-band:
//  competitive without looking like a corner-cutter.
// ---------------------------------------------------------------------------

// Resin-bound over a new Vuba Mac (tarmac) base — the standard installation.
// With edging this lands at £100/m², so a 50m² drive quotes about £5,000 —
// squarely inside the £4,000-£6,000 that London and Surrey installers are
// quoting for that size in 2026.
const PRICE_TARMAC_BASE = 88;

// Resin-bound over a permeable concrete base. Costs more to lay, but water
// drains through the whole build-up rather than just the surface, so it is
// the cleaner answer on SuDS and worth the uplift.
const PRICE_PERMEABLE_BASE = 108;

// Edging, spread across the area. Installers charge roughly £25 per linear
// metre, and a typical drive needs about half a linear metre of edge per m².
const EDGING_PER_M2 = 12;

// How wide the quoted range is either side of the calculated figure.
const RANGE_LOW = 0.9;
const RANGE_HIGH = 1.15;

type BaseType = "tarmac" | "permeable";

export default function HeroWithCalculator() {
  const [showCalculator, setShowCalculator] = useState(false);
  const [length, setLength] = useState<string>("");
  const [width, setWidth] = useState<string>("");
  const [useCustomArea, setUseCustomArea] = useState(false);
  const [customArea, setCustomArea] = useState<string>("");
  const [showEstimate, setShowEstimate] = useState(false);
  const [baseType, setBaseType] = useState<BaseType>("tarmac");
  const [wantsEdging, setWantsEdging] = useState(true);

  const calculateArea = (): number => {
    if (useCustomArea) {
      return parseFloat(customArea) || 0;
    }
    const l = parseFloat(length) || 0;
    const w = parseFloat(width) || 0;
    return l * w;
  };

  const area = calculateArea();
  const ratePerM2 =
    (baseType === "permeable" ? PRICE_PERMEABLE_BASE : PRICE_TARMAC_BASE) +
    (wantsEdging ? EDGING_PER_M2 : 0);
  const totalEstimate = area * ratePerM2;
  const lowEstimate = Math.round(totalEstimate * RANGE_LOW);
  const highEstimate = Math.round(totalEstimate * RANGE_HIGH);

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
    setBaseType("tarmac");
    setWantsEdging(true);
  };

  const closeCalculator = () => {
    setShowCalculator(false);
    resetCalculator();
  };

  return (
    <section className="relative bg-charcoal-900">
      {/* Hero — Full Screen with Image Background */}
      <div className="relative w-full min-h-screen">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/Images/resin-bound-drives-in-plymouth.png')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/80" />

        {/* Centered Content Over Image */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pt-48">
          <Image
            src="/Images/logo plain.png"
            alt="Halls Landscape Construction"
            width={600}
            height={600}
            priority
            className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-[68%] w-[380px] sm:w-[470px] md:w-[575px] lg:w-[700px] h-auto object-contain drop-shadow-2xl z-0"
          />
          <h2 className="brand-name text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-8 leading-tight relative z-10">
            Halls Landscape<br className="sm:hidden" /> &amp; Construction
          </h2>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Excellence.<br className="hidden sm:block" /> Set in Stone.
          </h1>
          <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Premium resin driveways, bespoke landscaping, fencing &amp; artificial grass — transforming outdoor spaces across West London, Surrey &amp; Berkshire.
          </p>

          {/* Primary calls to action. Without these the calculator below can
              never be opened, and the hero gives the visitor nothing to do. */}
          <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-3 w-full max-w-md sm:max-w-none">
            <button
              onClick={() => setShowCalculator(true)}
              className="w-full sm:w-auto px-8 py-4 bg-gold-500 hover:bg-gold-400 text-black font-semibold rounded-full transition-all duration-300 hover:scale-[1.03] shadow-lg"
            >
              Get an Instant Price
            </button>
            <a
              href="tel:07760534801"
              className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white font-semibold rounded-full transition-all duration-300"
            >
              Call 07760 534801
            </a>
          </div>

        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2 animate-bounce">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      {/* Calculator Popup Modal */}
      {showCalculator && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-charcoal-900/80 backdrop-blur-sm"
            onClick={closeCalculator}
          />
          
          {/* Modal */}
          <div className="relative bg-charcoal-800 rounded-3xl shadow-2xl p-6 md:p-8 max-w-md w-full max-h-[90vh] overflow-y-auto border border-white/10">
            {/* Close Button */}
            <button
              onClick={closeCalculator}
              className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="text-center mb-6">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
                Get Your Instant Quote
              </h2>
              <p className="text-stone-400 text-sm">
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
                          ? "bg-gold-500 text-white"
                          : "bg-stone-100 text-stone-600"
                      }`}
                    >
                      Length × Width
                    </button>
                    <button
                      onClick={() => setUseCustomArea(true)}
                      className={`flex-1 py-2 px-3 rounded-lg font-medium text-sm transition-all ${
                        useCustomArea
                          ? "bg-gold-500 text-white"
                          : "bg-stone-100 text-stone-600"
                      }`}
                    >
                      Enter m²
                    </button>
                  </div>

                  {!useCustomArea ? (
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-medium text-stone-400 mb-1">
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
                          className="w-full px-3 py-3 bg-charcoal-900 border border-white/20 rounded-xl focus:ring-2 focus:ring-gold-500 focus:border-gold-500 text-base text-white placeholder-stone-600"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-stone-400 mb-1">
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
                          className="w-full px-3 py-3 bg-charcoal-900 border border-white/20 rounded-xl focus:ring-2 focus:ring-gold-500 focus:border-gold-500 text-base text-white placeholder-stone-600"
                        />
                      </div>
                    </div>
                  ) : (
                    <div>
                      <label className="block text-xs font-medium text-stone-400 mb-1">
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
                        className="w-full px-3 py-3 bg-charcoal-900 border border-white/20 rounded-xl focus:ring-2 focus:ring-gold-500 focus:border-gold-500 text-base text-white placeholder-stone-600"
                      />
                    </div>
                  )}

                  {area > 0 && (
                    <p className="mt-2 text-gold-600 font-semibold text-sm text-center">
                      Area: {area.toFixed(1)} m²
                    </p>
                  )}
                </div>

                {/* Base type */}
                <div className="mb-5">
                  <label className="block text-xs font-medium text-stone-400 mb-2">
                    What would you like underneath?
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setBaseType("tarmac")}
                      className={`py-3 px-3 rounded-xl text-left transition-all border ${
                        baseType === "tarmac"
                          ? "bg-gold-500/15 border-gold-500 text-white"
                          : "bg-charcoal-900 border-white/15 text-stone-400 hover:border-white/30"
                      }`}
                    >
                      <span className="block font-semibold text-sm">Vuba Mac</span>
                      <span className="block text-[11px] leading-tight mt-0.5 opacity-70">Tarmac base</span>
                    </button>
                    <button
                      onClick={() => setBaseType("permeable")}
                      className={`py-3 px-3 rounded-xl text-left transition-all border ${
                        baseType === "permeable"
                          ? "bg-gold-500/15 border-gold-500 text-white"
                          : "bg-charcoal-900 border-white/15 text-stone-400 hover:border-white/30"
                      }`}
                    >
                      <span className="block font-semibold text-sm">Permeable Concrete</span>
                      <span className="block text-[11px] leading-tight mt-0.5 opacity-70">Best for drainage</span>
                    </button>
                  </div>
                </div>

                {/* Edging */}
                <div className="mb-5">
                  <label className="block text-xs font-medium text-stone-400 mb-2">
                    Would you like edging?
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setWantsEdging(true)}
                      className={`py-3 rounded-xl font-semibold text-sm transition-all border ${
                        wantsEdging
                          ? "bg-gold-500/15 border-gold-500 text-white"
                          : "bg-charcoal-900 border-white/15 text-stone-400 hover:border-white/30"
                      }`}
                    >
                      Yes, please
                    </button>
                    <button
                      onClick={() => setWantsEdging(false)}
                      className={`py-3 rounded-xl font-semibold text-sm transition-all border ${
                        !wantsEdging
                          ? "bg-gold-500/15 border-gold-500 text-white"
                          : "bg-charcoal-900 border-white/15 text-stone-400 hover:border-white/30"
                      }`}
                    >
                      No thanks
                    </button>
                  </div>
                </div>

                {/* What's Included */}
                <div className="bg-charcoal-900/50 rounded-xl p-3 mb-5 text-xs text-stone-400 text-center">
                  <span className="font-semibold text-white">Includes:</span> Full excavation, sub-base,{" "}
                  {baseType === "permeable" ? "permeable concrete" : "Vuba Mac tarmac"}
                  {wantsEdging ? ", edging" : ""}, Vuba resin &amp; 10yr guarantee
                </div>

                {/* Calculate Button */}
                <button
                  onClick={handleCalculate}
                  disabled={area <= 0}
                  className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${
                    area > 0
                      ? "bg-gold-500 hover:bg-gold-400 text-black transform hover:scale-[1.02]"
                      : "bg-white/10 text-stone-600 cursor-not-allowed"
                  }`}
                >
                  Get My Quote
                </button>
              </>
            ) : (
              /* Results */
              <div className="text-center">
                <div className="bg-gradient-to-br from-charcoal-800 to-black rounded-2xl p-6 text-white mb-4">
                  <p className="text-gold-400 font-semibold text-sm uppercase tracking-wide mb-2">
                    Your Estimate
                  </p>
                  <div className="text-3xl md:text-4xl font-bold mb-2">
                    £{lowEstimate.toLocaleString()} - £{highEstimate.toLocaleString()}
                  </div>
                  <p className="text-stone-400 text-sm mb-4">
                    {area.toFixed(1)} m² on a{" "}
                    {baseType === "permeable" ? "permeable concrete" : "Vuba Mac tarmac"} base
                    {wantsEdging ? ", with edging" : ", no edging"}
                  </p>
                  <div className="bg-white/10 rounded-lg p-3 text-xs">
                    <p className="text-stone-300">
                      Includes excavation, sub-base,{" "}
                      {baseType === "permeable" ? "permeable concrete" : "Vuba Mac tarmac"}
                      {wantsEdging ? ", edging" : ""}, Vuba resin and our 10-year guarantee.
                    </p>
                  </div>
                </div>

                <p className="text-stone-500 text-xs mb-4">
                  Contact us now for your free, no-obligation quote.
                </p>

                <div className="space-y-2">
                  <Link
                    href="/contact"
                    className="block w-full py-3 bg-gold-500 hover:bg-gold-600 text-white font-semibold rounded-xl transition-all"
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
                    className="w-full py-2 text-stone-500 hover:text-gray-700 font-medium transition-all text-sm"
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
