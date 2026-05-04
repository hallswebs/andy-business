import type { Metadata } from "next";
import PortfolioCarousel from "@/components/PortfolioCarousel";

export const metadata: Metadata = {
  title: "Portfolio | Halls Landscape Construction Windsor",
  description: "Browse our portfolio of stunning landscaping transformations, resin driveways, and outdoor projects across Windsor, Ascot, and the surrounding areas.",
};

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-charcoal-900 pt-20">
      <section className="relative py-24 px-6 bg-gradient-to-br from-black via-charcoal-800 to-black">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-gold-400 font-semibold tracking-widest uppercase mb-4">Our Work</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Recent Transformations
          </h1>
          <p className="text-xl text-stone-300 leading-relaxed">
            Browse our stunning installations across Windsor and surrounding areas.
          </p>
        </div>
      </section>
      <PortfolioCarousel />
    </div>
  );
}
