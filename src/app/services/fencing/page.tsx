import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Premium Fencing London & South England | Halls Landscape Construction",
  description: "Expert fencing installation across London and the South of England. Premium timber, cedar, oak and composite fencing solutions. Free quotes available.",
};

const fencingOptions = [
  {
    title: "Western Red Cedar",
    description: "The premium choice. Naturally durable, beautifully warm, and ages gracefully to a silver grey if left untreated.",
  },
  {
    title: "Oak Fencing",
    description: "Traditional English oak posts and rails. Perfect for rural properties and paddocks.",
  },
  {
    title: "Composite Fencing",
    description: "Modern, low-maintenance fencing that won't rot, warp, or require painting. 25-year lifespan.",
  },
  {
    title: "Premium Softwood",
    description: "High-quality treated softwood panels and posts. Excellent value with proper maintenance.",
  },
];

const fencingStyles = [
  {
    title: "Contemporary Slatted",
    description: "Modern horizontal slat design for a sleek, contemporary look. Perfect for urban gardens.",
  },
  {
    title: "Traditional Closeboard",
    description: "Classic featheredge fencing providing complete privacy and a traditional appearance.",
  },
  {
    title: "Trellis Topped",
    description: "Combines privacy with light. Ideal for supporting climbing plants and roses.",
  },
  {
    title: "Post & Rail",
    description: "Open countryside fencing perfect for rural properties and equestrian use.",
  },
];

const features = [
  "Bespoke design and layout",
  "Premium materials only",
  "All groundwork included",
  "Matching gates available",
  "Concrete or timber posts",
  "Gravel boards included",
  "10-year structural guarantee",
  "Aftercare and maintenance advice",
];

export default function FencingPage() {
  return (
    <div className="min-h-screen bg-black pt-20">
      {/* Hero Section */}
      <section className="relative py-24 px-6 bg-gradient-to-br from-black via-zinc-900 to-black">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-amber-400 font-semibold tracking-widest uppercase mb-4">Our Services</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Premium Fencing
          </h1>
          <p className="text-xl text-gray-300 leading-relaxed mb-4">
            Define your space with quality fencing that provides security, privacy, and adds significant value to your property.
          </p>
          <p className="text-amber-400 font-medium mb-8">
            Serving London • Surrey • Berkshire • Kent • Essex • Hertfordshire
          </p>
          <Link
            href="/contact"
            className="inline-block px-10 py-4 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105 text-lg"
          >
            Get a Free Quote
          </Link>
        </div>
      </section>

      {/* Fencing Materials Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-amber-400 font-semibold tracking-widest uppercase mb-3">Materials</p>
              <h2 className="text-4xl font-bold text-white mb-6">
                Premium Fencing Materials
              </h2>
              <div className="space-y-4 text-gray-400 leading-relaxed text-lg mb-8">
                <p>
                  Quality fencing does more than mark boundaries—it provides security, privacy, and adds significant value to your property. We install only premium fencing materials, ensuring durability and lasting beauty.
                </p>
                <p>
                  From traditional country estate fencing to contemporary slatted screens, we design and install fencing that complements your property perfectly.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] bg-gradient-to-br from-amber-800 to-black rounded-2xl flex items-center justify-center">
                <p className="text-amber-300 text-lg">[Premium Fencing Image]</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
            {fencingOptions.map((option) => (
              <div key={option.title} className="bg-white/5 p-6 rounded-xl border border-white/10">
                <h3 className="text-lg font-bold text-white mb-2">{option.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{option.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fencing Styles Section */}
      <section className="py-24 px-6 bg-zinc-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-amber-400 font-semibold tracking-widest uppercase mb-3">Styles</p>
            <h2 className="text-4xl font-bold text-white mb-6">Fencing Styles</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              From contemporary slatted designs to traditional closeboard, we offer a wide range of styles to suit your property.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {fencingStyles.map((style) => (
              <div key={style.title} className="bg-white/5 p-6 rounded-xl border border-white/10">
                <h3 className="text-lg font-bold text-white mb-2">{style.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{style.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-amber-400 font-semibold tracking-widest uppercase mb-3">What&apos;s Included</p>
            <h2 className="text-4xl font-bold text-white mb-6">The Full Package</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {features.map((feature) => (
              <div key={feature} className="flex items-center gap-3 p-4 bg-white/5 rounded-xl border border-white/10">
                <span className="text-amber-400 text-xl">✓</span>
                <span className="text-gray-300 font-medium">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-gradient-to-br from-zinc-900 to-black">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Define Your Space?
          </h2>
          <p className="text-xl text-gray-300 mb-10">
            Contact us for a free consultation and quote on your fencing project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="px-10 py-4 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105 text-lg"
            >
              Get a Quote
            </Link>
            <Link
              href="/portfolio"
              className="px-10 py-4 border-2 border-white/30 text-white hover:bg-white/10 font-semibold rounded-full transition-all duration-300 text-lg"
            >
              View Our Work
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
