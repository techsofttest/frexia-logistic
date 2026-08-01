import Image from "next/image";
import Button from "../ui/Button";

export default function GlobalReach() {
  return (
    <section className="relative z-30 bg-white text-frexia-dark w-full px-16 md:px-32 pt-20 pb-20 rounded-tl-[4rem] border-t-2 border-[#D64E01]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12 items-start">
        <div className="w-full md:w-1/2">
          <h2 className="font-heading font-semibold text-4xl mb-6">
            Global <span className="italic text-frexia-orange">Reach</span>
          </h2>
          <p className="text-gray-700 font-sans text-lg mb-8 leading-relaxed">
            Through an extensive international logistics network and strategic partnerships, we provide seamless freight and supply chain solutions across major trade routes worldwide. Our global reach enables us to handle shipments efficiently, regardless of origin or destination.
          </p>
          <div className="flex items-center gap-4">
            <Button variant="global-network">
              Global Network <span className="bg-white text-frexia-dark rounded-full p-1"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg></span>
            </Button>
          </div>
        </div>

        <div className="w-full md:w-1/2 grid grid-cols-2 gap-6 pt-4">
          {[
            { name: 'Global Coverage', icon: '/global-reach-icons/Global Coverage.png' },
            { name: 'Real-time Tracking', icon: '/global-reach-icons/Real-time Tracking.png' },
            { name: 'Customs Professionals', icon: '/global-reach-icons/Customs Professionals.png' },
            { name: 'Competitive Pricing', icon: '/global-reach-icons/Competitive Pricing.png' }
          ].map((perk) => (
            <div key={perk.name} className="flex flex-col items-center justify-center p-6 bg-gray-50 border border-gray-200 rounded-2xl hover:border-frexia-orange/50 transition-all duration-300 group text-center">
              <div className="relative w-20 h-20 mb-4 transition-transform duration-300 group-hover:scale-110">
                <Image
                  src={perk.icon}
                  alt={perk.name}
                  fill
                  sizes="80px"
                  className="object-contain"
                />
              </div>
              <span className="text-base font-semibold text-frexia-dark leading-tight">{perk.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
