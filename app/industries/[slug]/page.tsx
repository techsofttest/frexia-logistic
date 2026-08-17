import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ServiceHeaderBanner from "@/components/services/ServiceHeaderBanner";
import GetInTouch from "@/components/home/GetInTouch";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import { industriesData } from "@/lib/industriesData";

interface IndustryPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: IndustryPageProps) {
  const resolvedParams = await params;
  const industry = industriesData[resolvedParams.slug];
  if (!industry) return { title: "Industry Not Found | Frexia Logistic LLC" };

  return {
    title: `${industry.title} Logistics | Frexia Logistic LLC`,
    description: industry.shortDesc,
  };
}

export async function generateStaticParams() {
  return Object.keys(industriesData).map((slug) => ({ slug }));
}

export default async function IndustryDetailPage({ params }: IndustryPageProps) {
  const resolvedParams = await params;
  const industry = industriesData[resolvedParams.slug];

  if (!industry) {
    notFound();
  }

  const allIndustries = Object.values(industriesData);

  return (
    <main className="flex flex-col min-h-screen w-full bg-white font-sans">
      {/* 1. Header Banner */}
      <ServiceHeaderBanner title={industry.title} categoryName="Industries" />

      {/* 2. Main Industry Details Content & Sticky Sidebar */}
      <section className="w-full py-20 px-16 md:px-24 bg-white text-frexia-dark">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column - Main Details */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            {/* Featured Image */}
            <div className="relative h-80 md:h-[420px] w-full overflow-hidden bg-frexia-blue-light/30 p-6 flex items-center justify-center">
              <Image
                src={industry.image}
                alt={industry.title}
                fill
                quality={95}
                priority
                sizes="(max-width: 1024px) 100vw, 65vw"
                className="object-contain p-4"
              />
            </div>

            {/* Overview */}
            <div>
              <span className="text-frexia-blue text-xs font-bold tracking-widest uppercase mb-2 block">
                Specialized Sector Logistics
              </span>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-slate-800 mb-6">
                Overview of <span className="text-frexia-blue">{industry.title}</span>
              </h2>
              <p className="text-gray-700 text-lg leading-relaxed font-medium">
                {industry.fullDesc}
              </p>
            </div>

            {/* Key Industry Highlights */}
            <div className="pt-6 border-t border-gray-100">
              <h3 className="font-heading font-bold text-2xl text-slate-800 mb-6">
                Sector Highlights &amp; Standards
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {industry.highlights.map((highlight, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3.5 p-4 rounded-xl bg-gray-50 border border-gray-100/80"
                  >
                    <div className="w-6 h-6 rounded-full bg-frexia-blue text-white flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <span className="text-gray-700 text-sm font-semibold leading-snug">
                      {highlight}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Specialized Capabilities */}
            <div className="pt-6 border-t border-gray-100">
              <h3 className="font-heading font-bold text-2xl text-slate-800 mb-6">
                Specialized Supply Chain Capabilities
              </h3>
              <div className="space-y-4">
                {industry.capabilities.map((capability, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-frexia-blue-light border border-frexia-blue/15 flex items-center gap-4"
                  >
                    <div className="w-10 h-10 rounded-xl bg-frexia-blue text-white flex items-center justify-center shrink-0 font-bold">
                      {idx + 1}
                    </div>
                    <p className="text-slate-800 text-base font-semibold">{capability}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Sticky Sidebar Navigation */}
          <aside className="lg:col-span-4 sticky top-28 h-fit self-start flex flex-col gap-8">
            {/* Industries Sidebar Menu */}
            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6 shadow-sm">
              <h3 className="font-heading font-bold text-xl text-slate-800 mb-4 pb-3 border-b border-gray-200">
                All Industry Sectors
              </h3>
              <div className="flex flex-col gap-2">
                {allIndustries.map((item) => {
                  const isActive = item.slug === industry.slug;
                  return (
                    <Link
                      key={item.slug}
                      href={`/industries/${item.slug}`}
                      className={`flex items-center justify-between p-3.5 rounded-xl font-semibold text-sm transition-all duration-300 ${isActive
                        ? "bg-frexia-blue text-white shadow-md"
                        : "bg-white text-gray-700 hover:bg-frexia-blue-light hover:text-frexia-blue border border-gray-100"
                        }`}
                    >
                      <span className="line-clamp-1">{item.title}</span>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                      >
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Quick Contact Card */}
            <div className="bg-frexia-blue text-white rounded-2xl p-8 relative overflow-hidden shadow-xl flex flex-col gap-4">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl pointer-events-none" />
              <span className="text-white/80 text-xs font-bold uppercase tracking-widest">
                Sector Specialist
              </span>
              <h4 className="font-heading font-bold text-2xl text-white">
                Need {industry.title} Logistics Support?
              </h4>
              <p className="text-white/90 text-sm leading-relaxed">
                Connect with our dedicated industry freight team for custom proposals and route planning.
              </p>
              <a
                href="tel:+97142244022"
                className="mt-2 inline-flex items-center justify-center gap-2 bg-white text-frexia-blue px-6 py-3 rounded-xl font-bold text-sm hover:bg-orange-50 transition-colors shadow-md"
              >
                Call +971 4 224 4022
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* 4. Contact / Get In Touch */}
      <GetInTouch />
    </main>
  );
}
