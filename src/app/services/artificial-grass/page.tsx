import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Artificial Grass Windsor | Premium Artificial Lawns",
  description: "Transform your lawn with premium artificial grass. Perfect year-round with zero maintenance. Serving Windsor, Ascot, and surrounding areas.",
};

export default function ArtificialGrassPage() {
  return (
    <div className="min-h-screen bg-charcoal-900 pt-20">
      {/* Hero Section */}
      <section className="relative py-24 px-6 bg-gradient-to-br from-black via-charcoal-800 to-black">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block px-4 py-2 bg-gold-500/20 border border-gold-500/50 rounded-full mb-6">
            <span className="text-gold-400 font-semibold text-sm">✓ Premium Artificial Lawn Specialists</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Artificial Grass
          </h1>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-white mb-6">
                The Perfect Lawn, Without the Work
              </h2>
              <div className="space-y-4 text-stone-400 leading-relaxed text-lg">
                <p>
                  Modern artificial grass is a far cry from the plastic pitches of old. Today&apos;s premium products are virtually indistinguishable from real grass, with natural colour variations, realistic textures, and a soft feel underfoot.
                </p>
                <p>
                  At Halls Landscape Construction, we use only the highest quality artificial grass from leading manufacturers. Combined with our expert installation methods, we deliver lawns that look stunning and last for years.
                </p>
                <p>
                  Whether you&apos;re tired of mowing, battling with shady conditions, or simply want a low-maintenance solution, artificial grass could be the perfect choice for your garden.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden relative">
                <Image
                  src="/Images/IMG_5454.jpeg"
                  alt="Premium artificial grass installation by Halls Landscape"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
