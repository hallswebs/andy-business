import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Artificial Grass Windsor | Premium Artificial Lawns",
  description: "Transform your lawn with premium artificial grass. Perfect year-round with zero maintenance. Serving Windsor, Ascot, and surrounding areas.",
};

const benefits = [
  {
    title: "Always Perfect",
    description: "Enjoy a lush, green lawn 365 days a year. No brown patches, no mud, no bare spots—just perfect grass, always.",
  },
  {
    title: "Zero Maintenance",
    description: "Say goodbye to mowing, watering, feeding, and weeding. More time enjoying your garden, less time working on it.",
  },
  {
    title: "Pet & Child Friendly",
    description: "Our artificial grass is safe, durable, and easy to clean. Perfect for active families and four-legged friends.",
  },
  {
    title: "Long Lasting",
    description: "Premium UV-stable fibres maintain their colour and texture for 15-20 years, even in full sun.",
  },
  {
    title: "Excellent Drainage",
    description: "Our installation method ensures rapid drainage—no puddles, no mud, usable immediately after rain.",
  },
  {
    title: "Eco-Friendly Option",
    description: "No petrol mowers, no fertilisers, no pesticides, no wasted water. A surprisingly green choice.",
  },
];

const applications = [
  {
    title: "Front Gardens",
    description: "Create stunning kerb appeal with a pristine lawn that looks immaculate year-round.",
  },
  {
    title: "Back Gardens",
    description: "The perfect family lawn—soft, safe, and always ready for play.",
  },
  {
    title: "Roof Terraces",
    description: "Transform urban spaces with lightweight artificial grass installations.",
  },
  {
    title: "Pet Areas",
    description: "Durable, hygienic surfaces that handle even the most active dogs.",
  },
];

const products = [
  {
    name: "Natural 35",
    pile: "35mm",
    description: "Our most popular choice. Realistic appearance with a natural mix of greens and browns.",
    best: "Family gardens",
  },
  {
    name: "Luxury 40",
    pile: "40mm",
    description: "Dense, plush pile for a premium look and feel. The ultimate in luxury artificial grass.",
    best: "Premium installations",
  },
  {
    name: "Active 30",
    pile: "30mm",
    description: "Hardwearing and resilient. Designed for high-traffic areas and active use.",
    best: "Pets & play areas",
  },
];

export default function ArtificialGrassPage() {
  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero Section */}
      <section className="relative py-24 px-6 bg-gradient-to-br from-slate-900 via-emerald-900 to-slate-900">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-emerald-400 font-semibold tracking-widest uppercase mb-4">Our Services</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Artificial Grass
          </h1>
          <p className="text-xl text-gray-300 leading-relaxed mb-8">
            A perfect lawn, every day of the year. No mowing, no watering, no hassle—just beautiful green grass.
          </p>
          <Link
            href="/contact"
            className="inline-block px-10 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105 text-lg"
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
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                The Perfect Lawn, Without the Work
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed text-lg">
                <p>
                  Modern artificial grass is a far cry from the plastic pitches of old. Today&apos;s premium products are virtually indistinguishable from real grass, with natural colour variations, realistic textures, and a soft feel underfoot.
                </p>
                <p>
                  At Andy&apos;s Landscaping, we use only the highest quality artificial grass from leading manufacturers. Combined with our expert installation methods, we deliver lawns that look stunning and last for years.
                </p>
                <p>
                  Whether you&apos;re tired of mowing, battling with shady conditions, or simply want a low-maintenance solution, artificial grass could be the perfect choice for your garden.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] bg-gradient-to-br from-green-600 to-green-800 rounded-2xl flex items-center justify-center">
                <p className="text-green-200 text-lg">[Artificial Lawn Image]</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-emerald-600 font-semibold tracking-widest uppercase mb-3">Why Choose Artificial</p>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Benefits of Artificial Grass</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="bg-white p-8 rounded-2xl shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-emerald-600 font-semibold tracking-widest uppercase mb-3">Our Range</p>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Premium Grass Options</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We offer a carefully curated selection of premium artificial grass to suit every need and budget.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {products.map((product) => (
              <div key={product.name} className="border border-gray-200 rounded-2xl overflow-hidden">
                <div className="h-48 bg-gradient-to-br from-green-500 to-green-700 flex items-center justify-center">
                  <p className="text-green-100">[{product.name} Sample]</p>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bold text-gray-900">{product.name}</h3>
                    <span className="text-sm bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full">{product.pile}</span>
                  </div>
                  <p className="text-gray-600 mb-4">{product.description}</p>
                  <p className="text-sm text-gray-500"><strong>Best for:</strong> {product.best}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Applications Section */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-emerald-600 font-semibold tracking-widest uppercase mb-3">Applications</p>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Perfect For</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {applications.map((app) => (
              <div key={app.title} className="text-center p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{app.title}</h3>
                <p className="text-gray-600">{app.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-gradient-to-br from-gray-900 to-emerald-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready for the Perfect Lawn?
          </h2>
          <p className="text-xl text-gray-300 mb-10">
            Contact us today to discuss your artificial grass project and get a free quote.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="px-10 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105 text-lg"
            >
              Get a Free Quote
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
