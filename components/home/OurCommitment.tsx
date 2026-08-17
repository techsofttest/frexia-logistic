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

      {/* Right: white panel (Our Commitment content layout) */}
      <div className="w-full md:w-[58%] bg-white text-frexia-dark flex flex-col justify-center border-y md:border-y-0 md:border-r border-gray-200">
        {/* Top: commitment text */}
        <div className="px-12 py-14 border-b border-gray-200">
          <span className="text-slate-500 text-sm font-bold tracking-widest uppercase mb-4 block">Our Commitment</span>
          <h2 className="font-heading font-bold text-4xl md:text-5xl leading-tight mb-5 text-slate-800">
            Dependable &amp; <span className="italic font-bold text-slate-700">Efficient Solutions</span>
          </h2>
          <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-xl font-medium">
            Every shipment is handled with professionalism, precision, and care. We strive to exceed customer expectations by delivering logistics solutions that are dependable, efficient, and tailored to each client&apos;s business needs.
          </p>
        </div>

        {/* Bottom: 2 tiles side by side */}
        <div className="flex-1 grid grid-cols-2 divide-x divide-gray-200">
          {/* Commodities tile */}
          <div className="flex flex-col px-8 py-10 gap-5 hover:bg-orange-50/50 transition-colors duration-300 group cursor-pointer">
            <div className="w-14 h-14 rounded-full border-2 border-frexia-orange/30 text-frexia-orange flex items-center justify-center group-hover:border-frexia-orange group-hover:bg-frexia-orange group-hover:text-white transition-all duration-300">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
              </svg>
            </div>
            <div>
              <p className="text-slate-500 text-[12px] font-bold tracking-widest uppercase mb-1">Commodities</p>
              <h3 className="font-heading font-bold text-2xl text-slate-800 mb-2">What we Move</h3>
            </div>
            <Link
              href="#"
              className="inline-flex items-center gap-2 bg-frexia-orange text-white px-5 py-2 rounded-md font-semibold text-xs hover:bg-frexia-orange-hover transition-colors w-fit"
            >
              Commodities
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          {/* Services tile */}
          <div className="flex flex-col px-8 py-10 gap-5 hover:bg-orange-50/50 transition-colors duration-300 group cursor-pointer">
            <div className="w-14 h-14 rounded-full border-2 border-frexia-orange/30 text-frexia-orange flex items-center justify-center group-hover:border-frexia-orange group-hover:bg-frexia-orange group-hover:text-white transition-all duration-300">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 18v-6a9 9 0 0 1 18 0v6" /><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
              </svg>
            </div>
            <div>
              <p className="text-slate-500 text-[12px] font-bold tracking-widest uppercase mb-1">Our Services</p>
              <h3 className="font-heading font-bold text-2xl text-slate-800 mb-2">How we Move</h3>
            </div>
            <Link
              href="#"
              className="inline-flex items-center gap-2 bg-frexia-orange text-white px-5 py-2 rounded-md font-semibold text-xs hover:bg-frexia-orange-hover transition-colors w-fit"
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
