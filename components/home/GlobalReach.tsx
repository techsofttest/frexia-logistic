import Image from "next/image";

export default function GlobalReach() {
  const perks = [
    {
      name: "Global Coverage",
      icon: "/global-reach-icons/Global Coverage.png",
      desc: "Seamless solutions across 150+ international trade routes.",
    },
    {
      name: "Real-time Tracking",
      icon: "/global-reach-icons/Real-time Tracking.png",
      desc: "Complete transparency of your cargo status at all times.",
    },
    {
      name: "Customs Professionals",
      icon: "/global-reach-icons/Customs Professionals.png",
      desc: "Fast, compliant import & export clearance globally.",
    },
    {
      name: "Competitive Pricing",
      icon: "/global-reach-icons/Competitive Pricing.png",
      desc: "Optimized rates to keep shipping cost-effective and efficient.",
    },
  ];

  return (
    <section className="bg-white text-frexia-dark w-full py-16 sm:py-20 px-6 sm:px-12 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8">
          {/* Main featured card */}
          <div className="relative rounded-2xl overflow-hidden min-h-[400px] sm:min-h-[420px] shadow-xl">
            <Image
              src="/ship/global_reach_ship.png"
              alt="Global Shipping Network"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-frexia-blue/90 via-frexia-blue/40 to-transparent" />
            <div className="absolute top-0 left-0 p-6 sm:p-10 text-white">
              <span className="text-orange-200 text-xs font-bold tracking-widest uppercase mb-2 sm:mb-3 block">Our Network</span>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight leading-none mb-3 sm:mb-4">
                Global <span className="italic font-light">Reach</span>
              </h2>
              <p className="text-white/90 text-base sm:text-lg leading-relaxed max-w-md">
                Through an extensive international logistics network and strategic partnerships, we provide seamless freight and supply chain solutions across every major trade route worldwide.
              </p>
            </div>
          </div>

          {/* Perk cards stacked */}
          <div className="flex flex-col gap-5 sm:gap-6">
            {perks.map((perk) => (
              <div
                key={perk.name}
                className="bg-frexia-blue-light border border-orange-100 rounded-2xl p-6 sm:p-7 flex items-center gap-5 sm:gap-6 hover:shadow-lg hover:border-frexia-blue/30 transition-all duration-300 group cursor-pointer"
              >
                <div className="relative w-14 h-14 sm:w-16 sm:h-16 shrink-0 transition-transform duration-300 group-hover:scale-110">
                  <Image
                    src={perk.icon}
                    alt={perk.name}
                    fill
                    sizes="64px"
                    className="object-contain"
                  />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-lg sm:text-xl text-slate-800 mb-1 sm:mb-1.5 group-hover:text-slate-900 transition-colors">
                    {perk.name}
                  </h3>
                  <p className="text-gray-700 text-sm sm:text-base leading-relaxed">{perk.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
