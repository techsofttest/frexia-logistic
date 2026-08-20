import InnerPageBanner from "@/components/global/InnerPageBanner";
import ChairmanMessage from "@/components/about/ChairmanMessage";
import MissionVision from "@/components/about/MissionVision";
import CoreValues from "@/components/home/CoreValues";
import SkillsCapabilities from "@/components/about/SkillsCapabilities";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import GlobalReach from "@/components/home/GlobalReach";
import OurCommitment from "@/components/home/OurCommitment";
import GetInTouch from "@/components/home/GetInTouch";

export const metadata = {
  title: "About Us | Frexia Logistic LLC",
  description: "Learn about Frexia Logistic LLC, our leadership message, mission & vision, core values, and global logistics capabilities.",
};

export default function AboutUsPage() {
  return (
    <main className="flex flex-col min-h-screen w-full bg-white font-sans overflow-x-hidden">
      {/* 1. Inner Page Banner */}
      <InnerPageBanner
        title={"Powering Seamless"}
        titleHighlight={"Global Logistics"}
        description={
          "Driven by precision, innovation, and an unyielding commitment to customer success — connecting key markets worldwide with trusted freight forwarding and supply chain solutions."
        }
        bgImage="/banner/about.png"
      />

      {/* 2. Chairman & Executive Message */}
      {/* <ChairmanMessage /> */}

      {/* 4. Core Values  */}
      {/* <CoreValues /> */}

      {/* 5. Skills & Capabilities */}
      {/* <SkillsCapabilities /> */}

      {/* 6. Why Choose Us  */}
      <WhyChooseUs />

      {/* 7. Global Reach*/}
      <GlobalReach />

      {/* 3. Mission & Vision */}
      <MissionVision />

      {/* 8. Our Commitment */}
      <OurCommitment />

      {/* 9. Contact / Get In Touch */}
      <GetInTouch />
    </main>
  );
}
