"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Button from "../ui/Button";

export default function GetInTouch() {
  return (
    <section className="relative w-full min-h-[90vh] px-8 md:px-16 overflow-hidden flex flex-col justify-center items-center">
      {/* Full background image */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div
          initial={{ scale: 1 }}
          animate={{ scale: 1.12 }}
          transition={{ duration: 15, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}
          className="w-full h-full relative"
        >
          <Image src="/banner/b2.jpg" alt="Get In Touch Background" fill sizes="100vw" className="object-cover" />
        </motion.div>
        <div className="absolute inset-0 bg-frexia-dark/20"></div>
      </div>

      {/* Decorative background arrows PNG on the right side */}
      <div className="absolute right-0 top-0 bottom-0 w-full md:w-1/3 opacity-[0.1] pointer-events-none z-10">
        <Image src="/bg-shape/arrows.png" alt="Decoration" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-contain object-right" />
      </div>

      <div className="relative z-20 max-w-4xl mx-auto text-center flex flex-col items-center gap-8 py-6">
        <h2 className="font-heading font-semibold text-5xl md:text-6xl text-white leading-tight max-w-3xl">
          Ready to streamline your logistics? <span className="italic">Let's talk.</span>
        </h2>
        <Button variant="contact-us-hero">
          Contact Us
        </Button>
      </div>
    </section>
  );
}
