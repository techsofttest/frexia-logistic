import Image from "next/image";
import Link from "next/link";

const industriesGrid = [
  {
    title: "Aircraft Spare & AOG",
    desc: "Your trusted partner for specialized aerospace logistics, from routine aircraft spare parts to 24/7 AOG emergency response.",
    src: "/industries-img/Aerospace Logistics.png",
  },
  {
    title: "Healthcare & Pharmaceuticals",
    desc: "Securing cold-chain integrity and regulatory compliance for sensitive medical supplies and life-saving pharmaceuticals.",
    src: "/industries-img/Healthcare & Pharmaceuticals.png",
  },
  {
    title: "Oil & Gas",
    desc: "Moving heavy machinery and hazardous materials safely to remote locations under strict global safety protocols.",
    src: "/industries-img/Oil & Gas.png",
  },
  {
    title: "Technology & Manufacturing",
    desc: "Protecting high-value electronics and semiconductors with high-security transit and rapid global distribution networks.",
    src: "/industries-img/Technology & Manufacturing.png",
  },
  {
    title: "Manufacturing",
    desc: "Continuous manufacturing depends on a reliable flow of raw materials and the timely distribution of finished goods. At Frexia Logistic, we design tailored supply chain solutions that connect road freight, ocean shipping, and bonded warehousing to keep your operations running efficiently. Our integrated approach helps optimize inventory flow, improve plant throughput, and minimize downtime.",
    src: "/industries-img/Manufacturing.png",
  },
  {
    title: "Automotive",
    desc: "Managing complex multi-tier supply chains, time-critical spare parts logistics, and finished vehicle shipping.",
    src: "/industries-img/Automotive.png",
  },
  {
    title: "Construction",
    desc: "Delivering oversized equipment, raw materials, and structural components directly to active jobsites on time.",
    src: "/industries-img/Construction.png",
  },
  {
    title: "Food & Beverage",
    desc: "Preventing spoilage with cross-docking solutions and temperature-monitored transport to maximize shelf life.",
    src: "/industries-img/Food & Beverage.png",
  },
  {
    title: "Dangerous Goods",
    desc: "We ensure secure, regulatory-compliant global transport for all categories of dangerous goods.",
    src: "/industries-img/Dangerous Goods.png",
  },
];

export default function IndustriesGridSection() {
  return (
    <section className="w-full bg-gray-50 text-frexia-dark py-20 px-6 sm:px-12 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto flex flex-col gap-14">
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-frexia-blue text-xs font-bold tracking-widest uppercase mb-3 block">
            Sectors We Empower
          </span>
          <h2 className="font-heading font-bold text-4xl md:text-5xl text-slate-800">
            Specialized Industry <span className="text-frexia-blue">Logistics</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-8">
          {industriesGrid.map((item) => {
            const slug = item.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
            return (
              <div
                key={item.title}
                className="group flex flex-col bg-white rounded-xl sm:rounded-2xl overflow-hidden border border-gray-100 shadow-md sm:shadow-xl hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer"
              >
                {/* Image */}
                <Link href={`/industries/${slug}`} className="relative h-36 sm:h-56 w-full flex items-center justify-center bg-frexia-blue-light/40 overflow-hidden p-3 sm:p-6 block">
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-contain p-2 sm:p-4 transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-frexia-blue/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </Link>

                {/* Content */}
                <div className="p-3.5 sm:p-7 flex flex-col gap-2 sm:gap-4 flex-1">
                  <h3 className="font-heading font-bold text-base sm:text-2xl text-frexia-dark group-hover:text-frexia-blue transition-colors line-clamp-1">
                    <Link href={`/industries/${slug}`}>{item.title}</Link>
                  </h3>
                  <p className="text-gray-700 text-xs sm:text-base leading-relaxed line-clamp-2 sm:line-clamp-3">{item.desc}</p>
                  <Link
                    href={`/industries/${slug}`}
                    className="flex items-center justify-center gap-1.5 sm:gap-2 w-full bg-frexia-blue text-white font-bold text-xs sm:text-sm py-2.5 sm:py-3 rounded-md hover:bg-frexia-blue-hover active:scale-95 transition-all duration-300 mt-auto"
                  >
                    Find Out More
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="shrink-0">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
