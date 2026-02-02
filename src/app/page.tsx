import Link from "next/link";
import Image from "next/image";
import HeroWithCalculator from "@/components/HeroWithCalculator";
import DriveAnalyzer from "@/components/DriveAnalyzer";

const services = [
  {
    title: "Resin Driveways",
    description: "Transform your entrance with our premium resin-bound surfacing. Durable, stunning, and maintenance-free.",
    href: "/services/resin-driveways",
    icon: "🏠",
    image: "/Images/IMG_2494.jpeg",
  },
  {
    title: "Landscaping",
    description: "Complete garden design and renovation. From concept to creation, we bring your outdoor vision to life.",
    href: "/services/landscaping",
    icon: "🌳",
    image: "/Images/IMG_6030.jpeg",
  },
  {
    title: "Fencing & Decking",
    description: "Premium timber and composite solutions that define your space with elegance and durability.",
    href: "/services/fencing-decking",
    icon: "🪵",
    image: "/Images/IMG_5305.jpeg",
  },
  {
    title: "Artificial Grass",
    description: "Luxurious, realistic lawns that stay perfect year-round. No mowing, no watering, no fuss.",
    href: "/services/artificial-grass",
    icon: "🌿",
    image: "/Images/IMG_7236.jpeg",
  },
];

const stats = [
  { value: "500+", label: "Projects Completed" },
  { value: "10+", label: "Years Experience" },
  { value: "10yr", label: "Guarantee" },
  { value: "5★", label: "Google Rating" },
];

const processSteps = [
  {
    step: "01",
    title: "Free Consultation",
    description: "We visit your property, discuss your vision, and provide expert recommendations tailored to your space and budget.",
  },
  {
    step: "02",
    title: "Detailed Quote",
    description: "Receive a comprehensive, transparent quote with no hidden costs. We explain every aspect of the work.",
  },
  {
    step: "03",
    title: "Expert Installation",
    description: "Our skilled team completes the work to the highest standards, on time and with minimal disruption.",
  },
  {
    step: "04",
    title: "Aftercare & Guarantee",
    description: "We provide full aftercare support and a 10-year guarantee on all resin driveway installations.",
  },
];

const whyChooseUs = [
  {
    title: "Premium Materials Only",
    description: "We use UV-stable resins and naturally sourced aggregates for a finish that lasts decades.",
    icon: "✨",
  },
  {
    title: "Fully Insured",
    description: "Complete peace of mind with £5m public liability insurance and all work fully guaranteed.",
    icon: "🛡️",
  },
  {
    title: "No Subcontractors",
    description: "Our own skilled team completes every project, ensuring consistent quality and accountability.",
    icon: "👷",
  },
  {
    title: "Honest Pricing",
    description: "Transparent quotes with no hidden fees. The price we quote is the price you pay.",
    icon: "💷",
  },
];

