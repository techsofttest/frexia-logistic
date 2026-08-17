import InnerPageBanner from "@/components/global/InnerPageBanner";
import OurServices from "@/components/home/OurServices";
import IndustriesServe from "@/components/home/IndustriesServe";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import GlobalReach from "@/components/home/GlobalReach";
import OurCommitment from "@/components/home/OurCommitment";
import GetInTouch from "@/components/home/GetInTouch";

export const metadata = {
  title: "Services | Frexia Logistic LLC",
  description: "Explore our global freight forwarding and logistics services including Air Freight, Sea Freight, Land Transport, Customs Clearance, and Cross Trade.",
};

export default function ServicesPage() {
  return (
    <main className="flex flex-col min-h-screen w-full bg-white font-sans overflow-x-hidden">
      {/* 1. Inner Page Banner (same design as About Us banner) */}
      <InnerPageBanner
        title={"End-to-End"}
        titleHighlight={"Global Freight Solutions"}
        description={
          "Connecting businesses globally through dependable Air Freight, Sea Freight, Overland Transport, Customs Brokerage, and Cross Trade solutions."
        }
        bgImage="/banner/services.png"
      />

      {/* 2. Services Grid (Reused from Homepage) */}
      <OurServices />

      {/* 7. Contact / Get In Touch (Reused from Homepage) */}
      <GetInTouch />
    </main>
  );
}
