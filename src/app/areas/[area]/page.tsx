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
  testimonial?: {
    text: string;
    name: string;
  };
}> = {
  windsor: {
    name: "Windsor",
    fullName: "Windsor & Old Windsor",
    description: "Premium landscaping, resin driveways, and garden transformations in Windsor. Local experts serving the historic royal town.",
    intro: "As our home base, Windsor holds a special place in our hearts. From the elegant townhouses near the Castle to the spacious family homes of Old Windsor, we've had the privilege of transforming gardens across this historic royal town for over 15 years.",
    characteristics: "Windsor properties range from period townhouses with compact but characterful gardens to substantial family homes with extensive grounds. The proximity to Windsor Great Park means many residents have high expectations for their outdoor spaces—and we're here to deliver.",
    services: ["Resin driveways for period properties", "Traditional and contemporary garden design", "Premium fencing and boundary solutions", "Artificial lawns for busy families"],
    testimonial: {
      text: "Andy's team transformed our tired garden into a stunning outdoor space. Their attention to detail and understanding of what works in Windsor was impressive.",
      name: "The Hendersons, Windsor"
    }
  },
  ascot: {
    name: "Ascot",
    fullName: "Ascot",
    description: "Expert landscaping services in Ascot. Specialists in large estate gardens and prestigious properties near the racecourse.",
    intro: "Ascot is synonymous with prestige and excellence—values we share in every project we undertake. The area's impressive estates and substantial properties demand landscaping that matches their grandeur, and our team has the experience and expertise to deliver.",
    characteristics: "Ascot properties often feature extensive grounds, mature trees, and a need for landscaping that balances elegance with practicality. Many clients come to us seeking to upgrade tired driveways with resin surfaces or to completely reimagine their gardens for modern family living.",
    services: ["Large estate landscaping", "Sweeping resin driveways", "Premium composite decking", "Comprehensive garden redesigns"],
    testimonial: {
      text: "We needed a team who could handle our substantial garden project with professionalism. Andy's Landscaping exceeded our expectations in every way.",
      name: "Richard H., Ascot"
    }
  },
  sunningdale: {
    name: "Sunningdale",
    fullName: "Sunningdale",
    description: "Landscaping specialists serving Sunningdale. Premium garden design and resin driveways for golf course community properties.",
    intro: "Sunningdale's tree-lined avenues and prestigious golf courses set the scene for some of Berkshire's most desirable properties. Our team understands the exacting standards expected in this exclusive community and delivers landscaping that enhances both property value and lifestyle.",
    characteristics: "Properties in Sunningdale often sit on generous plots with established gardens. Clients typically seek to modernise outdoor spaces while maintaining the mature planting that gives the area its character. The golf course surroundings inspire many to create their own pristine lawns and refined outdoor entertaining areas.",
    services: ["Golf course-quality lawns", "Seamless resin driveways", "Contemporary garden design", "Outdoor entertaining spaces"],
    testimonial: {
      text: "The new driveway and front garden have completely transformed our property's kerb appeal. The quality is outstanding.",
      name: "Catherine L., Sunningdale"
    }
  },
  "virginia-water": {
    name: "Virginia Water",
    fullName: "Virginia Water & Wentworth Estate",
    description: "Luxury landscaping in Virginia Water and Wentworth Estate. Bespoke garden design for elite properties.",
    intro: "Virginia Water, including the world-renowned Wentworth Estate, represents the pinnacle of luxury living in the South East. Properties here demand landscaping of the highest calibre, and our team has extensive experience working with homeowners who expect nothing but the best.",
    characteristics: "Wentworth Estate properties are among the most prestigious in the country, with expansive grounds, private driveways, and gardens that serve as genuine extensions of the living space. Privacy, security, and exceptional aesthetics are paramount concerns for our clients in this exclusive enclave.",
    services: ["Estate-scale landscaping", "Private driveway installations", "Bespoke garden design", "Premium outdoor living spaces"],
    testimonial: {
      text: "Absolutely outstanding work on our driveway and front garden. The transformation exceeded all expectations. Highly recommend!",
      name: "James & Sarah M., Virginia Water"
    }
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
    services: ["Flood-resilient landscaping", "River view optimisation", "Waterside decking and terraces", "Elegant riverside gardens"],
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
    { name: "Fencing & Decking", href: "/services/fencing-decking" },
    { name: "Artificial Grass", href: "/services/artificial-grass" },
  ];

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero Section */}
      <section className="relative py-24 px-6 bg-gradient-to-br from-slate-900 via-emerald-900 to-slate-900">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-emerald-400 font-semibold tracking-widest uppercase mb-4">Service Area</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Landscaping in {area.fullName}
          </h1>
          <p className="text-xl text-gray-300 leading-relaxed mb-8">
            Premium landscaping, resin driveways, and outdoor transformations for discerning homeowners in {area.name}.
          </p>
          <Link
            href="/contact"
            className="inline-block px-10 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105 text-lg"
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
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Your Local Landscaping Experts in {area.name}
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed text-lg">
                <p>{area.intro}</p>
                <p>{area.characteristics}</p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] bg-gradient-to-br from-emerald-800 to-emerald-900 rounded-2xl flex items-center justify-center">
                <p className="text-emerald-300 text-lg">[{area.name} Project Image]</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Local Services */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-emerald-600 font-semibold tracking-widest uppercase mb-3">Our Services</p>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">What We Offer in {area.name}</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {area.services.map((service) => (
              <div key={service} className="flex items-center gap-4 p-6 bg-white rounded-xl">
                <span className="text-emerald-600 text-2xl">✓</span>
                <span className="text-gray-800 font-medium text-lg">{service}</span>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => (
              <Link
                key={service.name}
                href={service.href}
                className="p-6 bg-white rounded-xl text-center hover:shadow-lg transition-shadow group"
              >
                <h3 className="font-bold text-gray-900 group-hover:text-emerald-600 transition-colors">
                  {service.name}
                </h3>
                <p className="text-emerald-600 text-sm mt-2">Learn more →</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      {area.testimonial && (
        <section className="py-24 px-6 bg-emerald-900">
          <div className="max-w-4xl mx-auto text-center">
            <div className="text-yellow-400 text-2xl mb-6">★★★★★</div>
            <blockquote className="text-2xl md:text-3xl text-white font-light leading-relaxed mb-8">
              &ldquo;{area.testimonial.text}&rdquo;
            </blockquote>
            <p className="text-emerald-400 font-medium">{area.testimonial.name}</p>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-24 px-6 bg-gradient-to-br from-gray-900 to-emerald-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Transform Your {area.name} Property?
          </h2>
          <p className="text-xl text-gray-300 mb-10">
            Contact us today for a free, no-obligation consultation and quote.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="px-10 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105 text-lg"
            >
              Get a Free Quote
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

      {/* Other Areas */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-600 mb-6">We also serve nearby areas:</p>
          <div className="flex flex-wrap justify-center gap-3">
            {Object.entries(areaData)
              .filter(([slug]) => slug !== areaSlug)
              .slice(0, 5)
              .map(([slug, data]) => (
                <Link
                  key={slug}
                  href={`/areas/${slug}`}
                  className="px-4 py-2 bg-white border border-gray-200 rounded-full hover:border-emerald-600 hover:text-emerald-600 transition-all duration-300 text-sm"
                >
                  {data.name}
                </Link>
              ))}
            <Link
              href="/areas"
              className="px-4 py-2 bg-emerald-600 text-white rounded-full hover:bg-emerald-700 transition-all duration-300 text-sm"
            >
              View all areas →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
