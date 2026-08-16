import Link from "next/link";
import Image from "next/image";
import HeroWithCalculator from "@/components/HeroWithCalculator";

// Only claims Andy has confirmed. The old "500+ Projects Completed" figure
// was not accurate and has been removed; public liability is stated without
// a figure. Anything added here must be true and evidenceable — these are
// advertising claims under the CAP Code once ads start running.
const stats = [
  { value: "10yr", label: "Guarantee" },
  { value: "Vuba", label: "Approved Resin" },
  { value: "Fully", label: "Insured" },
];

// Verifiable commitments — no invented customer reviews.
// Real testimonials go back in here once Google Business Profile
// reviews start coming through.
const assurances = [
  {
    title: "10-Year Guarantee",
    text: "Every resin driveway we lay is guaranteed for a full decade, in writing.",
  },
  {
    title: "Fully Insured",
    text: "Public liability cover on every job, so your property is protected from day one.",
  },
  {
    title: "Genuine Vuba Resin",
    text: "UK-manufactured resin and washed aggregate. No cheap substitutes, ever.",
  },
  {
    title: "Permeable & SuDS-Friendly",
    text: "Resin-bound surfaces drain naturally — no planning headaches over run-off.",
  },
  {
    title: "Free, No-Obligation Quotes",
    text: "We visit, measure properly, and give you a fixed price. No pressure.",
  },
  {
    title: "Full Excavation Included",
    text: "Sub-base, edging and tarmac done right — not a thin overlay on old paving.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-charcoal-900">
      {/* 1. HERO — Full screen */}
      <HeroWithCalculator />

      {/* 2. STATS BAR */}
      <section className="bg-charcoal-800 py-8 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-3 gap-6 md:gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-gold-400">{stat.value}</div>
                <div className="text-stone-400 font-medium text-sm md:text-base">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. OUR WORK */}
      <section className="py-24 px-6 bg-charcoal-900 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-gold-400 font-semibold tracking-widest uppercase mb-3">Our Work</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Recent Transformations</h2>
            <p className="text-xl text-stone-400 max-w-2xl mx-auto">
              See the stunning results of our recent projects across West London, Surrey and Berkshire.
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
                  <p className="text-gold-400 text-sm uppercase tracking-wider mb-2">{project.category}</p>
                  <p className="text-xl font-semibold text-white">{project.title}</p>
                </div>
                <div className="absolute inset-0 bg-charcoal-900/0 group-hover:bg-charcoal-900/20 transition-all duration-300"></div>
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
                <div className="absolute inset-0 bg-charcoal-900/0 group-hover:bg-charcoal-900/30 transition-all duration-300"></div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/portfolio" className="inline-flex items-center gap-2 px-8 py-4 bg-gold-500 hover:bg-gold-400 text-black font-semibold rounded-full transition-all duration-300">
              View Full Portfolio <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 9. WHAT YOU GET */}
      <section className="py-24 px-6 bg-charcoal-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-gold-400 font-semibold tracking-widest uppercase mb-3">Our Commitment</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">What Every Job Comes With</h2>
            <p className="text-xl text-stone-400 max-w-2xl mx-auto">
              No shortcuts, no surprises on the invoice, and a guarantee that outlasts the sales pitch.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {assurances.map((item, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:border-gold-500/30 transition-colors">
                <h3 className="text-gold-400 text-lg font-semibold mb-3">{item.title}</h3>
                <p className="text-white/80 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-gold-500 hover:bg-gold-400 text-black font-semibold rounded-full transition-all duration-300">
              Book Your Free Site Visit <span>→</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
