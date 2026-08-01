"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Button from "../ui/Button";

export default function IndustriesServe() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    {
      src: "/industries-img/Aerospace Logistics.png",
      alt: "Aerospace Logistics",
      title: "Aircraft Spare & AOG",
      desc: "Your trusted partner for specialized aerospace logistics, from routine aircraft spare parts to 24/7 AOG emergency response."
    },
    {
      src: "/industries-img/Healthcare & Pharmaceuticals.png",
      alt: "Healthcare & Pharmaceuticals",
      title: "Healthcare & Pharmaceuticals",
      desc: "Securing cold-chain integrity and regulatory compliance for sensitive medical supplies and life-saving pharmaceuticals."
    },
    {
      src: "/industries-img/Oil & Gas.png",
      alt: "Oil & Gas",
      title: "Oil & Gas",
      desc: "Moving heavy machinery and hazardous materials safely to remote locations under strict global safety protocols."
    },
    {
      src: "/industries-img/Technology & Manufacturing.png",
      alt: "Technology & Manufacturing",
      title: "Technology & Manufacturing",
      desc: "Protecting high-value electronics and semiconductors with high-security transit and rapid global distribution networks."
    },
    {
      src: "/industries-img/Manufacturing.png",
      alt: "Manufacturing",
      title: "Manufacturing",
      desc: "Streamlining raw material flow and finished goods distribution with precise, just-in-time delivery schedules."
    },
    {
      src: "/industries-img/Automotive.png",
      alt: "Automotive",
      title: "Automotive",
      desc: "Managing complex multi-tier supply chains, time-critical spare parts logistics, and finished vehicle shipping."
    },
    {
      src: "/industries-img/Construction.png",
      alt: "Construction",
      title: "Construction",
      desc: "Delivering oversized equipment, raw materials, and structural components directly to active jobsites on time."
    },
    {
      src: "/industries-img/Food & Beverage.png",
      alt: "Food & Beverage",
      title: "Food & Beverage",
      desc: "Preventing spoilage with cross-docking solutions and temperature-monitored transport to maximize shelf life."
    },
    {
      src: "/industries-img/Dangerous Goods.png",
      alt: "Dangerous Goods",
      title: "Dangerous Goods",
      desc: "We ensure secure, regulatory-compliant global transport for all categories of dangerous goods."
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="relative w-full py-10 overflow-hidden bg-gray-100 text-white">
      {/* Background Shape: 70% width on desktop, positioned on the right */}
      <div className="absolute right-0 top-0 bottom-0 w-full md:w-[70%] bg-[#D64E01] md:rounded-l-[3rem] z-0"></div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16 px-16 md:px-32 relative z-10">
        {/* Left Column: Carousel (transparent PNGs, relative positioning) */}
        <div className="w-full md:w-1/2 relative h-[420px] flex items-center justify-center z-10">
          {/* White Gradient Spotlight Circle behind images */}
          <div
            className="absolute -right-8 w-[340px] h-[340px] rounded-full pointer-events-none z-0 opacity-70 bg-gradient-to-b from-white to-transparent"
          />

          {slides.map((slide, idx) => (
            <div
              key={slide.src}
              className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out flex items-center justify-center ${idx === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
                }`}
            >
              <div className="relative w-full h-full max-w-[400px] max-h-[400px] aspect-square">
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-contain"
                  priority={idx === 0}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Right Column: Text Content */}
        <div className="w-full md:w-1/2 flex flex-col justify-center text-white z-10 min-h-[300px]">
          <h2 className="font-heading font-bold text-xs md:text-sm tracking-widest uppercase text-orange-200 mb-6">
            Industries We <span className="italic text-white">Serve</span>
          </h2>

          <div className="min-h-[200px] flex flex-col justify-start">
            <h3 className="font-heading font-bold text-4xl md:text-5xl mb-4 text-white leading-tight">
              {slides[currentSlide].title}
            </h3>
            <p className="text-gray-100 text-lg md:text-xl leading-relaxed font-medium">
              {slides[currentSlide].desc}
            </p>
          </div>

          {/* <div className="flex items-center gap-4 cursor-pointer group mt-4 self-start">
            <span className="text-sm font-semibold text-white group-hover:text-frexia-dark transition-colors">
              Detailed Industry<br />Capabilities
            </span>
            <Button variant="circle-icon-white-static" className="group-hover:bg-frexia-dark group-hover:text-white">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </Button>
          </div> */}

          {/* Carousel Navigation (Indicators and Controls) */}
          <div className="flex items-center gap-6 mt-8 pt-4 border-t border-white/20">
            {/* Dots Indicators */}
            <div className="flex gap-2">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${idx === currentSlide ? "bg-white w-[28px]" : "w-1.5 bg-white/40 hover:bg-white/60"
                    }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            {/* Prev/Next Buttons */}
            <div className="flex gap-3 ml-auto">
              <button
                onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)}
                className="w-14 h-14 rounded-full bg-white text-[#D64E01] flex items-center justify-center hover:bg-orange-50 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
                aria-label="Previous slide"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
              </button>
              <button
                onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
                className="w-14 h-14 rounded-full bg-white text-[#D64E01] flex items-center justify-center hover:bg-orange-50 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
                aria-label="Next slide"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
