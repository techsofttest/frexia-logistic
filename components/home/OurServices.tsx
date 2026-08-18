import Image from "next/image";
import Link from "next/link";

const services = [
  { name: "Air Freight", desc: "Reliable and fast air cargo shipping services worldwide.", image: "/services/Air Freight.jpg" },
  { name: "Sea Freight", desc: "Cost-effective container shipping (FCL/LCL) across oceans.", image: "/services/Sea Freight.jpg" },
  { name: "Land Transport", desc: "Secure road and rail freight logistics solutions.", image: "/services/Land Transport.jpg" },
  { name: "Customs Clearance", desc: "Smooth and compliant import/export customs brokerage.", image: "/services/Customs Clearance.jpg" },
  { name: "Cross Trade", desc: "Complex third-party logistics connecting global points directly.", image: "/services/Cross Trade.jpg" },
];

export default function OurServices() {
  return (
    <section id="services" className="bg-gray-50 text-frexia-dark w-full py-20 px-16 md:px-24">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="text-slate-500 text-xs font-bold tracking-widest uppercase mb-3 block">What We Do</span>
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-slate-800">
              Explore Our <span className="text-slate-700">Services</span>
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed mt-4 max-w-2xl">
              We provide end-to-end logistics services that connect businesses globally. Our capabilities span Air Freight, Sea Freight, Land Transport, Customs Clearance, and Cross Trade solutions.
            </p>
          </div>
          <Link
            href="#"
            className="shrink-0 inline-flex items-center gap-2 bg-frexia-blue text-white px-7 py-3.5 rounded-md font-semibold text-sm hover:bg-frexia-blue-hover transition-colors duration-300"
          >
            All Services
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {/* 3-column grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const slug = service.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
            return (
              <div
                key={service.name}
                className="group flex flex-col bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-xl hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer"
              >
                {/* Image */}
                <Link href={`/services/${slug}`} className="relative h-56 w-full overflow-hidden block">
                  <Image
                    src={service.image}
                    alt={service.name}
                    fill
                    quality={95}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-frexia-blue/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </Link>

                {/* Content */}
                <div className="p-7 flex flex-col gap-4 flex-1">
                  <h3 className="font-heading font-bold text-2xl text-frexia-dark group-hover:text-frexia-blue transition-colors">
                    <Link href={`/services/${slug}`}>{service.name}</Link>
                  </h3>
                  <p className="text-gray-700 text-base leading-relaxed flex-1">{service.desc}</p>
                  <Link
                    href={`/services/${slug}`}
                    className="flex items-center justify-center gap-2 w-full bg-frexia-blue text-white font-bold text-sm py-3 rounded-md hover:bg-frexia-blue-hover active:scale-95 transition-all duration-300 mt-auto"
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
  );
}
