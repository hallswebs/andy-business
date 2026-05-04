"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";

const projects = [
  { id: 1,  title: "Silver Grey Resin Bound Driveway",  location: "Windsor",          category: "Resin Driveways",  image: "/Images/IMG_2494.jpeg" },
  { id: 2,  title: "Toffee Blend Resin Driveway",       location: "Sunningdale",       category: "Resin Driveways",  image: "/Images/IMG_3290.jpeg" },
  { id: 3,  title: "Complete Garden Landscaping",        location: "Ascot",             category: "Landscaping",      image: "/Images/IMG_4761.jpeg" },
  { id: 4,  title: "Charcoal Resin with Pattern Border", location: "Virginia Water",    category: "Resin Driveways",  image: "/Images/IMG_5305.jpeg" },
  { id: 5,  title: "Premium Fencing Installation",       location: "Eton",              category: "Fencing",          image: "/Images/IMG_5454.jpeg" },
  { id: 6,  title: "Large Estate Resin Installation",    location: "Bray",              category: "Resin Driveways",  image: "/Images/IMG_6030.jpeg" },
  { id: 7,  title: "Artificial Lawn Installation",       location: "Maidenhead",        category: "Artificial Grass", image: "/Images/IMG_6342.jpeg" },
  { id: 8,  title: "Contemporary Fencing Project",       location: "Englefield Green",  category: "Fencing",          image: "/Images/IMG_7236.jpeg" },
  { id: 9,  title: "Garden Redesign & Planting",         location: "Datchet",           category: "Landscaping",      image: "/Images/76c77a9f-0f5f-443c-aa66-78103c32ab4c.JPG" },
  { id: 10, title: "Commercial Resin Surfacing",         location: "Windsor",           category: "Resin Driveways",  image: "/Images/789C7579-97AE-4BC1-862F-058DB01EC2CE.JPG" },
  { id: 11, title: "Pet-Friendly Artificial Lawn",       location: "Sunningdale",       category: "Artificial Grass", image: "/Images/AFAAC907-5120-477E-A856-DD22ECB499F8.JPG" },
  { id: 12, title: "Resin Bound Driveway",               location: "Windsor",           category: "Resin Driveways",  image: "/Images/image0001.jpeg" },
  { id: 13, title: "Resin Driveway",                     location: "Gerrards Cross",    category: "Resin Driveways",  image: "/Images/gerards cross.jpg" },
  { id: 14, title: "Resin Driveway",                     location: "Gerrards Cross",    category: "Resin Driveways",  image: "/Images/resin drive gerrards x.jpg" },
  { id: 15, title: "Resin Bound Driveway",               location: "Berkshire",         category: "Resin Driveways",  image: "/Images/image00001.jpeg" },
  { id: 16, title: "Resin Bound Driveway",               location: "Berkshire",         category: "Resin Driveways",  image: "/Images/image00006.jpeg" },
  { id: 17, title: "Resin Bound Driveway",               location: "Berkshire",         category: "Resin Driveways",  image: "/Images/image00007.jpeg" },
  { id: 18, title: "Resin Bound Driveway",               location: "Berkshire",         category: "Resin Driveways",  image: "/Images/image00008.jpeg" },
  { id: 19, title: "Resin Bound Driveway",               location: "Berkshire",         category: "Resin Driveways",  image: "/Images/image00009.jpeg" },
  { id: 20, title: "Landscaping Project",                location: "Berkshire",         category: "Landscaping",      image: "/Images/image0002.jpeg" },
  { id: 21, title: "Landscaping Project",                location: "Berkshire",         category: "Landscaping",      image: "/Images/image0003.jpeg" },
  { id: 22, title: "Garden Design",                      location: "Berkshire",         category: "Landscaping",      image: "/Images/image0004.png" },
  { id: 23, title: "Outdoor Project",                    location: "Berkshire",         category: "Landscaping",      image: "/Images/image0005.jpeg" },
  { id: 25, title: "Outdoor Project",                    location: "Berkshire",         category: "Landscaping",      image: "/Images/image0007.jpeg" },
  { id: 26, title: "Outdoor Project",                    location: "Berkshire",         category: "Landscaping",      image: "/Images/image0009.jpeg" },
  { id: 27, title: "Outdoor Project",                    location: "Berkshire",         category: "Landscaping",      image: "/Images/image0010.jpeg" },
  { id: 28, title: "Resin Bound Driveway",               location: "Plymouth",          category: "Resin Driveways",  image: "/Images/resin-bound-drives-in-plymouth.png" },
];

export default function PortfolioCarousel() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const prev = useCallback(() => {
    setCurrent((c) => (c === 0 ? projects.length - 1 : c - 1));
  }, []);

  const next = useCallback(() => {
    setCurrent((c) => (c === projects.length - 1 ? 0 : c + 1));
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, 4000);
    return () => clearInterval(timer);
  }, [paused, next]);

  return (
    <section
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Main slide */}
      <div className="relative w-full h-[75vh] min-h-[500px] overflow-hidden bg-black">
        {projects.map((project, i) => (
          <div
            key={project.id}
            className={`absolute inset-0 transition-opacity duration-700 ${
              i === current ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-contain"
              sizes="100vw"
              priority={i === 0}
            />
          </div>
        ))}

        {/* Prev / Next arrows */}
        <button
          onClick={prev}
          aria-label="Previous"
          className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-black/50 hover:bg-gold-500 border border-white/20 hover:border-gold-500 text-white flex items-center justify-center transition-all duration-300"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </button>
        <button
          onClick={next}
          aria-label="Next"
          className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-black/50 hover:bg-gold-500 border border-white/20 hover:border-gold-500 text-white flex items-center justify-center transition-all duration-300"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </button>
      </div>

      {/* Dot indicators + counter */}
      <div className="flex items-center justify-center gap-3 py-6 bg-charcoal-900">
        {projects.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`rounded-full transition-all duration-300 ${
              i === current
                ? "w-8 h-2 bg-gold-400"
                : "w-2 h-2 bg-white/30 hover:bg-white/60"
            }`}
          />
        ))}
        <span className="text-stone-500 text-sm ml-4">
          {current + 1} / {projects.length}
        </span>
      </div>

      {/* Thumbnail strip */}
      <div className="bg-charcoal-900 px-6 pb-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {projects.map((project, i) => (
              <button
                key={project.id}
                onClick={() => setCurrent(i)}
                className={`relative shrink-0 w-28 h-20 md:w-36 md:h-24 rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                  i === current
                    ? "border-gold-400 opacity-100"
                    : "border-transparent opacity-50 hover:opacity-80"
                }`}
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover"
                  sizes="144px"
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
