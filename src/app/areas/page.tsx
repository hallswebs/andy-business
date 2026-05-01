import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resin Driveways London & South England | Areas We Cover",
  description: "South England's leading resin driveway specialists. Serving London, Surrey, Berkshire, Kent, Essex, Hertfordshire and all surrounding areas. Free quotes available.",
};

const regions = [
  {
    region: "London",
    areas: [
      { name: "Central London", slug: "central-london", description: "Westminster, Kensington, Chelsea, Mayfair, and the City. Premium resin solutions for prestige properties.", highlight: "Premium Properties" },
      { name: "South West London", slug: "south-west-london", description: "Richmond, Kingston, Wimbledon, Putney, Wandsworth, and Fulham. Beautiful riverside and suburban homes.", highlight: "Riverside & Suburban" },
      { name: "North London", slug: "north-london", description: "Hampstead, Highgate, Barnet, Finchley, and Muswell Hill. Character properties with stunning gardens.", highlight: "Character Gardens" },
      { name: "South East London", slug: "south-east-london", description: "Greenwich, Blackheath, Dulwich, Bromley, and Lewisham. Victorian and Edwardian properties.", highlight: "Period Homes" },
      { name: "West London", slug: "west-london", description: "Ealing, Chiswick, Hounslow, Brentford, and Acton. Family homes with generous driveways.", highlight: "Family Homes" },
      { name: "East London", slug: "east-london", description: "Stratford, Canary Wharf, Walthamstow, and Ilford. Modern developments and traditional properties.", highlight: "Modern & Traditional" },
    ],
  },
  {
    region: "Surrey",
    areas: [
      { name: "Guildford", slug: "guildford", description: "The county town of Surrey with beautiful period properties and modern executive homes.", highlight: "County Town" },
      { name: "Woking", slug: "woking", description: "Excellent transport links and a mix of contemporary and traditional properties.", highlight: "Commuter Town" },
      { name: "Esher & Cobham", slug: "esher-cobham", description: "Some of Surrey's most prestigious addresses. Large estates and executive properties.", highlight: "Prestigious Estates" },
      { name: "Epsom & Ewell", slug: "epsom", description: "Famous for the Derby and featuring beautiful family homes with generous driveways.", highlight: "Family Properties" },
      { name: "Reigate & Redhill", slug: "reigate", description: "Charming market town properties and modern developments with great transport links.", highlight: "Market Town" },
      { name: "Weybridge", slug: "weybridge", description: "Exclusive riverside properties and prestigious estates. St George's Hill area.", highlight: "Exclusive Estates" },
    ],
  },
  {
    region: "Berkshire",
    areas: [
      { name: "Windsor & Eton", slug: "windsor", description: "Our original home base. From Windsor Castle's environs to historic Eton properties.", highlight: "Primary Area" },
      { name: "Ascot & Sunningdale", slug: "ascot", description: "Home to Royal Ascot and Sunningdale Golf Club. Prestigious large estates.", highlight: "Racecourse Area" },
      { name: "Virginia Water", slug: "virginia-water", description: "Including the world-famous Wentworth Estate. Elite properties with extensive grounds.", highlight: "Wentworth Estate" },
      { name: "Reading", slug: "reading", description: "Berkshire's largest town with excellent mix of modern and period properties.", highlight: "County Town" },
      { name: "Maidenhead", slug: "maidenhead", description: "Beautiful Thames-side properties and excellent commuter homes.", highlight: "Thames-side" },
      { name: "Bracknell", slug: "bracknell", description: "Modern developments and established residential areas with great access.", highlight: "Modern Living" },
    ],
  },
  {
    region: "Kent",
    areas: [
      { name: "Sevenoaks", slug: "sevenoaks", description: "One of the most affluent areas in Kent with stunning countryside properties.", highlight: "Affluent Area" },
      { name: "Tunbridge Wells", slug: "tunbridge-wells", description: "Historic spa town with beautiful Georgian and Victorian properties.", highlight: "Spa Town" },
      { name: "Bromley", slug: "bromley", description: "Greater London borough with excellent mix of period and modern homes.", highlight: "London Borough" },
      { name: "Canterbury", slug: "canterbury", description: "Historic cathedral city with character properties throughout.", highlight: "Cathedral City" },
      { name: "Maidstone", slug: "maidstone", description: "County town of Kent with excellent transport links and diverse properties.", highlight: "County Town" },
      { name: "Rochester & Chatham", slug: "rochester", description: "Historic Medway towns with riverside properties and period homes.", highlight: "Medway Area" },
    ],
  },
  {
    region: "Essex",
    areas: [
      { name: "Brentwood", slug: "brentwood", description: "Affluent commuter town with executive homes and excellent transport links.", highlight: "Executive Homes" },
      { name: "Chelmsford", slug: "chelmsford", description: "Essex's only city with cathedral quarter and modern developments.", highlight: "City Living" },
      { name: "Epping", slug: "epping", description: "Edge of Epping Forest with beautiful properties and great London access.", highlight: "Forest Edge" },
      { name: "Loughton & Chigwell", slug: "loughton", description: "Prestigious Essex addresses with large properties and extensive grounds.", highlight: "Prestigious" },
      { name: "Southend-on-Sea", slug: "southend", description: "Coastal properties and seaside living with diverse housing stock.", highlight: "Coastal" },
      { name: "Colchester", slug: "colchester", description: "Britain's oldest recorded town with historic properties and new developments.", highlight: "Historic Town" },
    ],
  },
  {
    region: "Hertfordshire",
    areas: [
      { name: "St Albans", slug: "st-albans", description: "Historic cathedral city with Roman heritage and beautiful period homes.", highlight: "Cathedral City" },
      { name: "Watford", slug: "watford", description: "Major town with excellent transport links and diverse property types.", highlight: "Major Town" },
      { name: "Hertford", slug: "hertford", description: "County town with market town charm and beautiful riverside properties.", highlight: "County Town" },
      { name: "Harpenden", slug: "harpenden", description: "One of England's most affluent towns with stunning family homes.", highlight: "Affluent Town" },
      { name: "Welwyn Garden City", slug: "welwyn", description: "Planned garden city with tree-lined avenues and family properties.", highlight: "Garden City" },
      { name: "Potters Bar", slug: "potters-bar", description: "Edge of London with excellent commuter links and family homes.", highlight: "London Edge" },
    ],
  },
];

