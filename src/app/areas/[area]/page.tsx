import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ area: string }>;
};

const areaData: Record<string, {
  name: string;
  fullName: string;
  description: string;
  intro: string;
  characteristics: string;
  services: string[];
}> = {
  windsor: {
    name: "Windsor",
    fullName: "Windsor & Old Windsor",
    description: "Premium landscaping, resin driveways, and garden transformations in Windsor. Local experts serving the historic royal town.",
    intro: "Windsor is our home base. From the elegant townhouses near the Castle to the spacious family homes of Old Windsor, it is the town we know best and the one we work in most.",
    characteristics: "Windsor properties range from period townhouses with compact but characterful gardens to substantial family homes with extensive grounds. The proximity to Windsor Great Park means many residents have high expectations for their outdoor spaces—and we're here to deliver.",
    services: ["Resin driveways for period properties", "Traditional and contemporary garden design", "Premium fencing and boundary solutions", "Artificial lawns for busy families"],
  },
  ascot: {
    name: "Ascot",
    fullName: "Ascot",
    description: "Expert landscaping services in Ascot. Specialists in large estate gardens and prestigious properties near the racecourse.",
    intro: "Ascot is synonymous with prestige and excellence—values we share in every project we undertake. The area's impressive estates and substantial properties demand landscaping that matches their grandeur, and our team has the experience and expertise to deliver.",
    characteristics: "Ascot properties often feature extensive grounds, mature trees, and a need for landscaping that balances elegance with practicality. Many clients come to us seeking to upgrade tired driveways with resin surfaces or to completely reimagine their gardens for modern family living.",
    services: ["Large estate landscaping", "Sweeping resin driveways", "Premium fencing", "Comprehensive garden redesigns"],
  },
  sunningdale: {
    name: "Sunningdale",
    fullName: "Sunningdale",
    description: "Landscaping specialists serving Sunningdale. Premium garden design and resin driveways for golf course community properties.",
    intro: "Sunningdale's tree-lined avenues and prestigious golf courses set the scene for some of Berkshire's most desirable properties. Our team understands the exacting standards expected in this exclusive community and delivers landscaping that enhances both property value and lifestyle.",
    characteristics: "Properties in Sunningdale often sit on generous plots with established gardens. Clients typically seek to modernise outdoor spaces while maintaining the mature planting that gives the area its character. The golf course surroundings inspire many to create their own pristine lawns and refined outdoor entertaining areas.",
    services: ["Golf course-quality lawns", "Seamless resin driveways", "Contemporary garden design", "Outdoor entertaining spaces"],
  },
  "virginia-water": {
    name: "Virginia Water",
    fullName: "Virginia Water & Wentworth Estate",
    description: "Luxury landscaping in Virginia Water and Wentworth Estate. Bespoke garden design for elite properties.",
    intro: "Virginia Water, including the world-renowned Wentworth Estate, is among the most sought-after addresses in Surrey. Properties here demand landscaping of the highest calibre, and that is exactly the standard we work to.",
    characteristics: "Wentworth Estate properties are among the most prestigious in the country, with expansive grounds, private driveways, and gardens that serve as genuine extensions of the living space. Privacy, security, and exceptional aesthetics are paramount concerns for our clients in this exclusive enclave.",
    services: ["Estate-scale landscaping", "Private driveway installations", "Bespoke garden design", "Premium outdoor living spaces"],
  },
  eton: {
    name: "Eton",
    fullName: "Eton",
    description: "Heritage-sensitive landscaping in Eton. Expert garden design for historic properties near Eton College.",
    intro: "Eton's rich history and architectural heritage require a landscaping approach that respects tradition while meeting modern needs. Our team specialises in creating gardens that complement period properties, using traditional materials and sympathetic design principles.",
    characteristics: "Properties in Eton range from charming cottages to substantial Victorian and Georgian houses. Many sit within conservation areas, requiring careful consideration of materials, boundaries, and planting. We work sensitively with these constraints to create beautiful, functional gardens.",
    services: ["Heritage-appropriate materials", "Traditional garden design", "Period-style fencing and boundaries", "Sympathetic modern updates"],
  },
  bray: {
    name: "Bray",
    fullName: "Bray",
    description: "Riverside landscaping specialists in Bray. Expert garden design for Thames-side properties.",
    intro: "Bray's position on the Thames makes it one of the most sought-after villages in the area. Waterfront properties present unique landscaping challenges and opportunities, and our team has developed specialist expertise in maximising these stunning locations.",
    characteristics: "Riverside properties in Bray often feature flood-resilient garden requirements, river views to frame, and the need for outdoor spaces that take full advantage of the waterfront setting. We design gardens that celebrate the river while addressing practical considerations.",
    services: ["Flood-resilient landscaping", "River view optimisation", "Waterside terraces", "Elegant riverside gardens"],
  },
  "englefield-green": {
    name: "Englefield Green",
    fullName: "Englefield Green",
    description: "Local landscaping services in Englefield Green. Family garden specialists near Windsor Great Park.",
    intro: "Nestled on the edge of Windsor Great Park, Englefield Green combines village charm with easy access to London. The area's family-friendly character is reflected in the gardens we create—spaces designed for living, playing, and enjoying.",
    characteristics: "Englefield Green properties range from village cottages to substantial family homes. Many residents are young families seeking practical, beautiful gardens that can handle active use while providing a relaxing retreat for adults.",
    services: ["Family-friendly garden design", "Low-maintenance lawns", "Safe play areas", "Practical outdoor storage"],
  },
  datchet: {
    name: "Datchet",
    fullName: "Datchet",
    description: "Expert landscaping in Datchet. Thames-side garden specialists serving this charming Berkshire village.",
    intro: "Datchet's charming village atmosphere and Thames-side location make it a delightful place to live. We've worked on numerous properties in the village, from period cottages to impressive riverside homes.",
    characteristics: "Datchet offers a mix of property styles, from cosy cottages with bijou gardens to substantial Thames-side homes with river frontage. Our approach adapts to each setting, always aiming to enhance the property's unique character.",
    services: ["Cottage garden design", "Riverside landscaping", "Village-appropriate boundaries", "Contemporary updates"],
  },
  holyport: {
    name: "Holyport",
    fullName: "Holyport",
    description: "Landscaping services in Holyport. Specialists in equestrian properties and traditional village gardens.",
    intro: "Holyport's proximity to the polo clubs and its traditional village green create a distinctly English atmosphere. Properties here often include equestrian facilities or substantial grounds that require thoughtful, practical landscaping.",
    characteristics: "The village attracts families and equestrian enthusiasts, with properties ranging from period cottages to country houses with paddocks. Our landscaping often needs to balance aesthetic beauty with practical requirements for active outdoor lifestyles.",
    services: ["Equestrian property landscaping", "Paddock fencing", "Traditional village gardens", "Country house grounds"],
  },
  maidenhead: {
    name: "Maidenhead",
    fullName: "Maidenhead Riverside",
    description: "Premium landscaping in Maidenhead Riverside. Waterfront garden specialists for Thames-side properties.",
    intro: "We focus our Maidenhead services on the prestigious riverside areas, where stunning waterfront properties deserve landscaping that maximises their exceptional locations. From Ray Mill Island to Boulters Lock, we've transformed gardens across this desirable stretch of the Thames.",
    characteristics: "Maidenhead's riverside properties offer some of the best waterfront living in the region. Gardens here need to embrace the river while addressing practical considerations like flooding, privacy, and making the most of water views.",
    services: ["Waterfront garden design", "Thames-side terracing", "Flood-resilient solutions", "River view landscaping"],
  },

  // ---- West London ----
  ealing: {
    name: "Ealing",
    fullName: "Ealing",
    description: "Resin driveways and landscaping in Ealing. Specialists in Victorian and Edwardian frontages across W5 and W13.",
    intro: "Ealing's leafy avenues and generous Victorian and Edwardian housing stock make it one of West London's most rewarding places to work. Front gardens here are often the first thing you notice about a street, and a well-laid resin drive lifts the whole frontage.",
    characteristics: "Many Ealing homes have off-street parking converted from front gardens, frequently laid decades ago in block paving that has since sunk or weeded through. Resin bound is an excellent answer: it can often go over a sound existing base, it drains properly, and it suits period frontages far better than concrete.",
    services: ["Resin driveways over existing bases", "Permeable SuDS-compliant surfacing", "Period-sympathetic edging", "Front garden redesign"],
  },
  chiswick: {
    name: "Chiswick",
    fullName: "Chiswick",
    description: "Resin driveway installers in Chiswick. Conservation-area experience across W4 and Grove Park.",
    intro: "Chiswick combines handsome period terraces with some of West London's most attractive riverside streets. Much of the area sits within conservation designations, so surfacing choices need to be sympathetic as well as practical.",
    characteristics: "Chiswick driveways are typically compact, which puts a premium on getting the detail right — clean edges, a colour that works with London stock brick, and a finish that will not stain. Resin bound gives a seamless surface with no weeding and no sunken blocks.",
    services: ["Conservation-sensitive resin driveways", "Compact frontage specialists", "Decorative aggregate blends", "Permeable drainage detailing"],
  },
  richmond: {
    name: "Richmond",
    fullName: "Richmond upon Thames",
    description: "Premium resin driveways in Richmond upon Thames. Riverside and period property specialists.",
    intro: "Richmond's Georgian houses, riverside properties and proximity to the Park make it one of the most desirable addresses in West London. Standards are high here, and the surfacing needs to match the quality of the buildings it sits in front of.",
    characteristics: "Properties around Richmond Hill and the Green often carry planning sensitivities, and river-adjacent homes need surfacing that copes with water. Resin bound is fully permeable when laid on the right base, which makes it a straightforward answer to both concerns.",
    services: ["Premium resin-bound driveways", "Permeable build-ups for riverside plots", "Heritage-appropriate finishes", "Full excavation and sub-base"],
  },
  twickenham: {
    name: "Twickenham",
    fullName: "Twickenham",
    description: "Resin driveway specialists in Twickenham. Family homes, Thames-side plots and TW1 to TW2.",
    intro: "Twickenham is a family area at heart — solid interwar and Victorian homes, decent-sized frontages, and plenty of households needing two cars off the road. That makes it one of the busiest parts of our West London patch.",
    characteristics: "The common job in Twickenham is widening or replacing a tired driveway to take a second car. Because much of the borough requires permeable surfacing for anything over five square metres, resin bound over a permeable base solves the drainage requirement and the parking problem in one go.",
    services: ["Driveway widening", "Two-car layouts", "Permeable SuDS-compliant surfacing", "Dropped kerb liaison"],
  },
  hounslow: {
    name: "Hounslow",
    fullName: "Hounslow",
    description: "Affordable resin driveways in Hounslow. Practical, hard-wearing surfacing across TW3 to TW5.",
    intro: "Hounslow's housing is largely interwar semis and post-war family homes, most with driveways that have taken decades of daily use. It is practical work, and it is the kind of job resin bound was made for.",
    characteristics: "Older concrete and tarmac drives in Hounslow are often structurally sound but tired-looking. Where the base holds up, resin can be laid straight over it, which keeps costs down considerably. Where it does not, we dig out and rebuild properly rather than papering over a failing sub-base.",
    services: ["Resin overlays on sound bases", "Full excavation where needed", "Hard-wearing aggregate blends", "Honest base assessments"],
  },
  uxbridge: {
    name: "Uxbridge",
    fullName: "Uxbridge & Hillingdon",
    description: "Resin driveway installation in Uxbridge and Hillingdon. Generous frontages and modern developments.",
    intro: "Uxbridge and the wider Hillingdon area offer some of the most generous driveways in West London, particularly on the interwar estates and newer developments towards Ickenham and Denham.",
    characteristics: "Larger frontages mean larger areas, which is where resin bound comes into its own — a seamless finish across a big drive looks considerably better than any jointed product, and there are no blocks to sink or shift under repeated turning.",
    services: ["Large-area resin driveways", "Seamless turning circles", "Permeable sub-base construction", "Integrated edging and kerbs"],
  },

  // ---- Surrey ----
  egham: {
    name: "Egham",
    fullName: "Egham & Thorpe",
    description: "Resin driveways in Egham and Thorpe. Local Surrey specialists minutes from our Windsor base.",
    intro: "Egham sits just across the river from us, which makes it one of the areas we reach quickest. From the Victorian streets near the centre out to the newer developments around Thorpe, it is very much home territory.",
    characteristics: "Egham properties vary widely, from compact town-centre frontages to substantial detached homes towards Englefield Green. Being close by means we can get to site quickly for surveys and snagging, which matters more than most people expect.",
    services: ["Resin-bound driveways", "Rapid local call-out", "Front garden landscaping", "Permeable surfacing"],
  },
  staines: {
    name: "Staines",
    fullName: "Staines-upon-Thames",
    description: "Resin driveway installers in Staines-upon-Thames. Flood-aware surfacing for riverside Surrey homes.",
    intro: "Staines-upon-Thames sits on a stretch of river that takes drainage seriously, and rightly so. Surfacing choices here have real consequences, and permeable construction is not a nice-to-have.",
    characteristics: "Parts of Staines fall within flood zones, which makes impermeable surfacing a genuine problem. Resin bound laid over a permeable sub-base lets water through the whole build-up rather than running it off into the road, which is both better practice and easier at planning stage.",
    services: ["Permeable resin driveways", "SuDS-compliant construction", "Flood-zone drainage detailing", "Full sub-base builds"],
  },
  weybridge: {
    name: "Weybridge",
    fullName: "Weybridge & St George's Hill",
    description: "Luxury resin driveways in Weybridge and St George's Hill. Estate-scale surfacing in Surrey.",
    intro: "Weybridge, and St George's Hill in particular, contains some of the largest private driveways in Surrey. These are sweeping approaches rather than parking spaces, and they need to be laid to a standard that matches the houses behind them.",
    characteristics: "Estate driveways demand a seamless finish across large, often curved areas — precisely where jointed products look weakest. Resin bound runs continuously with no lines and no weeds, and holds its colour under UV, which matters on a drive that is fully exposed.",
    services: ["Estate-scale resin driveways", "Sweeping curved approaches", "UV-stable premium aggregates", "Discreet, tidy site management"],
  },
  woking: {
    name: "Woking",
    fullName: "Woking",
    description: "Resin driveway specialists in Woking. Modern developments and established Surrey family homes.",
    intro: "Woking mixes substantial Victorian and Edwardian housing with a large amount of newer development, and the driveway requirements differ sharply between the two.",
    characteristics: "Newer Woking properties often come with small block-paved drives that have already begun to weed and settle. Older properties tend to have more space but tired surfacing. Both are strong candidates for resin bound, and in many cases the existing base can be reused.",
    services: ["Block paving replacement", "Resin overlays where the base allows", "Family driveway layouts", "Permeable surfacing"],
  },
  esher: {
    name: "Esher",
    fullName: "Esher & Cobham",
    description: "Premium resin driveways in Esher and Cobham. Surrey's most prestigious residential addresses.",
    intro: "Esher and Cobham are among Surrey's most prestigious postcodes, with substantial detached homes set back behind generous frontages. The driveway is a large part of the first impression, and it is treated that way.",
    characteristics: "Properties here typically have the space for a proper sweeping approach with turning room. Clients tend to prioritise finish quality and longevity over saving a few pounds per square metre, which suits how we prefer to build: full excavation, proper sub-base, no shortcuts.",
    services: ["Premium resin-bound installations", "Full excavation and sub-base", "Turning circles and parking bays", "Coordinated edging and kerbs"],
  },

  // ---- Berkshire ----
  slough: {
    name: "Slough",
    fullName: "Slough & Langley",
    description: "Resin driveways in Slough and Langley. Practical, well-priced surfacing on our doorstep.",
    intro: "Slough is a short run from our Windsor base, and the housing stock — largely interwar and post-war family homes — makes for straightforward, sensible driveway work.",
    characteristics: "Most Slough driveways are a manageable size with good access, which keeps installation efficient and costs sensible. Many have existing concrete or tarmac that is perfectly sound underneath, so an overlay is often the right call rather than a full dig-out.",
    services: ["Cost-effective resin overlays", "Full rebuilds where required", "Hard-wearing family driveways", "Quick local surveys"],
  },
  bracknell: {
    name: "Bracknell",
    fullName: "Bracknell & Crowthorne",
    description: "Resin driveway installers in Bracknell and Crowthorne. Modern Berkshire estates and family homes.",
    intro: "Bracknell is dominated by planned developments and modern estates, which means driveways of a fairly consistent size and construction — and a very consistent set of problems by the time they are twenty years old.",
    characteristics: "The standard Bracknell driveway is block paving laid in the eighties or nineties, now weeded, sunken at the edges and stained. Resin bound removes all three problems at once: no joints to weed, a continuous surface that cannot rut, and a finish that washes clean.",
    services: ["Block paving removal and replacement", "Resin-bound resurfacing", "Edge restraint and kerbing", "Permeable construction"],
  },
};

