"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Button from "../ui/Button";

export default function GlobalReach() {
  const perks = [
    { name: 'Global Coverage', icon: '/global-reach-icons/Global Coverage.png', desc: 'Seamless solutions across international trade routes.' },
    { name: 'Real-time Tracking', icon: '/global-reach-icons/Real-time Tracking.png', desc: 'Complete transparency of your cargo status.' },
    { name: 'Customs Professionals', icon: '/global-reach-icons/Customs Professionals.png', desc: 'Fast, compliant import & export clearance.' },
    { name: 'Competitive Pricing', icon: '/global-reach-icons/Competitive Pricing.png', desc: 'Optimized rates to keep shipping cost-effective.' }
  ];

  return (
    <section className="relative z-30 bg-white text-frexia-dark w-full px-8 md:px-32 pt-28 pb-28 rounded-tl-[4rem] border-t-2 border-[#D64E01]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Main Bento Card */}
          <div className="col-span-1 md:col-span-2 md:row-span-2 bg-frexia-dark text-white p-8 md:p-12 rounded-3xl flex flex-col justify-between relative overflow-hidden min-h-[480px] shadow-lg">
            {/* Background Image with Dark Overlay */}
            <div className="absolute inset-0 z-0 overflow-hidden">
              <motion.div
                initial={{ scale: 1 }}
                animate={{ scale: 1.12 }}
                transition={{ duration: 15, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}
                className="w-full h-full relative"
              >
                <Image
                  src="/ship/global_reach_ship.png"
                  alt="Global Shipping Network"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover opacity-85"
                />
              </motion.div>
              <div className="absolute inset-0 bg-frexia-dark/25" />
            </div>


            <div className="relative z-10 flex flex-col gap-5">
              <h2 className="font-heading font-bold text-5xl md:text-6xl uppercase tracking-tight leading-none">
                Global <span className="italic text-gray-100">Reach</span>
              </h2>
              <p className="text-gray-100 font-sans text-lg md:text-xl leading-relaxed max-w-md mt-2">
                Through an extensive international logistics network and strategic partnerships, we provide seamless freight and supply chain solutions across major trade routes worldwide.
              </p>
            </div>

            {/* <div className="relative z-10 mt-8 flex items-center gap-4 self-start">
              <Button variant="global-network">
                Global Network <span className="bg-white text-frexia-dark rounded-full p-1"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg></span>
              </Button>
            </div> */}
          </div>

          {/* Perk Bento Cards */}
          {perks.map((perk) => (
            <div
              key={perk.name}
              className="col-span-1 bg-white border border-gray-150 rounded-3xl p-8 md:p-10 flex flex-col items-center justify-center text-center transition-all duration-300 hover:border-frexia-orange/30 hover:shadow-lg hover:-translate-y-1 group min-h-[226px] cursor-pointer shadow-sm"
            >
              <div className="relative w-20 h-20 mb-6 transition-transform duration-300 group-hover:scale-110">
                <Image
                  src={perk.icon}
                  alt={perk.name}
                  fill
                  sizes="80px"
                  className="object-contain"
                />
              </div>
              <h3 className="text-xl font-bold text-frexia-dark mb-2 leading-tight transition-colors group-hover:text-frexia-orange">{perk.name}</h3>
              <p className="text-sm text-gray-500 leading-normal max-w-[200px]">{perk.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
