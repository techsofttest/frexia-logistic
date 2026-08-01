import Image from "next/image";
import Button from "../ui/Button";

const COMMITMENT_CARDS = [
  {
    title: "Professionalism",
    description: "Handling every shipment with industry-leading standards, compliance expertise, and absolute dependability.",
    image: "/commitment/professionalism.png",
  },
  {
    title: "Precision",
    description: "Executing complex supply chains and time-critical logistics routes with flawless accuracy.",
    image: "/commitment/precision.png",
  },
  {
    title: "Care & Safety",
    description: "Striving to exceed expectations through customer-centric services and dedicated client care.",
    image: "/commitment/care.png",
  },
];

export default function Expertise() {
  return (
    <section className="relative z-20 bg-white text-frexia-dark w-full px-16 md:px-32 pt-24 pb-24 -mt-16 rounded-tl-[4rem] border-t border-l border-gray-200">
      <div className="max-w-7xl mx-auto">
        <h4 className="text-xs font-semibold tracking-widest text-gray-600 mb-2 uppercase">Our Commitment</h4>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <h2 className="font-heading font-bold text-5xl mb-4 uppercase">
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
            <div key={index} className="flex flex-col bg-white rounded-3xl overflow-hidden transition-all duration-300 group cursor-pointer shadow-sm hover:shadow-lg border border-gray-150">
              {/* Image on Top (flush with edges) */}
              <div className="relative h-56 w-full">
                <Image src={card.image} alt={card.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              {/* Content Below */}
              <div className="text-frexia-dark p-6 flex flex-col justify-start">
                <h3 className="font-heading font-bold text-xl mb-1.5 transition-colors group-hover:text-frexia-orange">{card.title}</h3>
                <p className="text-sm text-gray-650 leading-relaxed">{card.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
