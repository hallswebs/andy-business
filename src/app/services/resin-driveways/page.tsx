import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resin Driveways London | Vuba Approved Installers | South England Specialists",
  description: "South England's premier resin driveway specialists. Approved Vuba installers serving London, Surrey, Berkshire, Kent, Essex & Hertfordshire. UV stable, SuDS compliant, 10-year guarantee. Free quotes.",
};

export default function ResinDrivewaysPage() {
  return (
    <div className="min-h-screen bg-charcoal-900 pt-20">
      {/* Hero Section */}
      <section className="relative py-24 px-6 bg-gradient-to-br from-black via-charcoal-800 to-black">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block px-4 py-2 bg-gold-500/20 border border-gold-500/50 rounded-full mb-6">
            <span className="text-gold-400 font-semibold text-sm">✓ South England&apos;s Leading Resin Specialists</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Resin Bound Driveways
          </h1>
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
              <div className="space-y-4 text-stone-400 leading-relaxed text-lg">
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
                  src="/Images/image00007.jpeg"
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
              <p className="text-gold-400 font-semibold tracking-widest uppercase mb-4">Why Vuba?</p>
              <h2 className="text-4xl font-bold text-white mb-6">
                Premium Vuba Resin Systems
              </h2>
              <div className="space-y-4 text-stone-300 leading-relaxed text-lg">
                <p>
                  Vuba is one of the UK&apos;s leading manufacturers of resin bound surfacing systems. Their products are trusted by professionals nationwide for their superior quality and performance.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="text-gold-400 mt-1">✓</span>
                    <span><strong className="text-white">UV Stable Formula</strong> – Won&apos;t yellow or fade, even in direct sunlight</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gold-400 mt-1">✓</span>
                    <span><strong className="text-white">BBA Certified</strong> – Independently tested and approved for quality</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gold-400 mt-1">✓</span>
                    <span><strong className="text-white">15+ Year Lifespan</strong> – Exceptional durability with minimal maintenance</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gold-400 mt-1">✓</span>
                    <span><strong className="text-white">50+ Colour Options</strong> – From natural stone to contemporary blends</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gold-400 mt-1">✓</span>
                    <span><strong className="text-white">Fully Permeable</strong> – SuDS compliant, no planning permission required</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gold-400 mt-1">✓</span>
                    <span><strong className="text-white">Weed & Frost Resistant</strong> – Low maintenance, year-round performance</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="bg-charcoal-800 p-8 rounded-2xl border border-charcoal-800">
              <div className="text-center mb-8">
                <div className="relative w-48 h-48 mx-auto mb-4">
                  <Image
                    src="/Images/Vuba_Surface_Logo_png_no_back-01_db9a4c0c-abbc-42d6-a16a-48e8aa905be9.webp"
                    alt="Vuba Surfaces Approved Installer"
                    fill
                    className="object-contain"
                  />
                </div>
                <h3 className="text-2xl font-bold text-white">Vuba Resin Products</h3>
              </div>
              <div className="space-y-4">
                <div className="p-4 bg-charcoal-900/50 rounded-xl">
                  <h4 className="text-white font-semibold mb-1">UVR Resin System</h4>
                  <p className="text-stone-400 text-sm">Premium UV-stable resin for maximum colour retention and durability.</p>
                </div>
                <div className="p-4 bg-charcoal-900/50 rounded-xl">
                  <h4 className="text-white font-semibold mb-1">Natural Aggregates</h4>
                  <p className="text-stone-400 text-sm">Kiln-dried natural stones available in 50+ stunning colour blends.</p>
                </div>
                <div className="p-4 bg-charcoal-900/50 rounded-xl">
                  <h4 className="text-white font-semibold mb-1">Complete System</h4>
                  <p className="text-stone-400 text-sm">Primers, edging, and accessories for a professional finish.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>




    </div>
  );
}
