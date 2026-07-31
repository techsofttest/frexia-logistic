import Link from "next/link";
import Button from "../ui/Button";

export default function PreFooter() {
  return (
    <section className="bg-white text-frexia-dark w-full px-16 md:px-32 py-24 z-10 border-t border-gray-200">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12 items-stretch">
        <div className="w-full md:w-1/3 flex flex-col justify-center">
          <h2 className="font-heading font-semibold text-4xl mb-6">
            Our Mission, <span className="italic text-frexia-orange">Unboxed</span>
          </h2>
          <p className="text-gray-700 mb-6">
            To provide world-class logistics solutions through innovation, operational excellence, and exceptional customer service while building long-term partnerships with our clients.
          </p>
        </div>

        <div className="w-full md:w-2/3 flex flex-col md:flex-row gap-6">
          {/* Commodity Link Card (Left) */}
          <div className="flex-1 bg-[#D5E1ED] text-frexia-dark rounded-2xl rounded-bl-[6rem] p-12 flex flex-col justify-between border border-transparent">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-frexia-dark mb-6 tracking-wider uppercase">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /></svg> COMMODITIES
              </div>
              <h3 className="font-heading font-semibold text-4xl mb-8">What we Move</h3>
            </div>
            <div className="flex justify-start">
              <Button variant="outline-pill-dark" className="flex items-center gap-3">
                Commodities <span className="bg-frexia-dark text-white rounded-full p-1"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg></span>
              </Button>
            </div>
          </div>

          {/* Service Link Card (Right) */}
          <div className="flex-1 bg-frexia-dark text-white rounded-2xl rounded-tr-[6rem] p-12 flex flex-col justify-between border border-gray-800">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-gray-300 mb-6 tracking-wider uppercase">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 18v-6a9 9 0 0 1 18 0v6" /><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" /></svg> OUR SERVICES
              </div>
              <h3 className="font-heading font-semibold text-4xl mb-8">How we Move</h3>
            </div>
            <div className="flex justify-start">
              <Button variant="outline-pill" className="border-white text-white hover:bg-white hover:text-frexia-dark flex items-center gap-3">
                Services <span className="bg-white text-frexia-dark rounded-full p-1"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg></span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
