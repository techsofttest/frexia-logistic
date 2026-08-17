import Image from "next/image";
import Link from "next/link";
import InnerPageBanner from "@/components/global/InnerPageBanner";
import IndustriesServe from "@/components/home/IndustriesServe";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import GlobalReach from "@/components/home/GlobalReach";
import OurCommitment from "@/components/home/OurCommitment";
import GetInTouch from "@/components/home/GetInTouch";

export const metadata = {
  title: "Industries We Serve | Frexia Logistic LLC",
  description: "Specialized logistics solutions for Aerospace, Healthcare, Oil & Gas, Tech, Manufacturing, Automotive, Construction, Food & Beverage, and Dangerous Goods.",
};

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
    desc: "Streamlining raw material flow and finished goods distribution with precise, just-in-time delivery schedules.",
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

export default function IndustriesPage() {
  return (
    <main className="flex flex-col min-h-screen w-full bg-white font-sans">
      {/* 1. Inner Page Banner */}
      <InnerPageBanner
        title={"Tailored Logistics for"}
        titleHighlight={"Global Industries"}
        description={
          "Delivering specialized supply chain expertise across Aerospace, Healthcare, Energy, Automotive, Tech, and Heavy Industrial sectors."
        }
        bgImage="/banner/industries.png"
      />

      {/* 2. Full Grid of Industries Served */}
      <section className="w-full bg-gray-50 text-frexia-dark py-20 px-16 md:px-24">
        <div className="max-w-7xl mx-auto flex flex-col gap-14">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-frexia-blue text-xs font-bold tracking-widest uppercase mb-3 block">
              Sectors We Empower
            </span>
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-slate-800">
              Specialized Industry <span className="text-frexia-blue">Logistics</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {industriesGrid.map((item) => {
              const slug = item.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
              return (
                <div
                  key={item.title}
                  className="group flex flex-col bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-xl hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer"
                >
                  {/* Image */}
                  <Link href={`/industries/${slug}`} className="relative h-56 w-full flex items-center justify-center bg-frexia-blue-light/40 overflow-hidden p-6 block">
                    <Image
                      src={item.src}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-frexia-blue/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </Link>

                  {/* Content */}
                  <div className="p-7 flex flex-col gap-4 flex-1">
                    <h3 className="font-heading font-bold text-2xl text-frexia-dark group-hover:text-frexia-blue transition-colors">
                      <Link href={`/industries/${slug}`}>{item.title}</Link>
                    </h3>
                    <p className="text-gray-700 text-base leading-relaxed flex-1">{item.desc}</p>
                    <Link
                      href={`/industries/${slug}`}
                      className="flex items-center justify-center gap-2 w-full bg-frexia-blue text-white font-bold text-sm py-3 rounded-md hover:bg-frexia-blue-hover active:scale-95 transition-all duration-300 mt-2"
                    >
                      Find Out More
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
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

      {/* 7. Get In Touch */}
      <GetInTouch />
    </main>
  );
}
