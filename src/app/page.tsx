import Link from "next/link";
import Image from "next/image";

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
    text: "We&apos;ve had multiple landscapers quote us, but none matched the vision and quality that The Halls team delivered. Worth every penny.",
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
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 md:pt-0">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-zinc-900 to-black"></div>
        <div className="absolute inset-0 bg-black/40"></div>
        
        {/* Hero Content */}
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto py-12">
          {/* Logo as Main Title */}
          <div className="mb-6">
            <Image
              src="/Images/logo.jpg"
              alt="Halls Landscape Construction"
              width={180}
              height={180}
              className="mx-auto rounded-full border-4 border-amber-500 shadow-2xl md:w-[220px] md:h-[220px]"
            />
          </div>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
            Halls Landscape Construction
          </h1>
          <p className="text-amber-400 text-lg md:text-2xl font-medium tracking-wide mb-6">
            Resin Bound Specialists & All Aspects of Landscaping
          </p>
          <p className="text-base md:text-xl text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed">
            Premium resin-bound driveways and landscaping for discerning homeowners across Windsor, Ascot, and the surrounding areas.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="px-8 md:px-10 py-4 bg-amber-500 hover:bg-amber-600 text-black font-semibold rounded-full transition-all duration-300 transform hover:scale-105 text-base md:text-lg"
            >
              Get a Free Quote
            </Link>
            <a
              href="https://wa.me/447557996465"
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-4 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105 text-lg inline-flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp Us
            </a>
          </div>
          
          {/* Social Links */}
          <div className="mt-8 flex justify-center gap-4">
            <a
              href="https://instagram.com/hallslandscapeconstruction"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-400 text-black font-medium rounded-full transition-all duration-300 transform hover:scale-105 text-sm"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63z"/>
              </svg>
              @hallslandscapeconstruction
            </a>
          </div>
          
          {/* Trust Badges */}
          <div className="mt-12 flex flex-wrap justify-center gap-6 items-center">
            <div className="flex items-center gap-2 text-white/80">
              <span className="text-yellow-400 text-2xl">★★★★★</span>
              <span>5.0 on Google</span>
            </div>
            <div className="text-white/60">|</div>
            <div className="text-amber-400 font-semibold">✓ Approved Vuba Installers</div>
            <div className="text-white/60">|</div>
            <div className="text-white/80">✓ Checkatrade Approved</div>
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
                className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <div className="text-5xl mb-6">{service.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-amber-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4">{service.description}</p>
                <span className="text-amber-600 font-semibold inline-flex items-center gap-2 group-hover:gap-3 transition-all">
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
