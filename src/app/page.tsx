import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";

const HeroWithCalculator = dynamic(() => import("@/components/HeroWithCalculator"), {
  ssr: true,
});

const DriveAnalyzer = dynamic(() => import("@/components/DriveAnalyzer"), {
  ssr: false,
  loading: () => <div className="py-24 bg-zinc-900 text-center text-white">Loading...</div>,
});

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
    title: "Fencing",
    description: "Premium timber and composite fencing solutions that define your space with elegance and durability.",
    href: "/services/fencing",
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
    text: "We&apos;ve had multiple landscapers quote us, but none matched the vision and quality that The Halls team delivered. Worth every penny.",
    rating: 5,
  },
];

const areas = [
  "London", "Surrey", "Berkshire", "Kent", "Essex", "Hertfordshire",
  "Richmond", "Kingston", "Wimbledon", "Chelsea", "Hampstead", "Fulham",
  "Windsor", "Ascot", "Guildford", "Woking", "Bromley", "Croydon"
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Quote Calculator */}
      <HeroWithCalculator />

      {/* AI Driveway Analyzer */}
      <DriveAnalyzer />

      {/* Services Section */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-amber-600 font-semibold tracking-widest uppercase mb-3">What We Do</p>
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
                className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full"
              >
                <div className="text-5xl mb-6">{service.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-amber-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4 flex-grow">{service.description}</p>
                <span className="text-amber-600 font-semibold inline-flex items-center gap-2 group-hover:gap-3 transition-all mt-auto">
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
            <p className="text-amber-600 font-semibold tracking-widest uppercase mb-3">Our Work</p>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Recent Transformations</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              See the stunning before and after results of our recent projects across Windsor and beyond.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { image: "/Images/IMG_2494.jpeg", category: "Resin Driveway", title: "Windsor Residence" },
              { image: "/Images/IMG_3290.jpeg", category: "Resin Driveway", title: "Sunningdale Estate" },
              { image: "/Images/IMG_4761.jpeg", category: "Resin Driveway", title: "Ascot Family Home" },
            ].map((project, i) => (
              <Link key={i} href="/portfolio" className="relative aspect-[4/3] rounded-2xl overflow-hidden group cursor-pointer">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-amber-400 text-sm uppercase tracking-wider mb-2">
                    {project.category}
                  </p>
                  <p className="text-xl font-semibold text-white">
                    {project.title}
                  </p>
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300"></div>
              </Link>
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
      <section className="py-24 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-amber-400 font-semibold tracking-widest uppercase mb-3">Testimonials</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">What Our Clients Say</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((review, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/10">
                <div className="text-yellow-400 text-xl mb-4">★★★★★</div>
                <p className="text-white/90 text-lg leading-relaxed mb-6">&ldquo;{review.text}&rdquo;</p>
                <div>
                  <p className="text-white font-semibold">{review.name}</p>
                  <p className="text-amber-400">{review.location}</p>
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
            <p className="text-amber-600 font-semibold tracking-widest uppercase mb-3">Service Areas</p>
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
                className="px-6 py-3 bg-white border border-gray-200 rounded-full hover:border-amber-500 hover:text-amber-600 transition-all duration-300 font-medium"
              >
                {area}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-gradient-to-br from-zinc-900 to-black">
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
              className="px-10 py-4 bg-amber-500 hover:bg-amber-600 text-black font-semibold rounded-full transition-all duration-300 transform hover:scale-105 text-lg"
            >
              Book a Site Visit
            </Link>
            <a
              href="tel:07760534801"
              className="px-10 py-4 border-2 border-white/30 text-white hover:bg-white/10 font-semibold rounded-full transition-all duration-300 text-lg"
            >
              Call: 07760 534801
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
