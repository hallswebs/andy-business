import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Landscaping Services Windsor | Garden Design & Construction",
  description: "Transform your garden with our expert landscaping services. From design to completion, we create stunning outdoor spaces across Windsor and surrounding areas.",
};

export default function LandscapingPage() {
  return (
    <div className="min-h-screen bg-charcoal-900 pt-20">
      {/* Hero Section */}
      <section className="relative py-24 px-6 bg-gradient-to-br from-black via-charcoal-800 to-black">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block px-4 py-2 bg-gold-500/20 border border-gold-500/50 rounded-full mb-6">
            <span className="text-gold-400 font-semibold text-sm">✓ Premium Garden Design &amp; Construction</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Landscaping
          </h1>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-white mb-6">
                Complete Garden Transformations
              </h2>
              <div className="space-y-4 text-stone-400 leading-relaxed text-lg">
                <p>
                  Your garden should be an extension of your home—a space for relaxation, entertainment, and enjoyment. Whether you dream of a contemporary outdoor room, a traditional English garden, or a family-friendly space, we have the expertise to make it happen.
                </p>
                <p>
                  Our team combines creative design with expert craftsmanship to deliver landscaping projects that exceed expectations. We work with premium materials and proven techniques to ensure lasting quality and beauty.
                </p>
                <p>
                  From small courtyard gardens to expansive estate grounds, no project is too large or too small for our dedicated team.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden relative">
                <Image
                  src="/Images/AFAAC907-5120-477E-A856-DD22ECB499F8.JPG"
                  alt="Landscaping project by Halls Landscape"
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
