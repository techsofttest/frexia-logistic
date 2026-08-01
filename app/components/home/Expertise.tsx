import Image from "next/image";
import Button from "../ui/Button";

const COMMITMENT_CARDS = [
  {
    title: "Professionalism",
    description: "Handling every shipment with industry-leading standards, compliance expertise, and absolute dependability.",
    image: "/commitment/professionalism.png",
    actionText: "OUR STANDARDS",
  },
  {
    title: "Precision",
    description: "Executing complex supply chains and time-critical logistics routes with flawless accuracy.",
    image: "/commitment/precision.png",
    actionText: "OPERATIONAL ACCURACY",
  },
  {
    title: "Care & Safety",
    description: "Striving to exceed expectations through customer-centric services and dedicated client care.",
    image: "/commitment/care.png",
    actionText: "CUSTOMER FIRST",
  },
];

export default function Expertise() {
  return (
    <section className="relative z-20 bg-white text-frexia-dark w-full px-16 md:px-32 pt-24 pb-24 -mt-16 rounded-tl-[4rem] border-t border-l border-gray-200">
      <div className="max-w-7xl mx-auto">
        <h4 className="text-xs font-semibold tracking-widest text-gray-600 mb-2 uppercase">Our Commitment</h4>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <h2 className="font-heading font-semibold text-4xl mb-4">
              Dependable & <span className="italic text-frexia-orange">Efficient Solutions</span>
            </h2>
            <p className="text-gray-700 text-lg">
              Every shipment is handled with professionalism, precision, and care. We strive to exceed customer expectations by delivering logistics solutions that are dependable, efficient, and tailored to each client's business needs.
            </p>
          </div>
          <div className="flex items-center gap-2 font-semibold hover:text-frexia-orange transition-colors cursor-pointer shrink-0">
            Partner With Us
            <Button variant="circle-icon-dark-static">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {COMMITMENT_CARDS.map((card, index) => (
            <div key={index} className="relative h-[480px] rounded-2xl overflow-hidden shadow-lg flex flex-col justify-end group border border-gray-200 cursor-pointer">
              <Image src={card.image} alt={card.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              {/* <div className="absolute inset-0 bg-black/40 transition-all duration-300 group-hover:bg-black/50"></div> */}
              <div className="relative z-10 m-6 p-6 rounded-xl bg-frexia-dark/95 border border-gray-800 text-white shadow-xl transform transition-all duration-300 group-hover:-translate-y-2 overflow-hidden">
                {/* Background Wave Shapes */}
                <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.08] text-white">
                  <svg viewBox="0 0 100 100" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                    <path d="M0 0 H100 V45 C70 55, 30 25, 0 50 Z" />
                    <path d="M0 0 H100 V60 C70 40, 30 70, 0 55 Z" opacity="0.5" />
                  </svg>
                </div>
                <div className="relative z-10">
                  <h3 className="font-heading font-semibold text-xl mb-2">{card.title}</h3>
                  <p className="text-sm text-gray-200 mb-0 group-hover:mb-4 transition-all duration-300">{card.description}</p>
                  <div className="flex items-center gap-2 text-xs font-bold text-frexia-orange h-0 opacity-0 group-hover:h-5 group-hover:opacity-100 transition-all duration-300 overflow-hidden">
                    <span>{card.actionText}</span>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
