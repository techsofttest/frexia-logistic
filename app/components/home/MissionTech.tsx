import Image from "next/image";
import Button from "../ui/Button";

export default function MissionTech() {
  return (
    <section className="bg-white text-frexia-dark w-full px-16 md:px-32 py-20 flex flex-col gap-32">
      {/* Mission Statement */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16 w-full">
        <div className="w-full md:w-1/2">
          <h2 className="font-heading font-semibold text-4xl mb-6">
            Our Mission & <span className="italic text-frexia-orange">Vision</span>
          </h2>
          <p className="text-gray-700 mb-8 text-lg">
            To provide world-class logistics solutions through innovation, operational excellence, and exceptional customer service. Our vision is to become a leading global logistics provider recognized for reliability, efficiency, and customer-centric services.
          </p>
          <div className="flex items-center gap-2 text-frexia-dark font-semibold hover:text-frexia-orange transition-colors cursor-pointer">
            About Frexia
            <Button variant="circle-icon-dark-static">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </Button>
          </div>
        </div>
        <div className="w-full md:w-1/2 relative h-[380px]">
          <Image
            src="/mission-vision/mission-vision.png"
            alt="Our Mission and Vision"
            fill
            className="object-cover"
          />
        </div>
      </div>

      {/* Digital/Technology Flow */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row-reverse items-center gap-16 w-full">
        {/* Content Column (w-full md:w-[42%]) */}
        <div className="w-full md:w-[42%]">
          <h2 className="font-heading font-semibold text-4xl mb-6">
            Technology Powering <span className="italic text-frexia-orange">Efficiency</span>
          </h2>
          <p className="text-gray-700 mb-8 text-lg">
            We ensure every shipment reaches its destination safely, on time, and with complete transparency. Access real-time shipment tracking and customer support to maintain full control over your supply chain.
          </p>
          <div className="flex items-center gap-2 text-frexia-dark font-semibold hover:text-frexia-orange transition-colors cursor-pointer">
            Track Your Cargo
            <Button variant="circle-icon-dark-static">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </Button>
          </div>
        </div>

        {/* Screen Mockup Column (w-full md:w-[58%] - Enlarged) */}
        <div className="w-full md:w-[58%] relative h-[420px] border-4 border-gray-450 bg-gray-200 rounded-xl p-2.5 flex items-center justify-center">
          <div className="w-full h-full border border-gray-400 bg-white rounded-lg flex flex-col overflow-hidden">
            {/* Browser Header */}
            <div className="h-6 bg-gray-100 border-b border-gray-300 w-full flex items-center px-3 gap-1.5 justify-between">
              <div className="flex gap-1.5">
                <div className="w-2 h-2 rounded-full bg-red-400/80"></div>
                <div className="w-2 h-2 rounded-full bg-yellow-400/80"></div>
                <div className="w-2 h-2 rounded-full bg-blue-400/80"></div>
              </div>
              <div className="text-[9px] text-gray-500 font-semibold tracking-wider font-mono uppercase">FREXIA LIVE TRACK</div>
              <div className="w-6"></div>
            </div>

            {/* Dashboard Content */}
            <div className="flex h-full relative overflow-hidden bg-white">
              {/* Sidebar Info Panel (Narrower, Minimal) */}
              <div className="w-[22%] border-r border-gray-300 bg-gray-50 p-2.5 flex flex-col gap-2.5 z-10 text-frexia-dark">
                <div className="text-[8px] font-bold text-gray-500 tracking-wider">LIVE LOGS</div>

                {/* Active Shipment Item */}
                <div className="bg-white p-1.5 rounded border border-gray-300 flex flex-col gap-0.5">
                  <div className="flex justify-between items-center text-[9px] font-bold">
                    <span className="text-frexia-orange font-mono">FX-9023</span>
                  </div>
                  <div className="text-[8px] text-gray-650 font-semibold">Rotterdam &rarr; NY</div>
                </div>

                <div className="bg-white p-1.5 rounded border border-gray-300 flex flex-col gap-0.5 opacity-80">
                  <div className="flex justify-between items-center text-[9px] font-bold">
                    <span className="text-frexia-dark font-mono">FX-4512</span>
                  </div>
                  <div className="text-[8px] text-gray-650 font-semibold font-mono">SG &rarr; DXB</div>
                </div>
              </div>

              {/* Main Panel: Interactive World Map (Expanded Space) */}
              <div className="w-[78%] relative h-full flex items-center justify-center bg-gray-50/50">
                {/* SVG Map Outline (Increased visibility to 85% opacity) */}
                <div className="absolute inset-0 w-full h-full opacity-85 p-2">
                  <Image
                    src="/map/OJO4YQ1.svg"
                    alt="World Map"
                    fill
                    className="object-contain"
                  />
                </div>

                {/* Shipping Routes and Pulsing Nodes (Perfect scaling relative to the viewBox coordinate grid) */}
                <svg viewBox="0 0 800 450" className="absolute inset-0 w-full h-full z-20 pointer-events-none">
                  {/* Route 1: NY to Rotterdam with flowing dashed animation */}
                  <path
                    d="M 240 145 Q 335 115 430 110"
                    fill="none"
                    stroke="#D64E01"
                    strokeWidth="3.5"
                    strokeDasharray="6,6"
                  >
                    <animate attributeName="stroke-dashoffset" values="120;0" dur="5s" repeatCount="indefinite" />
                  </path>
                  {/* Route 2: Singapore to Rotterdam with flowing dashed animation */}
                  <path
                    d="M 620 280 Q 525 195 430 110"
                    fill="none"
                    stroke="#D64E01"
                    strokeWidth="3.5"
                    strokeDasharray="6,6"
                    className="opacity-60"
                  >
                    <animate attributeName="stroke-dashoffset" values="150;0" dur="7s" repeatCount="indefinite" />
                  </path>

                  {/* Rotterdam Pulsing Dot (Multi-layered Radar Ping) */}
                  <circle cx="430" cy="110" r="15" fill="#D64E01" opacity="0">
                    <animate attributeName="r" values="5;28" dur="2s" begin="0s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.8;0" dur="2s" begin="0s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="430" cy="110" r="15" fill="#D64E01" opacity="0">
                    <animate attributeName="r" values="5;28" dur="2s" begin="1s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.8;0" dur="2s" begin="1s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="430" cy="110" r="7" fill="#D64E01" stroke="white" strokeWidth="2" />

                  {/* New York Pulsing Dot (Multi-layered Radar Ping) */}
                  <circle cx="240" cy="145" r="15" fill="#D64E01" opacity="0">
                    <animate attributeName="r" values="5;28" dur="2s" begin="0.3s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.8;0" dur="2s" begin="0.3s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="240" cy="145" r="15" fill="#D64E01" opacity="0">
                    <animate attributeName="r" values="5;28" dur="2s" begin="1.3s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.8;0" dur="2s" begin="1.3s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="240" cy="145" r="7" fill="#D64E01" stroke="white" strokeWidth="2" />

                  {/* Singapore Pulsing Dot (Multi-layered Radar Ping) */}
                  <circle cx="620" cy="280" r="15" fill="#D64E01" opacity="0">
                    <animate attributeName="r" values="5;28" dur="2s" begin="0.6s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.8;0" dur="2s" begin="0.6s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="620" cy="280" r="15" fill="#D64E01" opacity="0">
                    <animate attributeName="r" values="5;28" dur="2s" begin="1.6s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.8;0" dur="2s" begin="1.6s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="620" cy="280" r="7" fill="#D64E01" stroke="white" strokeWidth="2" />
                </svg>

                {/* Floating Status Tag (Minimal, Borderless overlay) */}
                <div className="absolute bottom-3 right-3 bg-white/95 border border-gray-300 p-1.5 rounded text-[8px] text-frexia-dark z-20 font-semibold">
                  <span className="text-frexia-orange font-bold font-mono mr-1">FX-9023:</span> Rotterdam Hub
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
