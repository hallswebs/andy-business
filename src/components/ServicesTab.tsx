"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const services = [
  {
    name: "Resin Driveways",
    href: "/services/resin-driveways",
    tagline: "Premium Resin-Bound Surfacing",
    description:
      "Transform your entrance with our industry-leading resin-bound driveways. UV-stable, SuDS-compliant and maintenance-free, our installations combine stunning aesthetics with exceptional durability built to last decades.",
    bullets: [
      "Full excavation & sub-base preparation",
      "SuDS-compliant permeable surface",
      "10-year installation guarantee",
      "Wide range of aggregate colours",
      "Vuba approved installer",
    ],
    image: "/Images/IMG_2494.jpeg",
  },
  {
    name: "Landscaping",
    href: "/services/landscaping",
    tagline: "Complete Garden Design & Build",
    description:
      "From initial concept through to the finished garden, our expert landscaping team designs and builds stunning outdoor spaces that perfectly complement your property and lifestyle.",
    bullets: [
      "Bespoke garden design",
      "Patio & terrace construction",
      "Planting and soft landscaping",
      "Drainage solutions",
      "Full project management",
    ],
    image: "/Images/IMG_6030.jpeg",
  },
  {
    name: "Fencing & Decking",
    href: "/services/fencing-decking",
    tagline: "Premium Timber & Composite Solutions",
    description:
      "Define your outdoor space with beautifully crafted fencing and decking. We work with premium timber and modern composite materials to create boundaries and entertaining areas built to last.",
    bullets: [
      "Timber and composite decking",
      "Garden fencing & gates",
      "Trellis and screening",
      "Pergolas and structures",
      "Full treatment and finishing",
    ],
    image: "/Images/IMG_5305.jpeg",
  },
  {
    name: "Artificial Grass",
    href: "/services/artificial-grass",
    tagline: "Luxury Lawns. Zero Maintenance.",
    description:
      "Enjoy a perfect lawn 365 days a year with our premium artificial grass installations. Incredibly realistic, pet-friendly and requiring zero upkeep — no mowing, no watering, no fuss.",
    bullets: [
      "Realistic multi-tone grasses",
      "Full ground preparation & membrane",
      "Child and pet safe",
      "Drainage system installation",
      "10-year product guarantee",
    ],
    image: "/Images/IMG_7236.jpeg",
  },
];

export default function ServicesTab() {
  const [active, setActive] = useState(0);
  const service = services[active];

  return (
    <section className="py-24 px-6 bg-zinc-950">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-amber-400 font-semibold tracking-widest uppercase mb-3">
            What We Do
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Our Services
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            From concept to completion, we deliver exceptional outdoor
            transformations that enhance your property&apos;s value and your
            lifestyle.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-14">
          {services.map((s, i) => (
            <button
              key={s.name}
              onClick={() => setActive(i)}
              className={`px-6 py-3 rounded-full font-semibold text-sm transition-all duration-200 ${
                active === i
                  ? "bg-amber-500 text-black shadow-lg shadow-amber-500/30"
                  : "bg-white/5 text-gray-300 border border-white/10 hover:border-amber-500/40 hover:text-amber-400"
              }`}
            >
              {s.name}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-amber-400 font-semibold tracking-wider uppercase text-sm mb-3">
              {service.tagline}
            </p>
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
              {service.name}
            </h3>
            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              {service.description}
            </p>
            <ul className="space-y-3 mb-10">
              {service.bullets.map((b) => (
                <li key={b} className="flex items-center gap-3 text-gray-300">
                  <span className="w-5 h-5 rounded-full bg-amber-500/20 border border-amber-500 flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-3 h-3 text-amber-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={3}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </span>
                  {b}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-4">
              <Link
                href={service.href}
                className="inline-flex items-center gap-2 px-8 py-4 bg-amber-500 hover:bg-amber-400 text-black font-bold rounded-full transition-all duration-300"
              >
                Learn More <span>→</span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-full border border-white/10 hover:border-amber-500/40 transition-all duration-300"
              >
                Get a Quote
              </Link>
            </div>
          </div>

          <div className="relative h-80 lg:h-[480px] rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src={service.image}
              alt={service.name}
              fill
              className="object-cover transition-transform duration-700"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          </div>
        </div>

        <div className="text-center mt-14">
          <p className="text-gray-400 mb-4">
            With a commitment to quality and customer satisfaction, we are here
            to bring your vision to life.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-10 py-4 bg-amber-500 hover:bg-amber-400 text-black font-bold rounded-full transition-all duration-300 text-lg"
          >
            Get a Free Estimate
          </Link>
        </div>
      </div>
    </section>
  );
}
