import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Premium Fencing in West London, Surrey & Berkshire | Halls Landscape Construction",
  description: "Expert fencing installation across London and the South of England. Premium timber, cedar, oak and composite fencing solutions. Free quotes available.",
};

export default function FencingPage() {
  return (
    <div className="min-h-screen bg-charcoal-900 pt-20">
      {/* Hero Section */}
      <section className="relative py-24 px-6 bg-gradient-to-br from-black via-charcoal-800 to-black">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block px-4 py-2 bg-gold-500/20 border border-gold-500/50 rounded-full mb-6">
            <span className="text-gold-400 font-semibold text-sm">✓ Premium Timber, Cedar &amp; Composite Fencing</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Premium Fencing
          </h1>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-white mb-6">
                Premium Fencing Materials
              </h2>
              <div className="space-y-4 text-stone-400 leading-relaxed text-lg">
                <p>
                  Quality fencing does more than mark boundaries — it provides security, privacy, and adds significant value to your property. We install only premium fencing materials, ensuring durability and lasting beauty.
                </p>
                <p>
                  From traditional country estate fencing to contemporary slatted screens, we design and install fencing that complements your property perfectly.
                </p>
                <p>
                  We work with western red cedar, oak, composite, and premium softwood — every installation built to last with full groundwork included.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden relative">
                <Image
                  src="/Images/76c77a9f-0f5f-443c-aa66-78103c32ab4c.JPG"
                  alt="Premium fencing installation by Halls Landscape"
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
