import { notFound } from "next/navigation";
import ServiceHeaderBanner from "@/components/services/ServiceHeaderBanner";
import ServiceContentBody from "@/components/services/ServiceContentBody";
import ServiceSidebar from "@/components/services/ServiceSidebar";
import GetInTouch from "@/components/home/GetInTouch";
import { servicesData } from "@/lib/servicesData";

interface ServicePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: ServicePageProps) {
  const resolvedParams = await params;
  const service = servicesData[resolvedParams.slug];
  if (!service) return { title: "Service Not Found | Frexia Logistic LLC" };

  return {
    title: `${service.name} | Frexia Logistic LLC`,
    description: service.shortDesc,
  };
}

export async function generateStaticParams() {
  return Object.keys(servicesData).map((slug) => ({ slug }));
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const resolvedParams = await params;
  const service = servicesData[resolvedParams.slug];

  if (!service) {
    notFound();
  }

  const allServices = Object.values(servicesData);

  return (
    <main className="flex flex-col min-h-screen w-full bg-white font-sans">
      <ServiceHeaderBanner title={service.name} />

      <section className="w-full py-20 px-6 sm:px-12 md:px-16 lg:px-24 bg-white text-frexia-dark">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <ServiceContentBody service={service} />
          <ServiceSidebar currentSlug={service.slug} allServices={allServices} />
        </div>
      </section>

      <GetInTouch />
    </main>
  );
}
