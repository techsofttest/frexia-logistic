import Link from "next/link";
import Image from "next/image";

export default function OurCommitment() {
  return (
    <section className="w-full flex flex-col md:flex-row min-h-[520px]">
      {/* Left: full-height warehouse image */}
      <div className="w-full md:w-[42%] relative min-h-[380px] md:min-h-full">
        <Image
          src="/warehouse/woman-safety-equipment-working.jpg"
          alt="Frexia Logistics Operations"
          fill
          quality={95}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-center"
        />
      </div>

      {/* Right: orange panel (Our Commitment content layout) */}
      <div className="w-full md:w-[58%] bg-frexia-orange text-white flex flex-col justify-center">
        {/* Top: commitment text */}
        <div className="px-12 py-14 border-b border-white/15">
          <span className="text-white text-sm font-bold tracking-widest uppercase mb-4 block">Our Commitment</span>
          <h2 className="font-heading font-bold text-4xl md:text-5xl leading-tight mb-5">
            Dependable &amp; <span className="italic font-light text-white">Efficient Solutions</span>
          </h2>
          <p className="text-white text-base md:text-lg leading-relaxed max-w-xl font-medium">
            Every shipment is handled with professionalism, precision, and care. We strive to exceed customer expectations by delivering logistics solutions that are dependable, efficient, and tailored to each client&apos;s business needs.
          </p>
        </div>

        {/* Bottom: 2 tiles side by side (moved Commitment categories here) */}
        <div className="flex-1 grid grid-cols-2 divide-x divide-white/15">
          {/* Commodities tile */}
          <div className="flex flex-col px-8 py-10 gap-5 hover:bg-white/10 transition-colors duration-300 group cursor-pointer">
            <div className="w-14 h-14 rounded-full border-2 border-white/30 flex items-center justify-center group-hover:border-white group-hover:bg-white/10 transition-all duration-300">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
              </svg>
            </div>
            <div>
              <p className="text-white text-[12px] font-bold tracking-widest uppercase mb-1">Commodities</p>
              <h3 className="font-heading font-bold text-2xl text-white mb-2">What we Move</h3>
            </div>
            <Link
              href="#"
              className="inline-flex items-center gap-2 bg-white text-frexia-orange px-5 py-2 rounded-md font-semibold text-xs hover:bg-orange-50 transition-colors w-fit"
            >
              Commodities
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          {/* Services tile */}
          <div className="flex flex-col px-8 py-10 gap-5 hover:bg-white/10 transition-colors duration-300 group cursor-pointer">
            <div className="w-14 h-14 rounded-full border-2 border-white/30 flex items-center justify-center group-hover:border-white group-hover:bg-white/10 transition-all duration-300">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 18v-6a9 9 0 0 1 18 0v6" /><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
              </svg>
            </div>
            <div>
              <p className="text-white text-[12px] font-bold tracking-widest uppercase mb-1">Our Services</p>
              <h3 className="font-heading font-bold text-2xl text-white mb-2">How we Move</h3>
            </div>
            <Link
              href="#"
              className="inline-flex items-center gap-2 bg-white text-frexia-orange px-5 py-2 rounded-md font-semibold text-xs hover:bg-orange-50 transition-colors w-fit"
            >
              Services
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
