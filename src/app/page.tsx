import Link from "next/link";
import Image from "next/image";
import HeroWithCalculator from "@/components/HeroWithCalculator";
import ServicesTab from "@/components/ServicesTab";

const stats = [
  { value: "500+", label: "Projects Completed" },
  { value: "10+", label: "Years Experience" },
  { value: "10yr", label: "Guarantee" },
  { value: "5★", label: "Google Rating" },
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
  "Windsor", "Ascot", "Guildford", "Woking", "Bromley", "Croydon",
];

export default function Home() {
  return (
    <div className="min-h-screen bg-black">
      {/* 1. HERO — Full screen */}
      <HeroWithCalculator />

      {/* 2. STATS BAR */}
      <section className="bg-zinc-900 py-8 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-amber-400">{stat.value}</div>
                <div className="text-gray-400 font-medium text-sm md:text-base">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. QUALITY STATEMENT */}
      <section className="py-20 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-amber-400 font-semibold tracking-widest uppercase mb-3">Excellence in Every Project</p>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                Quality Landscapes Are What We Do
              </h2>
              <p className="text-gray-400 text-xl leading-relaxed mb-8">
                Every project we take on is treated with the same dedication to craftsmanship,
                whether it&apos;s a driveway for a family home or a full garden renovation for a luxury property.
              </p>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 px-8 py-4 bg-amber-500 hover:bg-amber-400 text-black font-bold rounded-full transition-all duration-300"
              >
                See Our Work <span>→</span>
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                "/Images/IMG_2494.jpeg",
                "/Images/IMG_3290.jpeg",
                "/Images/IMG_5305.jpeg",
                "/Images/IMG_6030.jpeg",
              ].map((src, i) => (
                <div key={i} className="relative aspect-square rounded-2xl overflow-hidden">
                  <Image
                    src={src}
                    alt="Halls Landscape project"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. ABOUT */}
      <section className="py-20 px-6 bg-zinc-900 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative h-80 lg:h-[520px] rounded-3xl overflow-hidden order-2 lg:order-1">
              <Image
                src="/Images/AFAAC907-5120-477E-A856-DD22ECB499F8.JPG"
                alt="Halls Landscape Construction team at work"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 bg-black/70 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
                <div className="flex items-center gap-3">
                  <Image src="/Images/logo.jpg" alt="Halls Landscape" width={48} height={48} className="rounded-full" />
                  <div>
                    <p className="text-white font-bold">Halls Landscape Construction</p>
                    <p className="text-amber-400 text-sm">Serving South England since 2014</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <p className="text-amber-400 font-semibold tracking-widest uppercase mb-3">About Our Company</p>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Your Local Landscape Experts</h2>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                As a small business with over 10 years of experience, Halls Landscape Construction was built on
                a passion for transforming outdoor spaces. Specialising in premium resin driveways and bespoke
                garden design, our team brings creativity and craftsmanship to every project.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed mb-8">
                From luxury homes in Surrey and Berkshire to family gardens across London, we&apos;ve built a
                reputation for meticulous attention to detail, transparent pricing, and results that truly exceed
                expectations. Every project is carried out by our own skilled team — no subcontractors.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { value: "500+", label: "Projects Delivered" },
                  { value: "10yr", label: "Resin Guarantee" },
                  { value: "5★", label: "Google Reviews" },
                  { value: "£5m", label: "Public Liability" },
                ].map((item, i) => (
                  <div key={i} className="bg-white/5 rounded-xl p-4 border border-white/10">
                    <div className="text-2xl font-bold text-amber-400">{item.value}</div>
                    <div className="text-gray-400 text-sm">{item.label}</div>
                  </div>
                ))}
              </div>
              <Link href="/about" className="inline-flex items-center gap-2 text-amber-400 font-semibold hover:gap-3 transition-all">
                More About Us <span>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SERVICES — Tabbed */}
      <ServicesTab />

      {/* 6. WHY CHOOSE US */}
      <section className="py-24 px-6 bg-black border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-amber-400 font-semibold tracking-widest uppercase mb-3">Why Halls</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Why Choose Us</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              We&apos;re not just contractors — we&apos;re craftsmen dedicated to transforming your outdoor space.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, i) => (
              <div key={i} className="text-center p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-amber-500/30 transition-colors duration-300">
                <div className="text-5xl mb-6">{item.icon}</div>
                <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-gray-400">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. HOW IT WORKS */}
      <section className="py-24 px-6 bg-zinc-950">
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
            <Link href="/contact" className="inline-flex items-center gap-2 px-10 py-4 bg-amber-500 hover:bg-amber-400 text-black font-bold rounded-full transition-all duration-300 text-lg">
              Start Your Project Today
            </Link>
          </div>
        </div>
      </section>

      {/* 8. PORTFOLIO PREVIEW */}
      <section className="py-24 px-6 bg-black border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-amber-400 font-semibold tracking-widest uppercase mb-3">Our Work</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Recent Transformations</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              See the stunning results of our recent projects across London and the South East.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { image: "/Images/IMG_2494.jpeg", category: "Resin Driveway", title: "Windsor Residence" },
              { image: "/Images/IMG_3290.jpeg", category: "Resin Driveway", title: "Sunningdale Estate" },
              { image: "/Images/IMG_4761.jpeg", category: "Resin Driveway", title: "Ascot Family Home" },
            ].map((project, i) => (
              <Link key={i} href="/portfolio" className="relative aspect-[4/3] rounded-2xl overflow-hidden group cursor-pointer">
                <Image src={project.image} alt={project.title} fill className="object-cover transition-transform duration-500 group-hover:scale-110" sizes="(max-width: 768px) 100vw, 33vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-amber-400 text-sm uppercase tracking-wider mb-2">{project.category}</p>
                  <p className="text-xl font-semibold text-white">{project.title}</p>
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300"></div>
              </Link>
            ))}
          </div>
          <div className="grid md:grid-cols-4 gap-4 mt-6">
            {[
              { image: "/Images/IMG_5454.jpeg" },
              { image: "/Images/IMG_6342.jpeg" },
              { image: "/Images/76c77a9f-0f5f-443c-aa66-78103c32ab4c.JPG" },
              { image: "/Images/789C7579-97AE-4BC1-862F-058DB01EC2CE.JPG" },
            ].map((project, i) => (
              <Link key={i} href="/portfolio" className="relative aspect-square rounded-xl overflow-hidden group cursor-pointer">
                <Image src={project.image} alt="Project gallery" fill className="object-cover transition-transform duration-500 group-hover:scale-110" sizes="(max-width: 768px) 50vw, 25vw" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300"></div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/portfolio" className="inline-flex items-center gap-2 px-8 py-4 bg-amber-500 hover:bg-amber-400 text-black font-semibold rounded-full transition-all duration-300">
              View Full Portfolio <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 9. TESTIMONIALS */}
      <section className="py-24 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-amber-400 font-semibold tracking-widest uppercase mb-3">Testimonials</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">But Don&apos;t Take Our Word For It.</h2>
            <p className="text-xl text-gray-400">Here&apos;s What Our Customers Say</p>
          </div>
          <div className="mb-12 p-10 md:p-16 bg-gradient-to-br from-amber-500/10 to-transparent rounded-3xl border border-amber-500/20">
            <div className="max-w-4xl mx-auto text-center">
              <div className="text-amber-400 text-3xl mb-6">★★★★★</div>
              <p className="text-2xl md:text-3xl text-white leading-relaxed mb-8 font-light italic">
                &ldquo;From our initial conversation through to the finished result, our experience was absolutely first class.
                The team worked with real professionalism and the quality is outstanding. We couldn&apos;t be happier!&rdquo;
              </p>
              <div>
                <p className="text-white font-bold text-xl">Richard H.</p>
                <p className="text-amber-400">Ascot, Berkshire</p>
              </div>
            </div>
          </div>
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
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              See All Reviews on Google <span>→</span>
            </a>
          </div>
        </div>
      </section>

      {/* 10. AREAS */}
      <section className="py-24 px-6 bg-black border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-amber-400 font-semibold tracking-widest uppercase mb-3">Service Areas</p>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Areas We Cover</h2>
              <p className="text-xl text-gray-400 mb-8">
                Proudly serving homeowners across London and the South East. From central London to the home counties,
                we bring our expertise to your doorstep.
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                {areas.map((area) => (
                  <Link
                    key={area}
                    href={`/areas/${area.toLowerCase().replace(/ /g, "-")}`}
                    className="px-5 py-2 bg-white/5 border border-white/10 rounded-full hover:border-amber-500 hover:bg-amber-500/10 hover:text-amber-400 transition-all duration-300 font-medium text-sm text-gray-300"
                  >
                    {area}
                  </Link>
                ))}
              </div>
              <Link href="/areas" className="inline-flex items-center gap-2 text-amber-400 font-semibold hover:gap-3 transition-all">
                View all 36+ areas we cover <span>→</span>
              </Link>
            </div>
            <div className="bg-zinc-900 rounded-3xl p-8 md:p-12 border border-white/10">
              <div className="text-center">
                <div className="text-6xl mb-6">📍</div>
                <h3 className="text-2xl font-bold text-white mb-4">Covering All of South England</h3>
                <p className="text-gray-400 mb-6">Free site visits within our service area. No call-out charges.</p>
                <div className="grid grid-cols-2 gap-4 text-left">
                  {[
                    { region: "Central London", areas: "Chelsea, Hampstead, Fulham" },
                    { region: "Surrey", areas: "Guildford, Woking, Esher" },
                    { region: "Berkshire", areas: "Windsor, Ascot, Reading" },
                    { region: "Kent & Essex", areas: "Bromley, Sevenoaks, Brentwood" },
                  ].map((r, i) => (
                    <div key={i} className="bg-white/5 rounded-xl p-4 border border-white/10">
                      <div className="font-bold text-white">{r.region}</div>
                      <div className="text-sm text-gray-500">{r.areas}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. FINAL CTA */}
      <section className="py-24 px-6 bg-gradient-to-br from-zinc-900 via-black to-zinc-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-amber-500 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-500 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-400 px-4 py-2 rounded-full text-sm font-medium mb-8">
            <span className="w-2 h-2 bg-amber-400 rounded-full animate-pulse"></span>
            Limited slots available for Summer 2026
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Ready to Transform Your<br className="hidden md:block" /> Outdoor Space?
          </h2>
          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
            Get in touch today for a free, no-obligation consultation and quote. We&apos;ll visit your property
            and bring your vision to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="px-10 py-5 bg-amber-500 hover:bg-amber-400 text-black font-bold rounded-full transition-all duration-300 text-lg hover:scale-105">
              Book a Free Consultation
            </Link>
            <a href="tel:07760534801" className="px-10 py-5 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-full transition-all text-lg border border-white/20 backdrop-blur-sm">
              📞 07760 534801
            </a>
          </div>
          <div className="mt-12 flex flex-wrap justify-center gap-6 text-gray-400 text-sm">
            {["Free site visit", "No-obligation quote", "10-year guarantee", "Fully insured"].map((t) => (
              <span key={t} className="flex items-center gap-2">
                <svg className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
