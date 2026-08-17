import InnerPageBanner from "@/components/global/InnerPageBanner";
import FAQ from "@/components/home/FAQ";
import GetInTouch from "@/components/home/GetInTouch";

export const metadata = {
  title: "Frequently Asked Questions (FAQ) | Frexia Logistic LLC",
  description: "Find answers to common questions regarding Air Freight, Sea Freight, Customs Clearance, Cargo Tracking, and Logistics quotes at Frexia Logistic LLC.",
};

export default function FAQPage() {
  return (
    <main className="flex flex-col min-h-screen w-full bg-white font-sans">
      {/* 1. Inner Page Banner */}
      <InnerPageBanner
        title={"Answers to Your"}
        titleHighlight={"Shipping & Logistics Questions"}
        description={
          "Explore our detailed answers below covering freight operations, customs procedures, real-time tracking, and pricing proposals."
        }
        bgImage="/banner/contact.png"
      />

      {/* 2. Reused FAQ Component */}
      <FAQ />

      {/* 3. Get In Touch */}
      <GetInTouch />
    </main>
  );
}
