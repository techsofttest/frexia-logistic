"use client";

import Image from "next/image";
import { useState } from "react";

export default function GetInTouch() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
  };

  return (
    <section id="contact" className="w-full flex flex-col md:flex-row min-h-[640px]">
      {/* LEFT: Blue form panel */}
      <div className="w-full md:w-1/2 bg-frexia-blue text-white px-6 sm:px-10 md:px-12 lg:px-16 py-16 flex flex-col justify-center gap-8">
        <div>
          <span className="text-orange-200 text-xs font-bold tracking-widest uppercase mb-3 block">Request a Quote</span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl leading-tight mb-2">
            Get a Quote Today
          </h2>
          <p className="text-white text-base">
            Tell us about your cargo and we&apos;ll respond with a competitive rate within 2 business hours.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-white text-xs font-semibold uppercase tracking-wide">Full Name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Smith"
                className="bg-white/10 border border-white/60 rounded-md px-4 py-3 text-white placeholder-white/40 text-sm focus:outline-none focus:border-white/60 focus:bg-white/15 transition-colors"
                required
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-email" className="text-white text-xs font-semibold uppercase tracking-wide">Email Address</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@company.com"
                className="bg-white/10 border border-white/60 rounded-md px-4 py-3 text-white placeholder-white/40 text-sm focus:outline-none focus:border-white/60 focus:bg-white/15 transition-colors"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-phone" className="text-white text-xs font-semibold uppercase tracking-wide">Phone Number</label>
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+971 55 000 0000"
                className="bg-white/10 border border-white/60 rounded-md px-4 py-3 text-white placeholder-white/40 text-sm focus:outline-none focus:border-white/60 focus:bg-white/15 transition-colors"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-service" className="text-white text-xs font-semibold uppercase tracking-wide">Service Type</label>
              <select
                id="contact-service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                className="bg-white/10 border border-white/60 rounded-md px-4 py-3 text-white text-sm focus:outline-none focus:border-white/60 focus:bg-white/15 transition-colors appearance-none cursor-pointer"
              >
                <option value="" className="bg-frexia-blue">Select a service</option>
                <option value="air" className="bg-frexia-blue">Air Freight</option>
                <option value="sea" className="bg-frexia-blue">Sea Freight (FCL/LCL)</option>
                <option value="land" className="bg-frexia-blue">Land Transport</option>
                <option value="customs" className="bg-frexia-blue">Customs Clearance</option>
                <option value="cross" className="bg-frexia-blue">Cross Trade</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="contact-message" className="text-white text-xs font-semibold uppercase tracking-wide">Message / Cargo Details</label>
            <textarea
              id="contact-message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={4}
              placeholder="Describe your shipment requirements..."
              className="bg-white/10 border border-white/60 rounded-md px-4 py-3 text-white placeholder-white/40 text-sm focus:outline-none focus:border-white/60 focus:bg-white/15 transition-colors resize-none"
            />
          </div>

          <button
            type="submit"
            id="contact-submit-btn"
            className="w-full bg-white text-frexia-blue font-bold py-3.5 rounded-md hover:bg-orange-50 transition-colors duration-300 text-sm tracking-wide mt-1"
          >
            Send Request
          </button>
        </form>
      </div>

      {/* RIGHT: Dark panel with ship image */}
      <div className="w-full md:w-1/2 relative flex flex-col justify-end min-h-[420px] md:min-h-full overflow-hidden">
        {/* Background image */}
        <Image
          src="/banner/b2.jpg"
          alt="Partner with Frexia for Logistics"
          fill
          sizes="50vw"
          className="object-cover object-center"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/75" />

        {/* Content overlay at bottom */}
        <div className="relative z-10 p-10 md:p-16 flex flex-col gap-6">
          {/* Icon */}
          <div className="w-16 h-16 bg-frexia-blue rounded-xl flex items-center justify-center">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </div>

          <h3 className="font-heading font-bold text-3xl md:text-4xl text-white leading-tight">
            Partner with us for <span className="italic text-slate-300">Boundless</span> Logistics Solutions
          </h3>

          <p className="text-white text-base leading-relaxed max-w-md">
            Join 500+ businesses worldwide who trust Frexia to move their most critical cargo — reliably, efficiently, and on time.
          </p>

          {/* Contact details */}
          <div className="flex flex-col gap-3 pt-2 border-t border-white/20">
            <a
              href="tel:+971551082212"
              className="flex items-center gap-3 text-white hover:text-white transition-colors text-sm font-medium"
            >
              <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              +971 55 10 82 212
            </a>
            <a
              href="mailto:Info@frexialogistics.com
"
              className="flex items-center gap-3 text-white hover:text-white transition-colors text-sm font-medium"
            >
              <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
                </svg>
              </div>
              Info@frexialogistics.com

            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