export async function generateStaticParams() {
  return Object.keys(areaData).map((area) => ({
    area,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { area: areaSlug } = await params;
  const area = areaData[areaSlug];
  
  if (!area) {
    return {
      title: "Area Not Found",
    };
  }
  
  return {
    title: `Landscaping ${area.name} | Resin Driveways & Garden Design`,
    description: area.description,
  };
}

export default async function AreaPage({ params }: Props) {
  const { area: areaSlug } = await params;
  const area = areaData[areaSlug];
  
  if (!area) {
    notFound();
  }

  const services = [
    { name: "Resin Driveways", href: "/services/resin-driveways" },
    { name: "Landscaping", href: "/services/landscaping" },
    { name: "Fencing", href: "/services/fencing" },
    { name: "Artificial Grass", href: "/services/artificial-grass" },
  ];

  return (
    <div className="min-h-screen bg-charcoal-900 pt-20">
      {/* Hero Section */}
      <section className="relative py-24 px-6 bg-gradient-to-br from-black via-charcoal-800 to-black">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-gold-400 font-semibold tracking-widest uppercase mb-4">Service Area</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Landscaping in {area.fullName}
          </h1>
          <p className="text-xl text-stone-300 leading-relaxed mb-8">
            Premium landscaping, resin driveways, and outdoor transformations for discerning homeowners in {area.name}.
          </p>
          <Link
            href="/contact"
            className="inline-block px-10 py-4 bg-gold-500 hover:bg-gold-600 text-black font-semibold rounded-full transition-all duration-300 transform hover:scale-105 text-lg"
          >
            Get a Free Quote in {area.name}
          </Link>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-white mb-6">
                Your Local Landscaping Experts in {area.name}
              </h2>
              <div className="space-y-4 text-stone-400 leading-relaxed text-lg">
                <p>{area.intro}</p>
                <p>{area.characteristics}</p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] bg-gradient-to-br from-charcoal-800 to-black rounded-2xl flex items-center justify-center">
                <p className="text-gold-300 text-lg">[{area.name} Project Image]</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Local Services */}
      <section className="py-24 px-6 bg-charcoal-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-gold-400 font-semibold tracking-widest uppercase mb-3">Our Services</p>
            <h2 className="text-4xl font-bold text-white mb-6">What We Offer in {area.name}</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {area.services.map((service) => (
              <div key={service} className="flex items-center gap-4 p-6 bg-white/5 rounded-xl border border-white/10">
                <span className="text-gold-500 text-2xl">✓</span>
                <span className="text-white font-medium text-lg">{service}</span>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => (
              <Link
                key={service.name}
                href={service.href}
                className="p-6 bg-white/5 rounded-xl border border-white/10 text-center hover:shadow-lg transition-shadow group"
              >
                <h3 className="font-bold text-white group-hover:text-gold-400 transition-colors">
                  {service.name}
                </h3>
                <p className="text-gold-400 text-sm mt-2">Learn more →</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-gradient-to-br from-charcoal-800 to-black">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Transform Your {area.name} Property?
          </h2>
          <p className="text-xl text-stone-300 mb-10">
            Contact us today for a free, no-obligation consultation and quote.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="px-10 py-4 bg-gold-500 hover:bg-gold-600 text-black font-semibold rounded-full transition-all duration-300 transform hover:scale-105 text-lg"
            >
              Get a Free Quote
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

      {/* Other Areas */}
      <section className="py-16 px-6 bg-charcoal-800">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-stone-400 mb-6">We also serve nearby areas:</p>
          <div className="flex flex-wrap justify-center gap-3">
            {Object.entries(areaData)
              .filter(([slug]) => slug !== areaSlug)
              .slice(0, 5)
              .map(([slug, data]) => (
                <Link
                  key={slug}
                  href={`/areas/${slug}`}
                  className="px-4 py-2 bg-white/5 border border-white/10 rounded-full hover:border-gold-500/30 hover:text-gold-400 transition-all duration-300 text-sm text-stone-300"
                >
                  {data.name}
                </Link>
              ))}
            <Link
              href="/areas"
              className="px-4 py-2 bg-gold-500 text-black rounded-full hover:bg-gold-600 transition-all duration-300 text-sm"
            >
              View all areas →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
