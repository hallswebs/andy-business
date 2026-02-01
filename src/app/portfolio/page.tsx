import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portfolio | Halls Landscape Construction Windsor",
  description: "Browse our portfolio of stunning landscaping transformations, resin driveways, and outdoor projects across Windsor, Ascot, and the surrounding areas.",
};

const projects = [
  {
    id: 1,
    title: "Silver Grey Resin Bound Driveway",
    location: "Windsor",
    category: "Resin Driveways",
    description: "Stunning silver grey resin bound driveway with smooth finish. Replaced old tarmac for a modern, permeable surface.",
    image: "/Images/IMG_2494.jpeg",
  },
  {
    id: 2,
    title: "Toffee Blend Resin Driveway",
    location: "Sunningdale",
    category: "Resin Driveways",
    description: "Warm toffee blend resin bound surface with charcoal block edging. A beautiful contrast that enhances kerb appeal.",
    image: "/Images/IMG_3290.jpeg",
  },
  {
    id: 3,
    title: "Complete Garden Landscaping",
    location: "Ascot",
    category: "Landscaping",
    description: "Full garden transformation featuring new lawn, mature planting beds, decorative borders and outdoor lighting.",
    image: "/Images/IMG_4761.jpeg",
  },
  {
    id: 4,
    title: "Charcoal Resin with Pattern Border",
    location: "Virginia Water",
    category: "Resin Driveways",
    description: "Premium charcoal resin driveway featuring decorative pattern border and matching pathways.",
    image: "/Images/IMG_5305.jpeg",
  },
  {
    id: 5,
    title: "Premium Composite Decking",
    location: "Eton",
    category: "Fencing & Decking",
    description: "Multi-level composite deck with integrated lighting, glass balustrades and premium cedar fencing.",
    image: "/Images/IMG_5454.jpeg",
  },
  {
    id: 6,
    title: "Large Estate Resin Installation",
    location: "Bray",
    category: "Resin Driveways",
    description: "Expansive resin-bound driveway covering over 200m². Feature circle with contrasting colour for parking area.",
    image: "/Images/IMG_6030.jpeg",
  },
  {
    id: 7,
    title: "Artificial Lawn Installation",
    location: "Maidenhead",
    category: "Artificial Grass",
    description: "Premium artificial grass creating a year-round green lawn. Low maintenance with natural appearance and pet-friendly.",
    image: "/Images/IMG_6342.jpeg",
  },
  {
    id: 8,
    title: "Contemporary Fencing Project",
    location: "Englefield Green",
    category: "Fencing & Decking",
    description: "Bespoke slatted fencing with matching gates. Modern horizontal design for privacy and contemporary aesthetic.",
    image: "/Images/IMG_7236.jpeg",
  },
  {
    id: 9,
    title: "Garden Redesign & Planting",
    location: "Datchet",
    category: "Landscaping",
    description: "Complete garden redesign with new borders, specimen planting, decorative aggregates and garden lighting.",
    image: "/Images/76c77a9f-0f5f-443c-aa66-78103c32ab4c.JPG",
  },
  {
    id: 10,
    title: "Commercial Resin Surfacing",
    location: "Windsor",
    category: "Resin Driveways",
    description: "Hard-wearing resin bound surface for commercial property. Anti-slip finish for safety.",
    image: "/Images/789C7579-97AE-4BC1-862F-058DB01EC2CE.JPG",
  },
  {
    id: 11,
    title: "Pet-Friendly Artificial Lawn",
    location: "Sunningdale",
    category: "Artificial Grass",
    description: "Durable artificial lawn designed for families with pets. Easy to clean with excellent drainage.",
    image: "/Images/AFAAC907-5120-477E-A856-DD22ECB499F8.JPG",
  },
];

const categories = ["All", "Resin Driveways", "Landscaping", "Fencing & Decking", "Artificial Grass"];

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero Section */}
      <section className="relative py-24 px-6 bg-gradient-to-br from-black via-zinc-900 to-black">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-amber-400 font-semibold tracking-widest uppercase mb-4">Our Work</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Resin Driveway Specialists
          </h1>
          <p className="text-xl text-gray-300 leading-relaxed mb-8">
            Browse our stunning resin driveway installations and landscaping transformations across Windsor and surrounding areas.
          </p>
          <a
            href="https://instagram.com/hallslandscapeconstruction"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"/>
            </svg>
            Follow @hallslandscapeconstruction
          </a>
        </div>
      </section>

      {/* Filter */}
      <section className="py-8 px-6 border-b border-gray-100 sticky top-[73px] bg-white z-40">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                className="px-6 py-2 rounded-full border border-gray-200 hover:border-amber-500 hover:text-amber-600 transition-all duration-300 font-medium text-sm"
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
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-4">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                    <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity font-medium">
                      View Project →
                    </span>
                  </div>
                </div>
                <div>
                  <p className="text-amber-600 text-sm font-medium mb-1">{project.category}</p>
                  <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-amber-600 transition-colors">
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
            Let us create a stunning resin driveway for your property too.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-block px-10 py-4 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105 text-lg"
            >
              Get a Free Quote
            </Link>
            <a
              href="https://wa.me/447557996465"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-10 py-4 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105 text-lg"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Message on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Instagram Feed Section */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-amber-400 font-semibold tracking-widest uppercase mb-3">Follow Our Work</p>
            <h2 className="text-4xl font-bold text-white mb-6">@hallslandscapeconstruction</h2>
            <p className="text-xl text-gray-300 mb-8">
              See our latest resin driveway installations and transformations on Instagram
            </p>
            <a
              href="https://instagram.com/hallslandscapeconstruction"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"/>
              </svg>
              View on Instagram
            </a>
          </div>
          
          {/* Instagram Grid with real images */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
            {[
              "/Images/IMG_2494.jpeg",
              "/Images/IMG_3290.jpeg",
              "/Images/IMG_4761.jpeg",
              "/Images/IMG_5305.jpeg",
              "/Images/IMG_5454.jpeg",
              "/Images/IMG_6030.jpeg",
            ].map((img, i) => (
              <a
                key={i}
                href="https://instagram.com/hallslandscapeconstruction"
                target="_blank"
                rel="noopener noreferrer"
                className="aspect-square rounded-lg overflow-hidden group relative"
              >
                <Image
                  src={img}
                  alt={`Resin driveway project ${i + 1}`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 16vw"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-300 flex items-center justify-center">
                  <svg className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63z"/>
                  </svg>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
