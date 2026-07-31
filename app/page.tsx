import Navigation from "./components/global/Navigation";
import Hero from "./components/home/Hero";
import WhyChooseUs from "./components/home/WhyChooseUs";
import GlobalReach from "./components/home/GlobalReach";
import OurServices from "./components/home/OurServices";
import IndustriesServe from "./components/home/IndustriesServe";
import MissionTech from "./components/home/MissionTech";
import CoreValues from "./components/home/CoreValues";
import Expertise from "./components/home/Expertise";
import Blog from "./components/home/Blog";
import PreFooter from "./components/home/PreFooter";
import GetInTouch from "./components/home/GetInTouch";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen w-full bg-white font-sans">
      <Navigation />
      <Hero />
      <WhyChooseUs />
      <GlobalReach />
      <OurServices />
      <IndustriesServe />
      <MissionTech />
      <CoreValues />
      <Expertise />
      <Blog />
      <PreFooter />
      <GetInTouch />
    </main>
  );
}