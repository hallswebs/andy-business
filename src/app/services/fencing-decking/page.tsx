import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fencing & Decking Windsor | Premium Timber & Composite",
  description: "Expert fencing and decking installation using premium timber and composite materials. Transform your outdoor space with Halls Landscape Construction.",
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

const deckingOptions = [
  {
    title: "Composite Decking",
    description: "Premium composite boards that look like real wood but require zero maintenance. No splinters, no rot, no painting.",
  },
  {
    title: "Hardwood Decking",
    description: "Stunning tropical hardwoods like Ipe and Balau for a natural, luxurious finish.",
  },
  {
    title: "Cedar Decking",
    description: "Warm, aromatic Western Red Cedar that's naturally resistant to decay and insects.",
  },
  {
    title: "Millboard",
    description: "The ultimate in composite decking. Hand-moulded from real oak for unparalleled realism.",
  },
];

const features = [
  "Bespoke design and layout",
  "Premium materials only",
  "All groundwork included",
  "Integrated lighting options",
  "Balustrades and handrails",
  "Steps and multi-level designs",
  "10-year structural guarantee",
  "Aftercare and maintenance advice",
];

export default function FencingDeckingPage() {
  return (
    <div className="min-h-screen bg-charcoal-900 pt-20">
      {/* Hero Section */}
      <section className="relative py-24 px-6 bg-gradient-to-br from-black via-charcoal-800 to-black">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-gold-400 font-semibold tracking-widest uppercase mb-4">Our Services</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Fencing & Decking
          </h1>
          <p className="text-xl text-stone-300 leading-relaxed mb-8">
            Define your space with premium fencing and create stunning outdoor living areas with our bespoke decking solutions.
          </p>
          <Link
            href="/contact"
            className="inline-block px-10 py-4 bg-gold-500 hover:bg-gold-600 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105 text-lg"
          >
            Get a Free Quote
          </Link>
        </div>
      </section>

      {/* Fencing Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-gold-400 font-semibold tracking-widest uppercase mb-3">Fencing</p>
              <h2 className="text-4xl font-bold text-white mb-6">
                Premium Fencing Solutions
              </h2>
              <div className="space-y-4 text-stone-400 leading-relaxed text-lg mb-8">
                <p>
                  Quality fencing does more than mark boundaries—it provides security, privacy, and adds significant value to your property. We install only premium fencing materials, ensuring durability and lasting beauty.
                </p>
                <p>
                  From traditional country estate fencing to contemporary slatted screens, we design and install fencing that complements your property perfectly.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] bg-gradient-to-br from-charcoal-800 to-black rounded-2xl flex items-center justify-center">
                <p className="text-gold-300 text-lg">[Premium Fencing Image]</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
            {fencingOptions.map((option) => (
              <div key={option.title} className="bg-white/5 p-6 rounded-xl border border-white/10">
                <h3 className="text-lg font-bold text-white mb-2">{option.title}</h3>
                <p className="text-stone-400 text-sm leading-relaxed">{option.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Decking Section */}
      <section className="py-24 px-6 bg-charcoal-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="aspect-[4/3] bg-gradient-to-br from-zinc-700 to-black rounded-2xl flex items-center justify-center">
                <p className="text-gold-300 text-lg">[Composite Decking Image]</p>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <p className="text-gold-400 font-semibold tracking-widest uppercase mb-3">Decking</p>
              <h2 className="text-4xl font-bold text-white mb-6">
                Bespoke Decking Design
              </h2>
              <div className="space-y-4 text-stone-400 leading-relaxed text-lg mb-8">
                <p>
                  A well-designed deck extends your living space outdoors, creating the perfect area for entertaining, relaxing, and enjoying your garden. We specialise in creating bespoke decking solutions that maximise your outdoor space.
                </p>
                <p>
                  Whether you prefer the warmth of natural hardwood or the practicality of premium composite, we&apos;ll help you choose the perfect material and design for your lifestyle.
                </p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
            {deckingOptions.map((option) => (
              <div key={option.title} className="bg-white/5 p-6 rounded-xl border border-white/10">
                <h3 className="text-lg font-bold text-white mb-2">{option.title}</h3>
                <p className="text-stone-400 text-sm leading-relaxed">{option.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-gold-400 font-semibold tracking-widest uppercase mb-3">What&apos;s Included</p>
            <h2 className="text-4xl font-bold text-white mb-6">The Full Package</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {features.map((feature) => (
              <div key={feature} className="flex items-center gap-3 p-4 bg-white/5 rounded-xl border border-white/10">
                <span className="text-gold-400 text-xl">✓</span>
                <span className="text-stone-300 font-medium">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-gradient-to-br from-charcoal-800 to-black">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Define Your Space?
          </h2>
          <p className="text-xl text-stone-300 mb-10">
            Contact us for a free consultation and quote on your fencing or decking project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="px-10 py-4 bg-gold-500 hover:bg-gold-600 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105 text-lg"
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
