import InnerPageBanner from "@/components/global/InnerPageBanner";
import IndustriesGridSection from "@/components/industries/IndustriesGridSection";
import GetInTouch from "@/components/home/GetInTouch";

export const metadata = {
  title: "Industries We Serve | Frexia Logistic LLC",
  description: "Specialized logistics solutions for Aerospace, Healthcare, Oil & Gas, Tech, Manufacturing, Automotive, Construction, Food & Beverage, and Dangerous Goods.",
};

export default function IndustriesPage() {
  return (
    <main className="flex flex-col min-h-screen w-full bg-white font-sans">
      <InnerPageBanner
        title={"Tailored Logistics for"}
        titleHighlight={"Global Industries"}
        description={
          "Delivering specialized supply chain expertise across Aerospace, Healthcare, Energy, Automotive, Tech, and Heavy Industrial sectors."
        }
        bgImage="/banner/industries.png"
      />
      <IndustriesGridSection />
      <GetInTouch />
    </main>
  );
}
