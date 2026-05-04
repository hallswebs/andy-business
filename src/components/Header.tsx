"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

const services = [
  { name: "Resin Driveways", href: "/services/resin-driveways" },
  { name: "Landscaping", href: "/services/landscaping" },
  { name: "Fencing", href: "/services/fencing" },
  { name: "Artificial Grass", href: "/services/artificial-grass" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  // Transparent header that darkens on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const closeMenu = () => {
    setMobileMenuOpen(false);
    setServicesOpen(false);
  };

  return (
    <>
    <header className={`fixed top-6 right-6 z-50 transition-all duration-500 rounded-full ${
      scrolled
        ? "bg-charcoal-900/90 backdrop-blur-md border border-white/10"
        : "bg-charcoal-900/40 backdrop-blur-sm border border-white/10"
    }`}>
      <nav className="px-3 py-2">
        <div className="flex items-center justify-end">
          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-2">
            <Link href="/" className="px-4 py-2 rounded-full border border-gold-500/40 hover:border-gold-400 hover:bg-gold-500/10 text-stone-300 hover:text-gold-400 transition-all font-medium text-sm">
              Home
            </Link>
            <Link href="/about" className="px-4 py-2 rounded-full border border-gold-500/40 hover:border-gold-400 hover:bg-gold-500/10 text-stone-300 hover:text-gold-400 transition-all font-medium text-sm">
              About Us
            </Link>

            {/* Services Dropdown */}
            <div className="relative group">
              <button className="px-4 py-2 rounded-full border border-gold-500/40 hover:border-gold-400 hover:bg-gold-500/10 text-stone-300 hover:text-gold-400 transition-all font-medium text-sm flex items-center gap-1">
                Services
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div className="absolute top-full right-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="bg-charcoal-800 rounded-xl shadow-xl border border-white/10 py-2 min-w-[200px]">
                  {services.map((service) => (
                    <Link
                      key={service.name}
                      href={service.href}
                      className="block px-4 py-2 text-stone-300 hover:bg-white/5 hover:text-gold-400 transition-colors"
                    >
                      {service.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link href="/portfolio" className="px-4 py-2 rounded-full border border-gold-500/40 hover:border-gold-400 hover:bg-gold-500/10 text-stone-300 hover:text-gold-400 transition-all font-medium text-sm">
              Portfolio
            </Link>
            <Link href="/areas" className="px-4 py-2 rounded-full border border-gold-500/40 hover:border-gold-400 hover:bg-gold-500/10 text-stone-300 hover:text-gold-400 transition-all font-medium text-sm">
              Areas
            </Link>
            <Link href="/contact" className="px-4 py-2 rounded-full border border-gold-500/40 hover:border-gold-400 hover:bg-gold-500/10 text-stone-300 hover:text-gold-400 transition-all font-medium text-sm">
              Contact
            </Link>
          </div>

          {/* Phone (desktop) */}
          <div className="hidden lg:flex items-center ml-3">
            <a
              href="tel:07760534801"
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-gold-500/40 hover:border-gold-400 hover:bg-gold-500/10 text-stone-300 hover:text-gold-400 transition-all font-medium text-sm"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              07760 534801
            </a>
          </div>

          {/* Mobile: Call icon + Hamburger */}
          <div className="flex items-center gap-1 lg:hidden">
            <a
              href="tel:07760534801"
              className="p-2 text-gold-400"
              aria-label="Call us"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </a>
            <button
              className="p-2 text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu - Full screen overlay */}
      <div
        className={`fixed inset-0 top-[calc(var(--header-h,57px))] bg-charcoal-900 z-40 lg:hidden transition-transform duration-300 ease-in-out ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
        style={{ "--header-h": "57px" } as React.CSSProperties}
      >
        <div className="flex flex-col h-full overflow-y-auto px-6 py-5">
          {/* Nav links */}
          <div className="flex flex-col gap-1">
            <Link
              href="/"
              onClick={closeMenu}
              className="py-3 text-white hover:text-gold-400 transition-colors font-medium text-[15px] border-b border-white/10"
            >
              Home
            </Link>
            <Link
              href="/about"
              onClick={closeMenu}
              className="py-3 text-white hover:text-gold-400 transition-colors font-medium text-[15px] border-b border-white/10"
            >
              About Us
            </Link>

            {/* Services accordion */}
            <button
              onClick={() => setServicesOpen(!servicesOpen)}
              className="py-3 text-white hover:text-gold-400 transition-colors font-medium text-[15px] flex items-center justify-between border-b border-white/10"
            >
              Services
              <svg
                className={`w-4 h-4 transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            <div
              className={`overflow-hidden transition-all duration-200 ${
                servicesOpen ? "max-h-48 opacity-100" : "max-h-0 opacity-0"
              }`}
            >
              <div className="pl-4 pb-1">
                {services.map((service) => (
                  <Link
                    key={service.name}
                    href={service.href}
                    onClick={closeMenu}
                    className="block py-2 text-stone-400 hover:text-gold-400 transition-colors text-sm"
                  >
                    {service.name}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/portfolio"
              onClick={closeMenu}
              className="py-3 text-white hover:text-gold-400 transition-colors font-medium text-[15px] border-b border-white/10"
            >
              Portfolio
            </Link>
            <Link
              href="/areas"
              onClick={closeMenu}
              className="py-3 text-white hover:text-gold-400 transition-colors font-medium text-[15px] border-b border-white/10"
            >
              Areas
            </Link>
            <Link
              href="/contact"
              onClick={closeMenu}
              className="py-3 text-white hover:text-gold-400 transition-colors font-medium text-[15px] border-b border-white/10"
            >
              Contact
            </Link>
          </div>

          {/* Single CTA at the bottom */}
          <div className="mt-auto pt-6 pb-8">
            <Link
              href="/contact"
              onClick={closeMenu}
              className="block w-full py-3 bg-gold-500 hover:bg-gold-400 text-black font-semibold rounded-full transition-all duration-300 text-center text-sm"
            >
              Get a Free Quote
            </Link>
          </div>
        </div>
      </div>
    </header>
    </>
  );
}