export default function AreasPage() {
  return (
    <div className="min-h-screen bg-black pt-20">
      {/* Hero Section */}
      <section className="relative py-24 px-6 bg-gradient-to-br from-black via-zinc-900 to-black">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-amber-400 font-semibold tracking-widest uppercase mb-4">Covering The South of England</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Resin Driveways Across London & The South
          </h1>
          <p className="text-xl text-gray-300 leading-relaxed">
            South England&apos;s leading resin driveway specialists. Serving London, Surrey, Berkshire, Kent, Essex, Hertfordshire and all surrounding areas.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 px-6 bg-zinc-900 border-y border-white/10">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold text-amber-400">6</div>
            <div className="text-gray-400">Counties Covered</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-amber-400">36+</div>
            <div className="text-gray-400">Areas Served</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-amber-400">500+</div>
            <div className="text-gray-400">Projects Completed</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-amber-400">10yr</div>
            <div className="text-gray-400">Guarantee</div>
          </div>
        </div>
      </section>

      {/* Regions Grid */}
      {regions.map((regionData) => (
        <section key={regionData.region} className="py-16 px-6 odd:bg-zinc-900/50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
              <span className="w-2 h-8 bg-amber-500 rounded-full"></span>
              {regionData.region}
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {regionData.areas.map((area) => (
                <Link
                  key={area.slug}
                  href={`/areas/${area.slug}`}
                  className="group p-6 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/5 transition-all duration-300 hover:border-amber-500/30 hover:shadow-lg"
                >
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bold text-white group-hover:text-amber-400 transition-colors">
                      {area.name}
                    </h3>
                    <span className="text-xs bg-amber-500/20 text-amber-400 px-2 py-1 rounded-full whitespace-nowrap">
                      {area.highlight}
                    </span>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed mb-3">{area.description}</p>
                  <span className="text-amber-400 font-semibold text-sm inline-flex items-center gap-2 group-hover:gap-3 transition-all">
                    Get a free quote <span>→</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* SEO Content Section */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">
            Why Choose Us for Your Resin Driveway?
          </h2>
          <div className="prose prose-lg max-w-none text-gray-400">
            <p>
              Halls Landscape Construction is the South of England&apos;s premier resin bound driveway specialist. 
              As approved Vuba installers, we use only the highest quality UV-stable resin systems to create 
              stunning, long-lasting driveways across London, Surrey, Berkshire, Kent, Essex, and Hertfordshire.
            </p>
            <p>
              Whether you&apos;re in central London, the Surrey Hills, the Berkshire countryside, or anywhere 
              in between, our experienced team delivers exceptional results. We handle everything from initial 
              consultation to final installation, including full excavation, sub-base preparation, and premium 
              Vuba resin application.
            </p>
            <p>
              Every project comes with our comprehensive 10-year guarantee, giving you complete peace of mind. 
              We&apos;ve completed over 500 projects across the South of England, transforming driveways, 
              patios, and pathways with our beautiful, durable resin bound surfaces.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-gradient-to-br from-zinc-900 to-black">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready for Your New Resin Driveway?
          </h2>
          <p className="text-xl text-gray-300 mb-10">
            Get a free, no-obligation quote for your property anywhere in London and the South of England.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="px-10 py-4 bg-amber-500 hover:bg-amber-600 text-black font-semibold rounded-full transition-all duration-300 transform hover:scale-105 text-lg"
            >
              Get Your Free Quote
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
