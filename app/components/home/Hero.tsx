"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative w-full pt-40 pb-32 px-8 md:px-16 flex flex-col md:flex-row bg-frexia-dark text-white min-h-[90vh] items-center">
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
        <motion.div
          initial={{ scale: 1 }}
          animate={{ scale: 1.12 }}
          transition={{ duration: 15, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}
          className="w-full h-full relative"
        >
          <Image
            src="/banner/b1.jpg"
            alt="Global Shipping Network"
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-frexia-dark/70 via-frexia-dark/30 to-transparent"></div>
      </div>

      <div className="relative z-10 w-full md:w-1/2 flex flex-col justify-center text-left">
        <h1 className="font-heading font-semibold text-4xl md:text-[64px] leading-[1.1] tracking-tight mb-4 uppercase">
          Your Trusted<br />
          Global <span className="italic font-light text-gray-300">Partner.</span>
        </h1>
      </div>
    </section>
  );
}
