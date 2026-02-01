import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Landscaping Services Windsor | Garden Design & Construction",
  description: "Transform your garden with our expert landscaping services. From design to completion, we create stunning outdoor spaces across Windsor and surrounding areas.",
};

const services = [
  {
    title: "Garden Design",
    description: "Bespoke garden designs tailored to your lifestyle, property, and aspirations. From contemporary to traditional, we bring your vision to life.",
  },
  {
    title: "Patios & Paving",
    description: "Premium natural stone and porcelain paving installed to the highest standards. Indian sandstone, limestone, granite, and more.",
  },
  {
    title: "Planting Schemes",
    description: "Thoughtfully designed planting plans featuring mature specimens, seasonal interest, and year-round colour.",
  },
  {
    title: "Lawn Installation",
    description: "Premium turf installation or seeding for a lush, healthy lawn that enhances your outdoor space.",
  },
  {
    title: "Water Features",
    description: "From tranquil ponds to contemporary water walls, we create stunning water features that add life to your garden.",
  },
  {
    title: "Garden Lighting",
    description: "Professional outdoor lighting design and installation to extend your enjoyment into the evening hours.",
  },
];

const process = [
  {
    step: 1,
    title: "Initial Consultation",
    description: "We meet at your property to discuss your vision, assess the space, and understand your requirements and budget.",
  },
  {
    step: 2,
    title: "Design Phase",
    description: "Our designers create detailed plans and 3D visualisations so you can see your new garden before work begins.",
  },
  {
    step: 3,
    title: "Construction",
    description: "Our skilled team brings the design to life, keeping you informed throughout the build process.",
  },
  {
    step: 4,
    title: "Aftercare",
    description: "We provide comprehensive aftercare advice and optional maintenance packages to keep your garden thriving.",
  },
];

export default function LandscapingPage() {
  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero Section */}
      <section className="relative py-24 px-6 bg-gradient-to-br from-slate-900 via-emerald-900 to-slate-900">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-emerald-400 font-semibold tracking-widest uppercase mb-4">Our Services</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Landscaping
          </h1>
          <p className="text-xl text-gray-300 leading-relaxed mb-8">
            From concept to creation, we transform gardens into stunning outdoor living spaces that enhance your lifestyle and property value.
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
                Complete Garden Transformations
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed text-lg">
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
              <div className="aspect-[4/3] bg-gradient-to-br from-emerald-700 to-emerald-900 rounded-2xl flex items-center justify-center">
                <p className="text-emerald-300 text-lg">[Landscaping Project Image]</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-emerald-600 font-semibold tracking-widest uppercase mb-3">What We Offer</p>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Landscaping Services</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div key={service.title} className="bg-white p-8 rounded-2xl shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-emerald-600 font-semibold tracking-widest uppercase mb-3">Our Process</p>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">How We Work</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 bg-emerald-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-gradient-to-br from-gray-900 to-emerald-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Garden?
          </h2>
          <p className="text-xl text-gray-300 mb-10">
            Let&apos;s discuss your vision and create something extraordinary.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="px-10 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105 text-lg"
            >
              Book a Consultation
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
