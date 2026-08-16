import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Areas We Cover | Resin Driveways in West London, Surrey & Berkshire",
  description: "Resin driveway specialists covering West London, Surrey and Berkshire. From Ealing and Richmond to Windsor, Ascot, Weybridge and Bracknell. Free no-obligation quotes.",
};

// Every slug below has a real page in src/app/areas/[area]/page.tsx.
// Do not add a town here without building its page too - a link to a
// missing area returns a 404, which wastes ad clicks and hurts ranking.
const regions = [
  {
    region: "West London",
    areas: [
      { name: "Ealing", slug: "ealing", description: "Victorian and Edwardian frontages across W5 and W13, where a smart drive lifts the whole street.", highlight: "Period Frontages" },
      { name: "Chiswick", slug: "chiswick", description: "Handsome period terraces and riverside streets, much of it within conservation areas.", highlight: "Conservation Areas" },
      { name: "Richmond", slug: "richmond", description: "Georgian houses and riverside homes where surfacing has to match the quality behind it.", highlight: "Riverside & Georgian" },
      { name: "Twickenham", slug: "twickenham", description: "Family homes needing two cars off the road, with permeable surfacing required.", highlight: "Family Driveways" },
      { name: "Hounslow", slug: "hounslow", description: "Interwar semis and post-war family homes with driveways ready for renewal.", highlight: "Practical Renewals" },
      { name: "Uxbridge", slug: "uxbridge", description: "Generous frontages across Hillingdon, Ickenham and Denham where seamless resin excels.", highlight: "Large Frontages" },
    ],
  },
  {
    region: "Surrey",
    areas: [
      { name: "Virginia Water", slug: "virginia-water", description: "Including the Wentworth Estate. Among the most sought-after addresses in Surrey.", highlight: "Wentworth Estate" },
      { name: "Weybridge", slug: "weybridge", description: "St George's Hill and beyond. Sweeping estate approaches rather than parking spaces.", highlight: "Estate Approaches" },
      { name: "Esher & Cobham", slug: "esher", description: "Surrey's most prestigious postcodes, with substantial homes set well back.", highlight: "Prestigious" },
      { name: "Woking", slug: "woking", description: "Victorian and Edwardian housing alongside newer estates, each needing a different approach.", highlight: "Mixed Housing" },
      { name: "Egham & Thorpe", slug: "egham", description: "Minutes from our Windsor base, so surveys and snagging happen quickly.", highlight: "On Our Doorstep" },
      { name: "Staines-upon-Thames", slug: "staines", description: "Flood-zone territory, where permeable construction genuinely matters.", highlight: "Flood-Aware" },
      { name: "Englefield Green", slug: "englefield-green", description: "Village character on the edge of Windsor Great Park, popular with young families.", highlight: "Family Gardens" },
    ],
  },
  {
    region: "Berkshire",
    areas: [
      { name: "Windsor", slug: "windsor", description: "Our home base. From townhouses near the Castle to family homes in Old Windsor.", highlight: "Home Base" },
      { name: "Ascot", slug: "ascot", description: "Prestigious estates near the racecourse, with grounds that demand a matching standard.", highlight: "Racecourse Area" },
      { name: "Sunningdale", slug: "sunningdale", description: "Tree-lined avenues and golf course properties on generous established plots.", highlight: "Golf Community" },
      { name: "Maidenhead", slug: "maidenhead", description: "Riverside properties from Ray Mill Island to Boulters Lock.", highlight: "Thames-side" },
      { name: "Slough & Langley", slug: "slough", description: "Straightforward family driveways on our doorstep, often suitable for an overlay.", highlight: "Well Priced" },
      { name: "Bracknell", slug: "bracknell", description: "Modern estates where twenty-year-old block paving has weeded and sunk.", highlight: "Modern Estates" },
      { name: "Eton", slug: "eton", description: "Conservation-area properties needing heritage-sensitive materials and detailing.", highlight: "Heritage" },
      { name: "Bray", slug: "bray", description: "Thames-side village plots with flood-resilient requirements and river views.", highlight: "Riverside Village" },
      { name: "Datchet", slug: "datchet", description: "Village cottages through to substantial Thames-side homes with river frontage.", highlight: "Village Character" },
      { name: "Holyport", slug: "holyport", description: "Equestrian properties and country houses around the village green.", highlight: "Equestrian" },
    ],
  },
];

export default function AreasPage() {
  return (
    <div className="min-h-screen bg-charcoal-900 pt-20">
      {/* Hero Section */}
      <section className="relative py-24 px-6 bg-gradient-to-br from-black via-charcoal-800 to-black">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-gold-400 font-semibold tracking-widest uppercase mb-4">Where We Work</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            West London, Surrey &amp; Berkshire
          </h1>
          <p className="text-xl text-stone-300 leading-relaxed">
            Resin driveway specialists working out of Windsor, covering West London, Surrey and Berkshire. If your town is listed below, we cover you.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 px-6 bg-charcoal-800 border-y border-white/10">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold text-gold-400">3</div>
            <div className="text-stone-400">Counties Covered</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-gold-400">{regions.reduce((n, r) => n + r.areas.length, 0)}</div>
            <div className="text-stone-400">Areas Served</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-gold-400">Vuba</div>
            <div className="text-stone-400">Approved Resin</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-gold-400">10yr</div>
            <div className="text-stone-400">Guarantee</div>
          </div>
        </div>
      </section>

      {/* Regions Grid */}
      {regions.map((regionData) => (
        <section key={regionData.region} className="py-16 px-6 odd:bg-charcoal-800/50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
              <span className="w-2 h-8 bg-gold-500 rounded-full"></span>
              {regionData.region}
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {regionData.areas.map((area) => (
                <Link
                  key={area.slug}
                  href={`/areas/${area.slug}`}
                  className="group p-6 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/5 transition-all duration-300 hover:border-gold-500/30 hover:shadow-lg"
                >
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bold text-white group-hover:text-gold-400 transition-colors">
                      {area.name}
                    </h3>
                    <span className="text-xs bg-gold-500/20 text-gold-400 px-2 py-1 rounded-full whitespace-nowrap">
                      {area.highlight}
                    </span>
                  </div>
                  <p className="text-stone-400 text-sm leading-relaxed mb-3">{area.description}</p>
                  <span className="text-gold-400 font-semibold text-sm inline-flex items-center gap-2 group-hover:gap-3 transition-all">
                    Get a free quote <span>→</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ))}

    </div>
  );
}
