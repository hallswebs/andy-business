import Link from "next/link";

const services = [
  {
    title: "Resin Driveways",
    description: "Transform your entrance with our premium resin-bound surfacing. Durable, stunning, and maintenance-free.",
    href: "/services/resin-driveways",
    icon: "🏠",
  },
  {
    title: "Landscaping",
    description: "Complete garden design and renovation. From concept to creation, we bring your outdoor vision to life.",
    href: "/services/landscaping",
    icon: "🌳",
  },
  {
    title: "Fencing & Decking",
    description: "Premium timber and composite solutions that define your space with elegance and durability.",
    href: "/services/fencing-decking",
    icon: "🪵",
  },
  {
    title: "Artificial Grass",
    description: "Luxurious, realistic lawns that stay perfect year-round. No mowing, no watering, no fuss.",
    href: "/services/artificial-grass",
    icon: "🌿",
  },
];

const reviews = [
  {
    name: "James & Sarah M.",
    location: "Virginia Water",
    text: "Absolutely outstanding work on our driveway and front garden. The transformation exceeded all expectations. Highly recommend!",
    rating: 5,
  },
  {
    name: "Richard H.",
    location: "Ascot",
    text: "Professional from start to finish. The team&apos;s attention to detail is remarkable. Our garden has never looked better.",
    rating: 5,
  },
  {
    name: "Catherine L.",
    location: "Sunningdale",
    text: "We&apos;ve had multiple landscapers quote us, but none matched the vision and quality that Andy&apos;s team delivered. Worth every penny.",
    rating: 5,
  },
];

const areas = [
  "Windsor", "Ascot", "Sunningdale", "Virginia Water", "Eton",
  "Bray", "Englefield Green", "Datchet", "Holyport", "Maidenhead"
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-emerald-900 to-slate-900"></div>
        <div className="absolute inset-0 bg-black/40"></div>
        
        {/* Hero Content */}
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <p className="text-emerald-400 text-lg md:text-xl font-medium tracking-widest uppercase mb-4">
            Premium Landscaping Services
          </p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Transform Your Outdoor Space
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed">
            Bespoke landscaping, resin driveways, and outdoor transformations for discerning homeowners across Windsor and the surrounding areas.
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
          
          {/* Trust Badges */}
          <div className="mt-16 flex flex-wrap justify-center gap-8 items-center">
            <div className="flex items-center gap-2 text-white/80">
              <span className="text-yellow-400 text-2xl">★★★★★</span>
              <span>5.0 on Google</span>
            </div>
            <div className="text-white/60">|</div>
            <div className="text-white/80">✓ Checkatrade Approved</div>
            <div className="text-white/60">|</div>
            <div className="text-white/80">✓ Marshalls Register</div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-8 h-12 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-white/60 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-emerald-600 font-semibold tracking-widest uppercase mb-3">What We Do</p>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              From concept to completion, we deliver exceptional outdoor transformations that enhance your property&apos;s value and your lifestyle.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service) => (
              <Link
                key={service.title}
                href={service.href}
                className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <div className="text-5xl mb-6">{service.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-emerald-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4">{service.description}</p>
                <span className="text-emerald-600 font-semibold inline-flex items-center gap-2 group-hover:gap-3 transition-all">
                  Learn More <span>→</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Preview */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-emerald-600 font-semibold tracking-widest uppercase mb-3">Our Work</p>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Recent Transformations</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              See the stunning before and after results of our recent projects across Windsor and beyond.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="relative aspect-[4/3] bg-gradient-to-br from-emerald-800 to-emerald-900 rounded-2xl overflow-hidden group cursor-pointer">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white p-6">
                    <p className="text-emerald-300 text-sm uppercase tracking-wider mb-2">
                      {i === 1 ? "Resin Driveway" : i === 2 ? "Garden Landscaping" : "Artificial Lawn"}
                    </p>
                    <p className="text-xl font-semibold">
                      {i === 1 ? "Virginia Water Estate" : i === 2 ? "Sunningdale Residence" : "Ascot Family Home"}
                    </p>
                  </div>
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300"></div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gray-900 hover:bg-gray-800 text-white font-semibold rounded-full transition-all duration-300"
            >
              View Full Portfolio <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-24 px-6 bg-emerald-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-emerald-400 font-semibold tracking-widest uppercase mb-3">Testimonials</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">What Our Clients Say</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((review, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/10">
                <div className="text-yellow-400 text-xl mb-4">★★★★★</div>
                <p className="text-white/90 text-lg leading-relaxed mb-6">&ldquo;{review.text}&rdquo;</p>
                <div>
                  <p className="text-white font-semibold">{review.name}</p>
                  <p className="text-emerald-400">{review.location}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href="https://www.google.com/maps"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors"
            >
              See all reviews on Google <span>→</span>
            </a>
          </div>
        </div>
      </section>

      {/* Areas Section */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-emerald-600 font-semibold tracking-widest uppercase mb-3">Service Areas</p>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Areas We Cover</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Proudly serving Windsor and the surrounding prestigious communities.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {areas.map((area) => (
              <Link
                key={area}
                href={`/areas/${area.toLowerCase().replace(/ /g, "-")}`}
                className="px-6 py-3 bg-white border border-gray-200 rounded-full hover:border-emerald-600 hover:text-emerald-600 transition-all duration-300 font-medium"
              >
                {area}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-gradient-to-br from-gray-900 to-emerald-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Outdoor Space?
          </h2>
          <p className="text-xl text-gray-300 mb-10">
            Get in touch today for a free, no-obligation consultation and quote.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="px-10 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105 text-lg"
            >
              Book a Site Visit
            </Link>
            <a
              href="tel:01234567890"
              className="px-10 py-4 border-2 border-white/30 text-white hover:bg-white/10 font-semibold rounded-full transition-all duration-300 text-lg"
            >
              Call: 01234 567 890
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
