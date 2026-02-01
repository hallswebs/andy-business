import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portfolio | Andy's Landscaping Windsor",
  description: "Browse our portfolio of stunning landscaping transformations, resin driveways, and outdoor projects across Windsor, Ascot, and the surrounding areas.",
};

const projects = [
  {
    id: 1,
    title: "Victorian Estate Transformation",
    location: "Virginia Water",
    category: "Landscaping",
    description: "Complete garden redesign featuring new lawn, mature planting, and a stunning Indian sandstone patio.",
  },
  {
    id: 2,
    title: "Contemporary Resin Driveway",
    location: "Sunningdale",
    category: "Resin Driveways",
    description: "A sleek toffee-blend resin driveway with contrasting charcoal edging for a modern finish.",
  },
  {
    id: 3,
    title: "Family Garden Retreat",
    location: "Ascot",
    category: "Landscaping",
    description: "Child-friendly garden with artificial lawn, composite decking, and integrated play area.",
  },
  {
    id: 4,
    title: "Luxury Composite Decking",
    location: "Windsor",
    category: "Fencing & Decking",
    description: "Multi-level composite deck with glass balustrades and integrated lighting.",
  },
  {
    id: 5,
    title: "Low-Maintenance Front Garden",
    location: "Eton",
    category: "Artificial Grass",
    description: "Premium artificial lawn with decorative slate borders and contemporary planting.",
  },
  {
    id: 6,
    title: "Grand Entrance Driveway",
    location: "Bray",
    category: "Resin Driveways",
    description: "Expansive resin-bound driveway with feature circle and matching pathways.",
  },
  {
    id: 7,
    title: "Riverside Garden Design",
    location: "Maidenhead",
    category: "Landscaping",
    description: "Stunning riverside garden with tiered planting and natural stone features.",
  },
  {
    id: 8,
    title: "Premium Cedar Fencing",
    location: "Englefield Green",
    category: "Fencing & Decking",
    description: "Bespoke Western Red Cedar fencing with matching gates and pergola.",
  },
  {
    id: 9,
    title: "Pet-Friendly Garden",
    location: "Datchet",
    category: "Artificial Grass",
    description: "Durable artificial lawn designed for active dogs, with secure fencing.",
  },
];

const categories = ["All", "Resin Driveways", "Landscaping", "Fencing & Decking", "Artificial Grass"];

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero Section */}
      <section className="relative py-24 px-6 bg-gradient-to-br from-slate-900 via-emerald-900 to-slate-900">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-emerald-400 font-semibold tracking-widest uppercase mb-4">Our Work</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Portfolio
          </h1>
          <p className="text-xl text-gray-300 leading-relaxed">
            Browse our recent projects and see the quality of our craftsmanship for yourself.
          </p>
        </div>
      </section>

      {/* Filter */}
      <section className="py-8 px-6 border-b border-gray-100 sticky top-[73px] bg-white z-40">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                className="px-6 py-2 rounded-full border border-gray-200 hover:border-emerald-600 hover:text-emerald-600 transition-all duration-300 font-medium text-sm"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div
                key={project.id}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[4/3] bg-gradient-to-br from-emerald-800 to-emerald-900 rounded-2xl overflow-hidden mb-4">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <p className="text-emerald-300 text-sm">[Before/After Image]</p>
                  </div>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                    <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity font-medium">
                      View Project →
                    </span>
                  </div>
                </div>
                <div>
                  <p className="text-emerald-600 text-sm font-medium mb-1">{project.category}</p>
                  <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-500 text-sm mb-2">📍 {project.location}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{project.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Like What You See?
          </h2>
          <p className="text-xl text-gray-600 mb-10">
            Let us create something beautiful for your property too.
          </p>
          <Link
            href="/contact"
            className="inline-block px-10 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105 text-lg"
          >
            Get a Free Quote
          </Link>
        </div>
      </section>
    </div>
  );
}