const reviews = [
  {
    name: "James & Sarah M.",
    location: "Virginia Water",
    text: "Absolutely outstanding work on our driveway and front garden. The transformation exceeded all expectations. Professional from start to finish, would highly recommend to anyone!",
    rating: 5,
    project: "50m² Resin Driveway",
  },
  {
    name: "Richard H.",
    location: "Ascot",
    text: "From our initial conversation through to the finished result, our experience was absolutely first class. The team's attention to detail is remarkable. We had our driveway and patio done - both look stunning.",
    rating: 5,
    project: "Driveway & Patio",
  },
  {
    name: "Catherine L.",
    location: "Sunningdale",
    text: "We've had multiple landscapers quote us, but none matched the vision and quality that The Halls team delivered. Worth every penny and then some. Our neighbours are now booking them!",
    rating: 5,
    project: "Full Garden Renovation",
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

      {/* Trust Stats Bar */}
      <section className="bg-amber-500 py-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-black">{stat.value}</div>
                <div className="text-black/80 font-medium text-sm md:text-base">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Driveway Analyzer */}
      <DriveAnalyzer />

      {/* Services Section - With Images Like Top Sites */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-amber-600 font-semibold tracking-widest uppercase mb-3">What We Do</p>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              From concept to completion, we deliver exceptional outdoor transformations that enhance your property&apos;s value and your lifestyle.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service) => (
              <Link
                key={service.title}
                href={service.href}
                className="group relative h-80 rounded-2xl overflow-hidden"
              >
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <div className="text-4xl mb-3">{service.icon}</div>
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-amber-400 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-white/80 leading-relaxed mb-4">{service.description}</p>
                  <span className="text-amber-400 font-semibold inline-flex items-center gap-2 group-hover:gap-3 transition-all">
                    View Service <span>→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us - Trust Building */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-amber-600 font-semibold tracking-widest uppercase mb-3">Why Halls</p>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Why Choose Us</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We&apos;re not just contractors - we&apos;re craftsmen dedicated to transforming your outdoor space.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, i) => (
              <div key={i} className="text-center p-8 rounded-2xl bg-gray-50 hover:bg-amber-50 transition-colors duration-300">
                <div className="text-5xl mb-6">{item.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works - Process Section */}
      <section className="py-24 px-6 bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-amber-400 font-semibold tracking-widest uppercase mb-3">Our Process</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">How It Works</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              From first contact to finished project, we make the process simple and stress-free.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, i) => (
              <div key={i} className="relative">
                <div className="text-6xl font-bold text-amber-500/20 mb-4">{step.step}</div>
                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-gray-400 leading-relaxed">{step.description}</p>
                {i < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 right-0 w-1/2 h-0.5 bg-gradient-to-r from-amber-500/50 to-transparent"></div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-10 py-4 bg-amber-500 hover:bg-amber-400 text-black font-bold rounded-full transition-all duration-300 text-lg"
            >
              Start Your Project Today
            </Link>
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
              See the stunning before and after results of our recent projects across London and the South East.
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

          {/* Second row of portfolio images */}
          <div className="grid md:grid-cols-4 gap-4 mt-6">
            {[
              { image: "/Images/IMG_5454.jpeg" },
              { image: "/Images/IMG_6342.jpeg" },
              { image: "/Images/76c77a9f-0f5f-443c-aa66-78103c32ab4c.JPG" },
              { image: "/Images/789C7579-97AE-4BC1-862F-058DB01EC2CE.JPG" },
            ].map((project, i) => (
              <Link key={i} href="/portfolio" className="relative aspect-square rounded-xl overflow-hidden group cursor-pointer">
                <Image
                  src={project.image}
                  alt="Project gallery"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300"></div>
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

      {/* Reviews Section - Bigger Like The Resin Co */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-amber-400 font-semibold tracking-widest uppercase mb-3">Testimonials</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">What Our Clients Say</h2>
            <p className="text-xl text-gray-400">
              Don&apos;t just take our word for it - hear from our satisfied customers
            </p>
          </div>

          {/* Featured Review - Large */}
          <div className="mb-12 p-10 md:p-16 bg-gradient-to-br from-amber-500/10 to-transparent rounded-3xl border border-amber-500/20">
            <div className="max-w-4xl mx-auto text-center">
              <div className="text-amber-400 text-3xl mb-6">★★★★★</div>
              <p className="text-2xl md:text-3xl text-white leading-relaxed mb-8 font-light italic">
                &ldquo;From our initial conversation through to the finished result, our experience was absolutely first class. The team worked with real professionalism and the quality is outstanding. We couldn&apos;t be happier!&rdquo;
              </p>
              <div>
                <p className="text-white font-bold text-xl">Richard H.</p>
                <p className="text-amber-400">Ascot, Berkshire</p>
              </div>
            </div>
          </div>

          {/* Other Reviews */}
          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((review, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:border-amber-500/30 transition-colors">
                <div className="text-yellow-400 text-xl mb-4">★★★★★</div>
                <p className="text-white/90 text-lg leading-relaxed mb-6">&ldquo;{review.text}&rdquo;</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white font-semibold">{review.name}</p>
                    <p className="text-amber-400">{review.location}</p>
                  </div>
                  <span className="text-xs text-gray-500 bg-white/10 px-3 py-1 rounded-full">{review.project}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href="https://www.google.com/search?q=halls+landscape+construction+reviews"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 text-white/80 hover:text-white transition-colors text-lg"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              See All 47 Reviews on Google <span>→</span>
            </a>
          </div>
        </div>
      </section>

      {/* Areas Section with Map Visual */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-amber-600 font-semibold tracking-widest uppercase mb-3">Service Areas</p>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Areas We Cover</h2>
              <p className="text-xl text-gray-600 mb-8">
                Proudly serving homeowners across London and the South East. From central London to the home counties, we bring our expertise to your doorstep.
              </p>
              
              <div className="flex flex-wrap gap-3 mb-8">
                {areas.map((area) => (
                  <Link
                    key={area}
                    href={`/areas/${area.toLowerCase().replace(/ /g, "-")}`}
                    className="px-5 py-2 bg-white border border-gray-200 rounded-full hover:border-amber-500 hover:bg-amber-50 hover:text-amber-600 transition-all duration-300 font-medium text-sm"
                  >
                    {area}
                  </Link>
                ))}
              </div>

              <Link
                href="/areas"
                className="inline-flex items-center gap-2 text-amber-600 font-semibold hover:gap-3 transition-all"
              >
                View all 36+ areas we cover <span>→</span>
              </Link>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-amber-100 to-amber-50 rounded-3xl p-8 md:p-12">
                <div className="text-center">
                  <div className="text-6xl mb-6">📍</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Covering All of South England</h3>
                  <p className="text-gray-600 mb-6">Free site visits within our service area. No call-out charges.</p>
                  <div className="grid grid-cols-2 gap-4 text-left">
                    <div className="bg-white rounded-xl p-4">
                      <div className="font-bold text-gray-900">Central London</div>
                      <div className="text-sm text-gray-500">Chelsea, Hampstead, Fulham</div>
                    </div>
                    <div className="bg-white rounded-xl p-4">
                      <div className="font-bold text-gray-900">Surrey</div>
                      <div className="text-sm text-gray-500">Guildford, Woking, Esher</div>
                    </div>
                    <div className="bg-white rounded-xl p-4">
                      <div className="font-bold text-gray-900">Berkshire</div>
                      <div className="text-sm text-gray-500">Windsor, Ascot, Reading</div>
                    </div>
                    <div className="bg-white rounded-xl p-4">
                      <div className="font-bold text-gray-900">Kent & Essex</div>
                      <div className="text-sm text-gray-500">Bromley, Sevenoaks, Brentwood</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section - Strong Conversion Focus */}
      <section className="py-24 px-6 bg-gradient-to-br from-zinc-900 via-black to-zinc-900 relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-amber-500 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-500 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
        </div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-400 px-4 py-2 rounded-full text-sm font-medium mb-8">
            <span className="w-2 h-2 bg-amber-400 rounded-full animate-pulse"></span>
            Limited slots available for Spring 2026
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Ready to Transform<br />Your Outdoor Space?
          </h2>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Get in touch today for a free, no-obligation site visit and quote. We&apos;ll bring samples to show you the full range of options.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link
              href="/contact"
              className="px-10 py-5 bg-amber-500 hover:bg-amber-400 text-black font-bold rounded-full transition-all duration-300 transform hover:scale-105 text-lg shadow-lg shadow-amber-500/30"
            >
              Book Free Site Visit
            </Link>
            <a
              href="tel:07760534801"
              className="px-10 py-5 border-2 border-white/30 text-white hover:bg-white hover:text-black font-bold rounded-full transition-all duration-300 text-lg flex items-center justify-center gap-3"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              07760 534801
            </a>
          </div>
          
          {/* Trust indicators */}
          <div className="flex flex-wrap justify-center gap-8 text-gray-400 text-sm">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Free quotes
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              10-year guarantee
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Fully insured
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              No subcontractors
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
