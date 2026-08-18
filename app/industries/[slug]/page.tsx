import { notFound } from "next/navigation";
import ServiceHeaderBanner from "@/components/services/ServiceHeaderBanner";
import IndustryContentBody from "@/components/industries/IndustryContentBody";
import IndustrySidebar from "@/components/industries/IndustrySidebar";
import GetInTouch from "@/components/home/GetInTouch";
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
      <ServiceHeaderBanner title={industry.title} categoryName="Industries" />

      <section className="w-full py-20 px-6 sm:px-12 md:px-16 lg:px-24 bg-white text-frexia-dark">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <IndustryContentBody industry={industry} />
          <IndustrySidebar currentSlug={industry.slug} allIndustries={allIndustries} />
        </div>
      </section>

      <GetInTouch />
    </main>
  );
}
