import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Areas We Cover | Andy's Landscaping Windsor",
  description: "Andy's Landscaping serves Windsor, Ascot, Sunningdale, Virginia Water, Eton, Bray, and surrounding affluent areas. Premium landscaping services near you.",
};

const areas = [
  {
    name: "Windsor & Old Windsor",
    slug: "windsor",
    description: "Our home base. From Windsor Castle's environs to the riverside properties of Old Windsor, we've transformed countless gardens in this historic town.",
    highlight: "Primary Service Area",
  },
  {
    name: "Ascot",
    slug: "ascot",
    description: "Home to the famous racecourse and some of Berkshire's most impressive estates. We specialise in large-scale projects befitting these prestigious properties.",
    highlight: "Large Estate Specialists",
  },
  {
    name: "Sunningdale",
    slug: "sunningdale",
    description: "The exclusive neighbourhood surrounding Sunningdale Golf Club demands the highest standards. We're proud to serve many of these exceptional properties.",
    highlight: "Golf Course Surrounds",
  },
  {
    name: "Virginia Water",
    slug: "virginia-water",
    description: "Including the world-famous Wentworth Estate. Our team has extensive experience with the unique requirements of these elite properties.",
    highlight: "Wentworth Estate",
  },
  {
    name: "Eton",
    slug: "eton",
    description: "Historic properties with character require a sensitive touch. We understand how to enhance period gardens while respecting their heritage.",
    highlight: "Heritage Properties",
  },
  {
    name: "Bray",
    slug: "bray",
    description: "The Thames-side village famous for its restaurants and beautiful riverside homes. Waterfront properties a speciality.",
    highlight: "Riverside Specialists",
  },
  {
    name: "Englefield Green",
    slug: "englefield-green",
    description: "This charming village on the edge of Windsor Great Park features beautiful family homes with gardens to match.",
    highlight: "Village Gardens",
  },
  {
    name: "Datchet",
    slug: "datchet",
    description: "Another beautiful Thames-side village with a mix of period cottages and impressive riverside properties.",
    highlight: "Thames-side Living",
  },
  {
    name: "Holyport",
    slug: "holyport",
    description: "Close to the polo clubs and featuring a mix of traditional village properties and equestrian estates.",
    highlight: "Equestrian Properties",
  },
  {
    name: "Maidenhead Riverside",
    slug: "maidenhead",
    description: "The prestigious riverside areas of Maidenhead feature stunning waterfront properties and beautiful gardens.",
    highlight: "Waterfront Gardens",
  },
];

export default function AreasPage() {
  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero Section */}
      <section className="relative py-24 px-6 bg-gradient-to-br from-slate-900 via-emerald-900 to-slate-900">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-emerald-400 font-semibold tracking-widest uppercase mb-4">Service Areas</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Areas We Cover
          </h1>
          <p className="text-xl text-gray-300 leading-relaxed">
            Proudly serving Windsor and the surrounding prestigious communities of Berkshire and Surrey.
          </p>
        </div>
      </section>

      {/* Areas Grid */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {areas.map((area) => (
              <Link
                key={area.slug}
                href={`/areas/${area.slug}`}
                className="group p-8 bg-gray-50 rounded-2xl hover:bg-emerald-50 transition-all duration-300 border border-transparent hover:border-emerald-200"
              >
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-2xl font-bold text-gray-900 group-hover:text-emerald-700 transition-colors">
                    {area.name}
                  </h2>
                  <span className="text-xs bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full">
                    {area.highlight}
                  </span>
                </div>
                <p className="text-gray-600 leading-relaxed mb-4">{area.description}</p>
                <span className="text-emerald-600 font-semibold inline-flex items-center gap-2 group-hover:gap-3 transition-all">
                  View services in {area.name.split(" ")[0]} <span>→</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Don&apos;t See Your Area?
          </h2>
          <p className="text-xl text-gray-600 mb-10">
            We cover a wide area across Berkshire and Surrey. Get in touch and we&apos;ll let you know if we can help.
          </p>
          <Link
            href="/contact"
            className="inline-block px-10 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105 text-lg"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}
