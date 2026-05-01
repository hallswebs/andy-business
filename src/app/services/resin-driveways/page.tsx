import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import ResinEstimateCalculator from "@/components/ResinEstimateCalculator";

export const metadata: Metadata = {
  title: "Resin Driveways London | Vuba Approved Installers | South England Specialists",
  description: "South England's premier resin driveway specialists. Approved Vuba installers serving London, Surrey, Berkshire, Kent, Essex & Hertfordshire. UV stable, SuDS compliant, 10-year guarantee. Free quotes.",
};

const benefits = [
  {
    title: "Stunning Aesthetics",
    description: "Choose from over 50 colour combinations to create a driveway that perfectly complements your property.",
  },
  {
    title: "Extremely Durable",
    description: "UV stable and resistant to cracking, our resin driveways are built to last 25+ years with minimal maintenance.",
  },
  {
    title: "Permeable Surface",
    description: "SUDS compliant permeable surfacing allows water to drain naturally, eliminating puddles and reducing flood risk.",
  },
  {
    title: "Low Maintenance",
    description: "No weeding, no re-sealing, no hassle. Just an occasional pressure wash to keep it looking pristine.",
  },
  {
    title: "Quick Installation",
    description: "Most driveways are completed in just 2-3 days with minimal disruption to your daily routine.",
  },
  {
    title: "10 Year Guarantee",
    description: "We stand behind our work with a comprehensive 10-year guarantee on all resin installations.",
  },
];

const process = [
  {
    step: 1,
    title: "Free Consultation",
    description: "We visit your property to assess the existing surface, discuss your vision, and provide a detailed quote.",
  },
  {
    step: 2,
    title: "Surface Preparation",
    description: "We prepare the base, ensuring proper drainage and a solid foundation for the resin application.",
  },
  {
    step: 3,
    title: "Resin Application",
    description: "Our skilled team hand-trowels the resin-bound aggregate to create a seamless, beautiful finish.",
  },
  {
    step: 4,
    title: "Final Inspection",
    description: "We conduct a thorough inspection and walkthrough to ensure you're completely satisfied with the result.",
  },
];

export default function ResinDrivewaysPage() {
  return (
    <div className="min-h-screen bg-black pt-20">
      {/* Hero Section */}
      <section className="relative py-24 px-6 bg-gradient-to-br from-black via-zinc-900 to-black">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block px-4 py-2 bg-amber-500/20 border border-amber-500/50 rounded-full mb-6">
            <span className="text-amber-400 font-semibold text-sm">✓ South England&apos;s Leading Resin Specialists</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Resin Bound Driveways
          </h1>
          <p className="text-xl text-gray-300 leading-relaxed mb-4">
            As approved Vuba installers, we use only the highest quality UV-stable resin systems to create stunning, long-lasting driveways across London and the South of England.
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

      {/* Intro Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-white mb-6">
                What is Resin Bound Paving?
              </h2>
              <div className="space-y-4 text-gray-400 leading-relaxed text-lg">
                <p>
                  Resin bound paving is a mixture of natural aggregate stones and clear UV-stable resin, hand-trowelled onto a prepared base to create a smooth, durable, and permeable surface. Unlike resin bonded (where stones sit on top of resin), resin bound fully encapsulates each stone, creating a strong, flexible, and incredibly long-lasting finish.
                </p>
                <p>
                  As <strong>approved Vuba resin installers</strong>, we exclusively use Vuba&apos;s premium UVR resin system – renowned across the industry for its exceptional UV stability, colour retention, and durability. Vuba resin won&apos;t yellow, crack, or degrade like inferior products.
                </p>
                <p>
                  The result? A beautiful, weed-resistant surface that allows rainwater to drain naturally (SuDS compliant), eliminating puddles and reducing flood risk to your property.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden relative">
                <Image
                  src="/Images/IMG_5305.jpeg"
                  alt="Premium Vuba resin driveway installation"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vuba Section */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-amber-400 font-semibold tracking-widest uppercase mb-4">Why Vuba?</p>
              <h2 className="text-4xl font-bold text-white mb-6">
                Premium Vuba Resin Systems
              </h2>
              <div className="space-y-4 text-gray-300 leading-relaxed text-lg">
                <p>
                  Vuba is one of the UK&apos;s leading manufacturers of resin bound surfacing systems. Their products are trusted by professionals nationwide for their superior quality and performance.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="text-amber-400 mt-1">✓</span>
                    <span><strong className="text-white">UV Stable Formula</strong> – Won&apos;t yellow or fade, even in direct sunlight</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-amber-400 mt-1">✓</span>
                    <span><strong className="text-white">BBA Certified</strong> – Independently tested and approved for quality</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-amber-400 mt-1">✓</span>
                    <span><strong className="text-white">15+ Year Lifespan</strong> – Exceptional durability with minimal maintenance</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-amber-400 mt-1">✓</span>
                    <span><strong className="text-white">50+ Colour Options</strong> – From natural stone to contemporary blends</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-amber-400 mt-1">✓</span>
                    <span><strong className="text-white">Fully Permeable</strong> – SuDS compliant, no planning permission required</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-amber-400 mt-1">✓</span>
                    <span><strong className="text-white">Weed & Frost Resistant</strong> – Low maintenance, year-round performance</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="bg-zinc-900 p-8 rounded-2xl border border-zinc-800">
              <div className="text-center mb-8">
                <div className="inline-block px-6 py-3 bg-amber-500 rounded-full mb-4">
                  <span className="text-black font-bold">Approved Installer</span>
                </div>
                <h3 className="text-2xl font-bold text-white">Vuba Resin Products</h3>
              </div>
              <div className="space-y-4">
                <div className="p-4 bg-black/50 rounded-xl">
                  <h4 className="text-white font-semibold mb-1">UVR Resin System</h4>
                  <p className="text-gray-400 text-sm">Premium UV-stable resin for maximum colour retention and durability.</p>
                </div>
                <div className="p-4 bg-black/50 rounded-xl">
                  <h4 className="text-white font-semibold mb-1">Natural Aggregates</h4>
                  <p className="text-gray-400 text-sm">Kiln-dried natural stones available in 50+ stunning colour blends.</p>
                </div>
                <div className="p-4 bg-black/50 rounded-xl">
                  <h4 className="text-white font-semibold mb-1">Complete System</h4>
                  <p className="text-gray-400 text-sm">Primers, edging, and accessories for a professional finish.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 px-6 bg-zinc-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-amber-400 font-semibold tracking-widest uppercase mb-3">Why Choose Resin</p>
            <h2 className="text-4xl font-bold text-white mb-6">Benefits of Resin Driveways</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="bg-white/5 p-8 rounded-2xl border border-white/10">
                <h3 className="text-xl font-bold text-white mb-3">{benefit.title}</h3>
                <p className="text-gray-400 leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Estimate Calculator Section */}
      <ResinEstimateCalculator />

      {/* Process Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-amber-400 font-semibold tracking-widest uppercase mb-3">Our Process</p>
            <h2 className="text-4xl font-bold text-white mb-6">How It Works</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 bg-amber-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-gray-400 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-gradient-to-br from-zinc-900 to-black">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready for Your New Driveway?
          </h2>
          <p className="text-xl text-gray-300 mb-10">
            Contact us today for a free site visit and detailed quote.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="px-10 py-4 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105 text-lg"
            >
              Book a Site Visit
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
