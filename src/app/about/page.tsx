import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Story | Halls Landscape Construction",
  description: "Meet Andrew Hall — former British Airways Aircraft Maintenance Engineer turned master landscaper. Precision-led landscaping across London and the South East.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-charcoal-900 pt-20">

      {/* Hero */}
      <section className="relative py-28 px-6 bg-gradient-to-br from-black via-charcoal-800 to-black overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gold-500 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
        </div>
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <p className="text-gold-400 font-semibold tracking-widest uppercase mb-4 text-sm">Our Story</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Engineering Precision.<br className="hidden md:block" /> Landscaping Passion.
          </h1>
        </div>
      </section>

      {/* Section 1 — The Foundation */}
      <section className="py-24 px-6 bg-charcoal-950">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-gold-400 font-semibold tracking-widest uppercase mb-3 text-sm">The Foundation</p>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-snug">
                From the Hangar<br />to the Driveway
              </h2>
              <div className="space-y-4 text-stone-400 leading-relaxed text-lg">
                <p>
                  Andrew Hall spent years as a licenced <span className="text-white font-medium">Aircraft Maintenance Engineer at British Airways</span> — a role where precision isn&apos;t a preference, it&apos;s a requirement. Operating within one of the most rigorous quality-control environments in the world left a permanent mark on how he approaches every task.
                </p>
                <p>
                  In aviation, there is no margin for error. That environment doesn&apos;t just teach you skills — it rewires how you think. It makes cutting corners feel physically impossible.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden">
                <Image src="/Images/IMG_4761.jpeg" alt="Andrew Hall on site" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-gold-400 text-xs tracking-widest uppercase font-semibold mb-1">Andrew Hall</p>
                  <p className="text-white font-semibold">Founder &amp; Lead Craftsman</p>
                </div>
              </div>
              <div className="absolute -bottom-5 -left-5 bg-charcoal-800 border border-gold-500/30 rounded-xl p-4 shadow-2xl">
                <p className="text-gold-400 text-2xl font-bold">10+</p>
                <p className="text-stone-400 text-xs font-medium">Years in Landscaping</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2 — The Leap */}
      <section className="py-24 px-6 bg-charcoal-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="grid grid-cols-2 gap-3 order-2 lg:order-1">
              <div className="relative aspect-square rounded-xl overflow-hidden">
                <Image src="/Images/IMG_3290.jpeg" alt="Team working on project" fill className="object-cover" sizes="25vw" />
              </div>
              <div className="relative aspect-square rounded-xl overflow-hidden mt-8">
                <Image src="/Images/gerards cross.jpg" alt="Resin driveway installation" fill className="object-cover" sizes="25vw" />
              </div>
              <div className="relative aspect-square rounded-xl overflow-hidden">
                <Image src="/Images/IMG_5454.jpeg" alt="Landscaping in progress" fill className="object-cover" sizes="25vw" />
              </div>
              <div className="relative aspect-square rounded-xl overflow-hidden mt-8">
                <Image src="/Images/IMG_2494.jpeg" alt="Finished driveway project" fill className="object-cover" sizes="25vw" />
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <p className="text-gold-400 font-semibold tracking-widest uppercase mb-3 text-sm">The Leap</p>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-snug">
                A Career Built<br />Outdoors
              </h2>
              <div className="space-y-4 text-stone-400 leading-relaxed text-lg">
                <p>
                  The move from British Airways to landscaping was a pursuit of permanence. Aviation gave Andrew the discipline; landscaping gave him the canvas. He applied the same rigour to understanding materials — why some resin driveways fail within five years, what sub-base preparation truly means for long-term performance.
                </p>
                <p>
                  Clients noticed the difference immediately. A thoroughness in preparation, a confidence that came from someone who understood why every step mattered. Word spread — not through advertising, but through results.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 — The Ethos */}
      <section className="py-24 px-6 bg-charcoal-950">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-gold-400 font-semibold tracking-widest uppercase mb-3 text-sm">The Ethos</p>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-snug">
                Excellence Set<br />in Stone
              </h2>
              <div className="space-y-4 text-stone-400 leading-relaxed text-lg">
                <p>
                  Halls operates with no subcontractors. Every project is delivered by the Halls team — from first survey to final sweep. Andrew is on-site for every job, holding the same standard he kept at British Airways, where signing something off meant staking your licence on it.
                </p>
                <p>
                  The philosophy has never changed: prepare the groundwork properly, use the right materials, and build something that performs as well in ten years as it does the day it&apos;s completed.
                </p>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-3">
                {[
                  { label: "No Subcontractors", desc: "Our team, every project." },
                  { label: "Aerospace Mindset", desc: "Trained where errors cost lives." },
                  { label: "Premium Materials", desc: "UV-stable resins. Sourced aggregates." },
                  { label: "10-Year Guarantee", desc: "We stand behind our work." },
                ].map((p) => (
                  <div key={p.label} className="border border-white/10 rounded-xl p-4 hover:border-gold-500/30 transition-colors duration-300">
                    <p className="text-white font-semibold text-sm mb-1">{p.label}</p>
                    <p className="text-stone-500 text-xs">{p.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
                <Image src="/Images/resin drive gerrards x.jpg" alt="Halls team on site" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              </div>
              <div className="absolute -top-5 -right-5 bg-charcoal-800 border border-gold-500/30 rounded-xl p-4 shadow-2xl">
                <p className="text-gold-400 text-2xl font-bold">500+</p>
                <p className="text-stone-400 text-xs font-medium">Projects Completed</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-6 bg-charcoal-800 border-y border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "500+", label: "Projects Completed" },
              { value: "10+", label: "Years in Business" },
              { value: "10yr", label: "Workmanship Guarantee" },
              { value: "£5m", label: "Public Liability Cover" },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-4xl md:text-5xl font-bold text-gold-400 mb-2">{s.value}</p>
                <p className="text-stone-400 font-medium text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
