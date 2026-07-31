import Image from "next/image";
import Button from "../ui/Button";

export default function Expertise() {
  return (
    <section className="relative z-20 bg-white text-frexia-dark w-full px-16 md:px-32 pt-24 pb-24 -mt-16 rounded-tl-[4rem] border-t border-l border-gray-200">
      <div className="max-w-7xl mx-auto">
        <h4 className="text-xs font-semibold tracking-widest text-gray-600 mb-2 uppercase">Expertise</h4>
        <div className="flex justify-between items-end mb-12">
          <h2 className="font-heading font-semibold text-4xl">
            People Driven By <span className="italic text-frexia-orange">Expertise</span>
          </h2>
          <div className="flex items-center gap-2 font-semibold hover:text-frexia-orange transition-colors cursor-pointer">
            Explore Careers
            <Button variant="circle-icon-dark-static">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="relative h-[480px] rounded-2xl overflow-hidden shadow-lg flex flex-col justify-end group border border-gray-200 cursor-pointer">
            <Image src="/warehouse/warehouse-supervisor-reading-report-tablet.jpg" alt="Customs Professional" fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-black/40 transition-all duration-300 group-hover:bg-black/50"></div>
            <div className="relative z-10 m-6 p-6 rounded-xl bg-frexia-dark/95 border border-gray-800 text-white shadow-xl transform transition-all duration-300 group-hover:-translate-y-2 overflow-hidden">
              {/* Background Wave Shapes */}
              <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.12] text-frexia-orange">
                <svg viewBox="0 0 100 100" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                  <path d="M0 50 C30 40, 70 70, 100 50 L100 100 L0 100 Z" />
                  <path d="M0 65 C40 55, 60 85, 100 70 L100 100 L0 100 Z" opacity="0.6" />
                </svg>
              </div>
              <div className="relative z-10">
                <h3 className="font-heading font-semibold text-xl mb-2">Customs Professionals</h3>
                <p className="text-sm text-gray-200 mb-0 group-hover:mb-4 transition-all duration-300">Ensuring smooth, compliant, and timely clearance of import and export shipments.</p>
                <div className="flex items-center gap-2 text-xs font-bold text-frexia-orange h-0 opacity-0 group-hover:h-5 group-hover:opacity-100 transition-all duration-300 overflow-hidden">
                  <span>VIEW DETAILS & APPLY</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                </div>
              </div>
            </div>
          </div>
          {/* Card 2 */}
          <div className="relative h-[480px] rounded-2xl overflow-hidden shadow-lg flex flex-col justify-end group border border-gray-200 cursor-pointer">
            <Image src="/ship/aerial-view-cargo-ship-with-cargo-container-sea.jpg" alt="Supply Chain Manager" fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-black/40 transition-all duration-300 group-hover:bg-black/50"></div>
            <div className="relative z-10 m-6 p-6 rounded-xl bg-frexia-dark/95 border border-gray-800 text-white shadow-xl transform transition-all duration-300 group-hover:-translate-y-2 overflow-hidden">
              {/* Background Wave Shapes */}
              <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.12] text-frexia-orange">
                <svg viewBox="0 0 100 100" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                  <path d="M0 50 C30 40, 70 70, 100 50 L100 100 L0 100 Z" />
                  <path d="M0 65 C40 55, 60 85, 100 70 L100 100 L0 100 Z" opacity="0.6" />
                </svg>
              </div>
              <div className="relative z-10">
                <h3 className="font-heading font-semibold text-xl mb-2">Supply Chain Experts</h3>
                <p className="text-sm text-gray-200 mb-0 group-hover:mb-4 transition-all duration-300">Managing complex multi-tier supply chains and time-critical logistics.</p>
                <div className="flex items-center gap-2 text-xs font-bold text-frexia-orange h-0 opacity-0 group-hover:h-5 group-hover:opacity-100 transition-all duration-300 overflow-hidden">
                  <span>VIEW DETAILS & APPLY</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                </div>
              </div>
            </div>
          </div>
          {/* Card 3 */}
          <div className="relative h-[480px] rounded-2xl overflow-hidden shadow-lg flex flex-col justify-end group border border-gray-200 cursor-pointer">
            <Image src="/banner/b2.jpg" alt="Operations Specialist" fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-black/40 transition-all duration-300 group-hover:bg-black/50"></div>
            <div className="relative z-10 m-6 p-6 rounded-xl bg-frexia-dark/95 border border-gray-800 text-white shadow-xl transform transition-all duration-300 group-hover:-translate-y-2 overflow-hidden">
              {/* Background Wave Shapes */}
              <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.12] text-frexia-orange">
                <svg viewBox="0 0 100 100" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                  <path d="M0 50 C30 40, 70 70, 100 50 L100 100 L0 100 Z" />
                  <path d="M0 65 C40 55, 60 85, 100 70 L100 100 L0 100 Z" opacity="0.6" />
                </svg>
              </div>
              <div className="relative z-10">
                <h3 className="font-heading font-semibold text-xl mb-2">Cross Trade Specialists</h3>
                <p className="text-sm text-gray-200 mb-0 group-hover:mb-4 transition-all duration-300">Simplifying complex global trade with efficient third-party logistics solutions.</p>
                <div className="flex items-center gap-2 text-xs font-bold text-frexia-orange h-0 opacity-0 group-hover:h-5 group-hover:opacity-100 transition-all duration-300 overflow-hidden">
                  <span>VIEW DETAILS & APPLY</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
