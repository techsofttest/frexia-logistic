"use client";

import React, { useCallback } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";

export default function OurServices() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    slidesToScroll: 1,
  });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const services = [
    { name: "Air Freight", desc: "Reliable and fast air cargo shipping services worldwide.", image: "/services/Air Freight.jpg" },
    { name: "Sea Freight", desc: "Cost-effective container shipping (FCL/LCL) across oceans.", image: "/services/Sea Freight.jpg" },
    { name: "Land Transport", desc: "Secure road and rail freight logistics solutions.", image: "/services/Land Transport.jpg" },
    { name: "Customs Clearance", desc: "Smooth and compliant import/export customs brokerage.", image: "/services/Customs Clearance.jpg" },
    { name: "Cross Trade", desc: "Complex third-party logistics connecting global points directly.", image: "/services/Cross Trade.jpg" },
  ];

  return (
    <section className="bg-gray-100 text-frexia-dark w-full px-16 md:px-32 py-20 overflow-hidden relative">
      <div className="max-w-7xl mx-auto flex flex-col gap-10">

        {/* Header (Above the Cards) */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div className="max-w-2xl">
            <h2 className="font-heading font-bold text-5xl mb-6 uppercase">
              Our <span className="italic text-frexia-orange">Services</span>
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed">
              We provide end-to-end logistics services that connect businesses. Our capabilities include Air Freight, Sea Freight, Land Transport, Customs Clearance, and complex Cross Trade solutions.
            </p>
          </div>
          {/* Big Control Buttons */}
          <div className="flex gap-4">
            <button
              onClick={scrollPrev}
              className="w-14 h-14 rounded-full bg-frexia-dark flex items-center justify-center text-white hover:bg-frexia-orange transition-colors duration-300 cursor-pointer"
              aria-label="Previous service"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
            </button>
            <button
              onClick={scrollNext}
              className="w-14 h-14 rounded-full bg-frexia-dark flex items-center justify-center text-white hover:bg-frexia-orange transition-colors duration-300 cursor-pointer"
              aria-label="Next service"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </button>
          </div>
        </div>

        {/* Embla Carousel Viewport */}
        <div className="embla overflow-hidden" ref={emblaRef}>
          <div className="embla__container flex -ml-6">
            {services.map((service) => (
              <div
                key={service.name}
                className="embla__slide flex-[0_0_100%] sm:flex-[0_0_50%] md:flex-[0_0_33.333%] pl-6 min-w-0"
              >
                <div className="flex flex-col bg-white rounded-3xl overflow-hidden transition-all duration-300 group cursor-pointer shadow-sm hover:shadow-lg border border-gray-150">
                  {/* Image on Top (flush with edges) */}
                  <div className="relative h-56 w-full">
                    <Image
                      src={service.image}
                      alt={service.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  {/* Content Below */}
                  <div className="text-frexia-dark p-6 flex flex-col gap-2">
                    <h3 className="font-heading font-bold text-xl transition-colors group-hover:text-frexia-orange">{service.name}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{service.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
