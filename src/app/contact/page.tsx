"use client";

import { useState } from "react";
import type { Metadata } from "next";

const contactInfo = [
  {
    icon: "📞",
    title: "Phone",
    details: "07760 534801",
    subtext: "Mon-Fri 8am-6pm, Sat 9am-4pm",
    href: "tel:07760534801",
  },
  {
    icon: "✉️",
    title: "Email",
    details: "hallslandscape@icloud.com",
    subtext: "We reply within 24 hours",
    href: "mailto:hallslandscape@icloud.com",
  },
  {
    icon: "💬",
    title: "WhatsApp",
    details: "Message us on WhatsApp",
    subtext: "Quick responses",
    href: "https://wa.me/447557996465",
  },
  {
    icon: "📍",
    title: "Location",
    details: "Windsor, Berkshire",
    subtext: "Serving all surrounding areas",
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    postcode: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-black pt-20">
      {/* Hero Section */}
      <section className="relative py-24 px-6 bg-gradient-to-br from-black via-zinc-900 to-black">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-amber-400 font-semibold tracking-widest uppercase mb-4">Contact Us</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Let&apos;s Discuss Your Project
          </h1>
          <p className="text-xl text-gray-300 leading-relaxed">
            Get in touch for a free, no-obligation quote. We&apos;d love to hear about your vision.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">Get a Free Quote</h2>
              <p className="text-gray-400 mb-8">
                Fill in the form below and we&apos;ll get back to you within 24 hours to discuss your project.
              </p>

              {submitted ? (
                <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-8 text-center">
                  <div className="text-5xl mb-4">✓</div>
                  <h3 className="text-2xl font-bold text-amber-300 mb-2">Thank You!</h3>
                  <p className="text-amber-400">
                    We&apos;ve received your enquiry and will be in touch within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        required
                        className="w-full px-4 py-3 border border-white/20 bg-black text-white rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors"
                        placeholder="John Smith"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        required
                        className="w-full px-4 py-3 border border-white/20 bg-black text-white rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        required
                        className="w-full px-4 py-3 border border-white/20 bg-black text-white rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors"
                        placeholder="07123 456 789"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>
                    <div>
                      <label htmlFor="postcode" className="block text-sm font-medium text-gray-300 mb-2">
                        Postcode *
                      </label>
                      <input
                        type="text"
                        id="postcode"
                        required
                        className="w-full px-4 py-3 border border-white/20 bg-black text-white rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors"
                        placeholder="SL4 1AB"
                        value={formData.postcode}
                        onChange={(e) => setFormData({ ...formData, postcode: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-gray-300 mb-2">
                      Service Interested In
                    </label>
                    <select
                      id="service"
                      className="w-full px-4 py-3 border border-white/20 bg-black text-white rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors"
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    >
                      <option value="">Select a service...</option>
                      <option value="resin-driveways">Resin Driveways & Surfacing</option>
                      <option value="landscaping">Landscaping</option>
                      <option value="fencing">Fencing</option>
                      <option value="artificial-grass">Artificial Grass</option>
                      <option value="multiple">Multiple Services</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                      Tell Us About Your Project *
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      className="w-full px-4 py-3 border border-white/20 bg-black text-white rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors resize-none"
                      placeholder="Please describe your project, including any specific requirements, timelines, or questions you may have..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full px-8 py-4 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-[1.02] text-lg"
                  >
                    Send Enquiry
                  </button>

                  <p className="text-sm text-gray-500 text-center">
                    By submitting this form, you agree to our privacy policy.
                  </p>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">Get in Touch</h2>
              <p className="text-gray-400 mb-8">
                Prefer to speak directly? Give us a call or send an email. We&apos;re always happy to help.
              </p>

              <div className="space-y-6 mb-12">
                {contactInfo.map((item) => {
                  const content = (
                    <>
                      <div className="text-3xl">{item.icon}</div>
                      <div>
                        <h3 className="font-semibold text-white">{item.title}</h3>
                        <p className="text-amber-400 font-medium text-lg">{item.details}</p>
                        <p className="text-gray-400 text-sm">{item.subtext}</p>
                      </div>
                    </>
                  );
                  
                  return item.href ? (
                    <a
                      key={item.title}
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="flex items-start gap-4 p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/5 transition-colors group"
                    >
                      {content}
                    </a>
                  ) : (
                    <div key={item.title} className="flex items-start gap-4 p-6 bg-white/5 border border-white/10 rounded-2xl">
                      {content}
                    </div>
                  );
                })}
              </div>

              {/* Map Placeholder */}
              <div className="aspect-[4/3] bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center">
                <div className="text-center text-gray-400">
                  <p className="text-lg font-medium">[Google Map]</p>
                  <p className="text-sm">Windsor, Berkshire</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
