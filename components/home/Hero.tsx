"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  {
    id: 1,
    service: "Air Freight",
    title: "Speed Your\nCargo Worldwide",
    desc: "Priority air cargo solutions connecting every major hub — guaranteed on-time delivery for time-sensitive freight.",
    cta: "Explore Air Freight",
    image: "/hero/s1.png",
  },
  {
    id: 2,
    service: "Sea Freight",
    title: "Ocean-Scale\nLogistics Power",
    desc: "Cost-effective full and part-container shipping across every major ocean trade route with complete cargo visibility.",
    cta: "Explore Sea Freight",
    image: "/hero/s2b.png",
  },
  {
    id: 3,
    service: "Land Transport",
    title: "Reliable\nOverland Freight",
    desc: "Secure door-to-door road and rail freight solutions across domestic and cross-border corridors.",
    cta: "Explore Land Transport",
    image: "/hero/s3.png",
  },
  {
    id: 4,
    service: "Customs Clearance",
    title: "Seamless\nCustoms Clearance",
    desc: "Expert customs brokerage and documentation services ensuring fast, fully compliant import and export processing.",
    cta: "Explore Customs",
    image: "/hero/s4.png",
  },
  {
    id: 5,
    service: "Cross Trade",
    title: "Beyond\nBorders Logistics",
    desc: "Complex third-country trade logistics connecting international origins and destinations without routing through your home country.",
    cta: "Explore Cross Trade",
    image: "/hero/s5.png",
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1); // 1 = forward, -1 = backward

  const goTo = useCallback(
    (idx: number, dir: number) => {
      setDirection(dir);
      setCurrent(idx);
    },
    []
  );

  const prev = useCallback(() => {
    goTo((current - 1 + slides.length) % slides.length, -1);
  }, [current, goTo]);

  const next = useCallback(() => {
    goTo((current + 1) % slides.length, 1);
  }, [current, goTo]);

  // Auto-advance every 5s
  useEffect(() => {
    const t = setInterval(() => next(), 5500);
    return () => clearInterval(t);
  }, [next]);

  const slide = slides[current];

  const variants = {
    enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 80 : -80 }),
    center: { opacity: 1, x: 0 },
    exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -80 : 80 }),
  };

  return (
    <section className="relative w-full min-h-[60vh] sm:min-h-[75vh] md:min-h-[92vh] flex items-stretch overflow-hidden bg-frexia-dark">
      {/* ── Background image (crossfade) ── */}
      <AnimatePresence initial={false}>
        <motion.div
          key={`bg-${slide.id}`}
          className="absolute inset-0 z-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
        >
          <Image
            src={slide.image}
            alt={slide.service}
            fill
            sizes="100vw"
            className="object-cover object-center"
            priority={slide.id === 1}
          />
          {/* Dark gradient overlay — heavier on left for text legibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 via-black/10 to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* ── LEFT arrow (Bottom-right on Mobile, Left-centered on Desktop) ── */}
      <button
        onClick={prev}
        aria-label="Previous slide"
        className="absolute bottom-6 right-20 md:right-auto md:left-4 lg:md:left-6 md:top-1/2 md:-translate-y-1/2 md:bottom-auto z-30 w-10 h-10 md:w-11 md:h-11 rounded-full backdrop-blur-sm bg-white/10 border border-white/10 text-white hover:text-frexia-blue flex items-center justify-center hover:bg-white transition-all duration-300 cursor-pointer"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
      </button>

      {/* ── RIGHT arrow (Bottom-right on Mobile, Right-centered on Desktop) ── */}
      <button
        onClick={next}
        aria-label="Next slide"
        className="absolute bottom-6 right-6 md:top-1/2 md:-translate-y-1/2 md:bottom-auto z-30 w-10 h-10 md:w-11 md:h-11 rounded-full backdrop-blur-sm bg-white/10 border border-white/10 text-white hover:text-frexia-blue flex items-center justify-center bg-white/10 hover:bg-white transition-all duration-300 cursor-pointer"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </button>

      {/* ── Main content ── */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 sm:px-12 md:px-16 lg:px-24 flex items-center justify-start pt-24 sm:pt-28 md:pt-32 pb-16 sm:pb-20 min-h-[60vh] sm:min-h-[75vh] md:min-h-[92vh]">
        <div className="w-full md:w-3/5 flex flex-col gap-6 justify-center">

          {/* Headline */}
          <AnimatePresence mode="wait" custom={direction}>
            <motion.h1
              key={`title-${slide.id}`}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.05 }}
              className="font-heading font-black text-4xl md:text-[52px] leading-[1.05] tracking-tight text-white uppercase whitespace-pre-line"
            >
              {slide.title}
            </motion.h1>
          </AnimatePresence>

          {/* Description */}
          <AnimatePresence mode="wait" custom={direction}>
            <motion.p
              key={`desc-${slide.id}`}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
              className="text-orange-100 text-base md:text-lg leading-relaxed max-w-lg font-medium"
            >
              {slide.desc}
            </motion.p>
          </AnimatePresence>

          {/* CTA button */}
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={`cta-${slide.id}`}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.15 }}
            >
              <Link
                href="#services"
                className="inline-flex items-center gap-2.5 bg-frexia-blue text-white px-8 py-3.5 rounded-md font-semibold text-sm tracking-wide hover:bg-frexia-blue-hover active:scale-95 transition-all duration-300"
              >
                {slide.cta}
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
