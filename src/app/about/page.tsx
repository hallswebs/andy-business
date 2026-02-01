import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Andy's Landscaping Windsor",
  description: "Learn about Andy's Landscaping - your trusted partner for premium landscaping, resin driveways, and outdoor transformations in Windsor and surrounding areas.",
};

const values = [
  {
    title: "Quality Craftsmanship",
    description: "We never cut corners. Every project is completed to the highest standards using premium materials and time-tested techniques.",
    icon: "⭐",
  },
  {
    title: "Attention to Detail",
    description: "From initial design to final finish, we obsess over the details that transform a good project into an exceptional one.",
    icon: "🔍",
  },
  {
    title: "Customer Focus",
    description: "Your vision is our priority. We listen, advise, and work collaboratively to exceed your expectations.",
    icon: "🤝",
  },
  {
    title: "Reliability",
    description: "We show up on time, communicate clearly, and deliver on our promises. No excuses, no surprises.",
    icon: "✓",
  },
];

const stats = [
  { number: "15+", label: "Years Experience" },
  { number: "500+", label: "Projects Completed" },
  { number: "100%", label: "Satisfaction Rate" },
  { number: "5.0", label: "Google Rating" },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero Section */}
      <section className="relative py-24 px-6 bg-gradient-to-br from-slate-900 via-emerald-900 to-slate-900">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-emerald-400 font-semibold tracking-widest uppercase mb-4">About Us</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Crafting Outdoor Excellence Since 2010
          </h1>
          <p className="text-xl text-gray-300 leading-relaxed">
            We&apos;re a family-run landscaping business dedicated to transforming outdoor spaces across Windsor and the Home Counties.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-emerald-600 font-semibold tracking-widest uppercase mb-3">Our Story</p>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Built on Passion, Driven by Excellence</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed text-lg">
                <p>
                  Andy&apos;s Landscaping began with a simple belief: that every home deserves an outdoor space that inspires. What started as a one-man operation has grown into a trusted team of skilled craftsmen, designers, and project managers.
                </p>
                <p>
                  Over the years, we&apos;ve had the privilege of transforming hundreds of gardens, driveways, and outdoor spaces across some of the most prestigious properties in Windsor, Ascot, Virginia Water, and beyond.
                </p>
                <p>
                  Our reputation is built on quality workmanship, honest pricing, and a genuine care for our clients. We treat every project—whether a small patio or a complete estate transformation—with the same dedication and attention to detail.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] bg-gradient-to-br from-emerald-800 to-emerald-900 rounded-2xl flex items-center justify-center">
                <p className="text-emerald-300 text-lg">[Team Photo Placeholder]</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-5xl font-bold text-emerald-600 mb-2">{stat.number}</p>
                <p className="text-gray-600 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-emerald-600 font-semibold tracking-widest uppercase mb-3">Our Values</p>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">What Sets Us Apart</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <div key={value.title} className="text-center p-8">
                <div className="text-5xl mb-6">{value.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Accreditations */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-emerald-600 font-semibold tracking-widest uppercase mb-6">Trusted & Accredited</p>
          <div className="flex flex-wrap justify-center gap-12 items-center">
            <div className="text-gray-400 text-lg font-medium">✓ Checkatrade Approved</div>
            <div className="text-gray-400 text-lg font-medium">✓ Marshalls Register</div>
            <div className="text-gray-400 text-lg font-medium">✓ Fully Insured</div>
            <div className="text-gray-400 text-lg font-medium">✓ 5 Star Google Rating</div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-gradient-to-br from-gray-900 to-emerald-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-gray-300 mb-10">
            Let&apos;s discuss your vision and create something extraordinary together.
          </p>
          <Link
            href="/contact"
            className="inline-block px-10 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105 text-lg"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}
