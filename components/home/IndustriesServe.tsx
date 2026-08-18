"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function IndustriesServe() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      src: "/industries-img/Aerospace Logistics.png",
      alt: "Aerospace Logistics",
      title: "Aircraft Spare & AOG",
      desc: "Your trusted partner for specialized aerospace logistics, from routine aircraft spare parts to 24/7 AOG emergency response.",
    },
    {
      src: "/industries-img/Healthcare & Pharmaceuticals.png",
      alt: "Healthcare & Pharmaceuticals",
      title: "Healthcare & Pharmaceuticals",
      desc: "Securing cold-chain integrity and regulatory compliance for sensitive medical supplies and life-saving pharmaceuticals.",
    },
    {
      src: "/industries-img/Oil & Gas.png",
      alt: "Oil & Gas",
      title: "Oil & Gas",
      desc: "Moving heavy machinery and hazardous materials safely to remote locations under strict global safety protocols.",
    },
    {
      src: "/industries-img/Technology & Manufacturing.png",
      alt: "Technology & Manufacturing",
      title: "Technology & Manufacturing",
      desc: "Protecting high-value electronics and semiconductors with high-security transit and rapid global distribution networks.",
    },
    {
      src: "/industries-img/Manufacturing.png",
      alt: "Manufacturing",
      title: "Manufacturing",
      desc: "Continuous manufacturing depends on a reliable flow of raw materials and the timely distribution of finished goods. At Frexia Logistic, we design tailored supply chain solutions that connect road freight, ocean shipping, and bonded warehousing to keep your operations running efficiently. Our integrated approach helps optimize inventory flow, improve plant throughput, and minimize downtime.",
    },
    {
      src: "/industries-img/Automotive.png",
      alt: "Automotive",
      title: "Automotive",
      desc: "Managing complex multi-tier supply chains, time-critical spare parts logistics, and finished vehicle shipping.",
    },
    {
      src: "/industries-img/Construction.png",
      alt: "Construction",
      title: "Construction",
      desc: "Delivering oversized equipment, raw materials, and structural components directly to active jobsites on time.",
    },
    {
      src: "/industries-img/Food & Beverage.png",
      alt: "Food & Beverage",
      title: "Food & Beverage",
      desc: "Preventing spoilage with cross-docking solutions and temperature-monitored transport to maximize shelf life.",
    },
    {
      src: "/industries-img/Dangerous Goods.png",
      alt: "Dangerous Goods",
      title: "Dangerous Goods",
      desc: "We ensure secure, regulatory-compliant global transport for all categories of dangerous goods.",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="bg-frexia-blue text-white w-full py-16 sm:py-20 px-6 sm:px-12 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12 md:gap-16">
        {/* Left: image carousel */}
        <div className="w-full md:w-1/2 relative h-[300px] sm:h-[350px] md:h-[400px] flex items-center justify-center">
          {/* Circular glow behind image */}
          <div className="absolute w-[300px] h-[300px] md:w-[360px] md:h-[360px] rounded-full bg-white/10 blur-2xl pointer-events-none" />
          {slides.map((slide, idx) => (
            <div
              key={slide.src}
              className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out flex items-center justify-center ${idx === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
                }`}
            >
              <div className="relative w-full h-full max-w-[280px] max-h-[280px] sm:max-w-[340px] sm:max-h-[340px] md:max-w-[380px] md:max-h-[380px]">
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 380px"
                  className="object-contain drop-shadow-2xl"
                  priority={idx === 0}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Right: text */}
        <div className="w-full md:w-1/2 flex flex-col gap-6 text-center md:text-left">
          <span className="text-white/90 text-xs font-bold tracking-widest uppercase">Industries We Serve</span>

          <div className="min-h-[200px] sm:min-h-[180px] flex flex-col justify-start">
            <h2 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-white leading-tight mb-4">
              {slides[currentSlide].title}
            </h2>
            <p className="text-white/90 text-base sm:text-lg leading-relaxed line-clamp-3">
              {slides[currentSlide].desc}
            </p>
          </div>

          {/* Navigation */}
          <div className="flex flex-col-reverse sm:flex-row items-center gap-6 sm:gap-5 pt-6 border-t border-white/20">
            {/* Dots */}
            <div className="flex gap-2 flex-1 flex-wrap">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${idx === currentSlide ? "bg-white w-7" : "w-1.5 bg-white/30 hover:bg-white/60"
                    }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            {/* Prev/Next */}
            <div className="flex gap-3">
              <button
                onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)}
                className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border-2 border-white/30 flex items-center justify-center hover:bg-white/10 hover:border-white transition-all duration-300 cursor-pointer"
                aria-label="Previous"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
                className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white text-frexia-blue flex items-center justify-center hover:bg-orange-50 transition-all duration-300 cursor-pointer"
                aria-label="Next"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
