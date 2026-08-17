import Hero from "./components/home/Hero";
import WhyChooseUs from "./components/home/WhyChooseUs";
import GlobalReach from "./components/home/GlobalReach";
import OurServices from "./components/home/OurServices";
import IndustriesServe from "./components/home/IndustriesServe";
import MissionTech from "./components/home/MissionTech";
import CoreValues from "./components/home/CoreValues";
import FAQ from "./components/home/FAQ";
import OurCommitment from "./components/home/OurCommitment";
import Blog from "./components/home/Blog";
import GetInTouch from "./components/home/GetInTouch";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen w-full bg-white font-sans overflow-x-hidden">
      <Hero />
      <WhyChooseUs />
      <GlobalReach />
      <OurServices />
      <IndustriesServe />
      <CoreValues />
      <MissionTech />
      {/* <FAQ /> */}
      <OurCommitment />
      {/* <Blog /> */}
      <GetInTouch />
    </main>
  );
}