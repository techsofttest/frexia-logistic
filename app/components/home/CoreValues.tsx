"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Button from "../ui/Button";

export default function CoreValues() {
  return (
    <section className="relative w-full py-40 px-16 md:pt-20 md:pb-50 text-white">
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div
          initial={{ scale: 1 }}
          animate={{ scale: 1.12 }}
          transition={{ duration: 15, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}
          className="w-full h-full relative"
        >
          <Image
            src="/box-truck/truck-withbg3.png"
            alt="Safety and Integrity"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-frexia-dark/80"></div>
      </div>

      {/* Decorative background arrows PNG */}
      <div className="absolute right-0 top-0 bottom-0 w-full md:w-1/3 opacity-[0.03] pointer-events-none z-0">
        <Image
          src="/bg-shape/arrows.png"
          alt="Decoration"
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-contain object-right"
          style={{ filter: "brightness(0) invert(1)" }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto flex flex-col md:flex-row items-start gap-16">
        <div className="w-full md:w-1/2">
          <h2 className="font-heading font-bold text-5xl mb-4 leading-tight uppercase">
            Our Core Values
          </h2>
          <h3 className="font-heading text-xl font-semibold text-gray-100 pt-4">
            Dedicated to excellence in every delivery.
          </h3>
        </div>
        <div className="w-full md:w-1/2 pb-4">
          <p className="text-gray-100 mb-8 leading-relaxed font-semibold text-lg">
            Integrity • Reliability • Customer Focus • Innovation • Safety • Excellence
          </p>
          <p className="text-gray-100 mb-8 leading-relaxed">
            Every shipment is handled with professionalism, precision, and care. We strive to exceed customer expectations by delivering logistics solutions that are dependable, efficient, and tailored to each client's business needs.
          </p>
          <div className="flex flex-col gap-4 items-start">
            <div className="flex items-center gap-2 font-semibold hover:text-frexia-orange transition-colors cursor-pointer">
              Join our Team
              <Button variant="circle-icon-white-static">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
