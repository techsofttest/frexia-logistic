import Image from "next/image";
import Button from "../ui/Button";

export default function MissionTech() {
  return (
    <section className="bg-white text-frexia-dark w-full px-16 md:px-32 py-20 flex flex-col gap-32">
      {/* Mission Statement */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16 w-full">
        <div className="w-full md:w-1/2">
          <h2 className="font-heading font-bold text-5xl mb-6 uppercase">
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
          {/* Orange solid circle behind the image */}
          <div className="absolute -top-4 right-14 w-[320px] h-[320px] rounded-full bg-gradient-to-b from-[#D64E01] to-transparent z-0 pointer-events-none"></div>

          <div className="relative w-full h-full z-10 overflow-hidden">
            <Image
              src="/mission-vision/mission-vision.png"
              alt="Our Mission and Vision"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* Digital/Technology Flow */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row-reverse items-center gap-16 w-full">
        {/* Content Column (w-full md:w-[42%]) */}
        <div className="w-full md:w-[42%]">
          <h2 className="font-heading font-bold text-5xl mb-6 uppercase">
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
        <div className="w-full md:w-[58%] relative h-[440px] bg-slate-900 border-[10px] border-slate-950 rounded-2xl shadow-[0_20px_50px_rgba(10,17,40,0.3)] flex items-center justify-center overflow-hidden">
          {/* Bezel Gloss / Highlight */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none z-30" />

          <div className="w-full h-full bg-slate-50 flex flex-col overflow-hidden select-none">
            {/* Browser Header */}
            <div className="h-9 bg-slate-100 border-b border-slate-200/80 w-full flex items-center px-4 gap-3 justify-between z-30">
              {/* Window Controls */}
              <div className="flex gap-1.5 w-[70px]">
                <div className="w-3 h-3 rounded-full bg-[#FF5F56] border border-[#E0443E] relative group/btn cursor-pointer flex items-center justify-center">
                  <span className="text-[6px] text-red-950 font-bold opacity-0 group-hover/btn:opacity-100 transition-opacity">&times;</span>
                </div>
                <div className="w-3 h-3 rounded-full bg-[#FFBD2E] border border-[#DEA123] relative group/btn cursor-pointer flex items-center justify-center">
                  <span className="text-[6px] text-yellow-950 font-bold opacity-0 group-hover/btn:opacity-100 transition-opacity">-</span>
                </div>
                <div className="w-3 h-3 rounded-full bg-[#27C93F] border border-[#1AAB2F] relative group/btn cursor-pointer flex items-center justify-center">
                  <span className="text-[5px] text-green-950 font-bold opacity-0 group-hover/btn:opacity-100 transition-opacity">+</span>
                </div>
              </div>

              {/* Address / Search Bar */}
              <div className="flex-1 max-w-[280px] bg-white border border-slate-200 rounded-md h-6 flex items-center px-2 justify-between shadow-sm">
                <div className="flex items-center gap-1.5 min-w-0">
                  {/* Secure Connection Icon */}
                  <svg className="w-2.5 h-2.5 text-emerald-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-[9px] text-emerald-700 font-medium flex-shrink-0">Secure</span>
                  <span className="text-[9px] text-slate-400 flex-shrink-0">|</span>
                  <span className="text-[9px] text-slate-600 font-mono truncate font-medium">frexia.live/shipments/FX-9023</span>
                </div>
                <button className="text-slate-400 hover:text-slate-650 cursor-pointer">
                  <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
                  </svg>
                </button>
              </div>

              {/* Header Right Actions */}
              <div className="flex items-center gap-2.5 w-[70px] justify-end">
                {/* Notification Bell */}
                <div className="relative cursor-pointer text-slate-500 hover:text-slate-700">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a9.04 9.04 0 01-5.637-1.84M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                  </svg>
                  <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-red-500 rounded-full"></span>
                </div>
                {/* Avatar */}
                <div className="w-5 h-5 rounded-full bg-slate-300 border border-slate-400 flex items-center justify-center text-[8px] font-bold text-slate-700 overflow-hidden">
                  JD
                </div>
              </div>
            </div>

            {/* Dashboard Content */}
            <div className="flex h-full relative overflow-hidden bg-slate-50">
              {/* Sidebar Info Panel */}
              <div className="w-[24%] border-r border-slate-200/80 bg-white p-3 flex flex-col gap-3.5 z-10 text-slate-800">
                {/* Navigation Section */}
                <div className="flex flex-col gap-1">
                  <div className="text-[7.5px] font-bold text-slate-400 tracking-wider uppercase mb-1 px-1">Control Room</div>

                  {/* Dashboard link */}
                  <div className="flex items-center gap-1.5 px-1.5 py-1 rounded bg-slate-100 text-slate-900 font-semibold text-[9px] cursor-pointer">
                    <svg className="w-3 h-3 text-frexia-orange" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25" />
                    </svg>
                    <span>Shipments Map</span>
                  </div>
                </div>

                {/* Shipments List */}
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-center px-1">
                    <span className="text-[7.5px] font-bold text-slate-400 tracking-wider uppercase">Active Logs</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  </div>

                  {/* Active Shipment Item */}
                  <div className="bg-slate-50 p-2 rounded-lg border border-slate-200/80 flex flex-col gap-1.5 hover:border-slate-300 transition-colors shadow-sm">
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] font-bold text-frexia-orange font-mono">FX-9023</span>
                      <span className="text-[7px] font-bold bg-emerald-100 text-emerald-800 px-1 rounded-sm uppercase tracking-wide">Transit</span>
                    </div>
                    <div className="text-[8px] text-slate-700 font-bold flex items-center justify-between">
                      <span>RTM</span>
                      <span className="text-slate-400 font-normal">&rarr;</span>
                      <span>NYC</span>
                    </div>
                    {/* Micro Progress Bar */}
                    <div className="w-full flex flex-col gap-0.5">
                      <div className="w-full bg-slate-200 h-1 rounded-full overflow-hidden">
                        <div className="bg-frexia-orange h-full rounded-full w-[65%]" />
                      </div>
                      <div className="flex justify-between text-[6.5px] text-slate-400 font-mono font-medium">
                        <span>65% Done</span>
                        <span>ETA: 1.5d</span>
                      </div>
                    </div>
                  </div>

                  {/* Inactive Shipment Item */}
                  <div className="bg-white p-2 rounded-lg border border-slate-200 flex flex-col gap-1.5 opacity-70 hover:opacity-100 hover:border-slate-300 transition-all">
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] font-bold text-slate-700 font-mono">FX-4512</span>
                      <span className="text-[7px] font-bold bg-blue-50 text-blue-800 px-1 rounded-sm uppercase tracking-wide">Docked</span>
                    </div>
                    <div className="text-[8px] text-slate-600 font-semibold flex items-center justify-between">
                      <span>SIN</span>
                      <span className="text-slate-400 font-normal">&rarr;</span>
                      <span>DXB</span>
                    </div>
                    {/* Micro Progress Bar */}
                    <div className="w-full flex flex-col gap-0.5">
                      <div className="w-full bg-slate-100 h-1 rounded-full overflow-hidden">
                        <div className="bg-slate-400 h-full rounded-full w-full" />
                      </div>
                      <div className="flex justify-between text-[6.5px] text-slate-400 font-mono">
                        <span>Completed</span>
                        <span>Delivered</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Main Panel: Interactive World Map */}
              <div className="w-[76%] relative h-full flex items-center justify-center bg-slate-50 overflow-hidden">
                {/* Tech Grid Overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:16px_16px] opacity-60 pointer-events-none" />

                {/* SVG Map Outline */}
                <div className="absolute inset-0 w-full h-full opacity-[0.9] p-4">
                  <Image
                    src="/map/OJO4YQ1.svg"
                    alt="World Map"
                    fill
                    sizes="(max-width: 768px) 100vw, 80vw"
                    className="object-contain filter contrast-125"
                  />
                </div>

                {/* Shipping Routes and Pulsing Nodes */}
                <svg viewBox="0 0 800 450" className="absolute inset-0 w-full h-full z-20 pointer-events-none">
                  {/* Route 1: NY to Rotterdam with flowing dashed animation */}
                  <path
                    d="M 240 145 Q 335 115 430 110"
                    fill="none"
                    stroke="#D96C2C"
                    strokeWidth="3"
                    strokeDasharray="6,6"
                  >
                    <animate attributeName="stroke-dashoffset" values="120;0" dur="4s" repeatCount="indefinite" />
                  </path>
                  {/* Route 2: Singapore to Rotterdam with flowing dashed animation */}
                  <path
                    d="M 620 280 Q 525 195 430 110"
                    fill="none"
                    stroke="#D96C2C"
                    strokeWidth="3"
                    strokeDasharray="6,6"
                    className="opacity-100"
                  >
                    <animate attributeName="stroke-dashoffset" values="150;0" dur="6s" repeatCount="indefinite" />
                  </path>

                  {/* Rotterdam Pulsing Dot */}
                  <circle cx="430" cy="110" r="48" fill="#D96C2C" opacity="0">
                    <animate attributeName="r" values="12;72" dur="2s" begin="0s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.6;0" dur="2s" begin="0s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="430" cy="110" r="18" fill="#D96C2C" strokeWidth="3" />

                  {/* New York Pulsing Dot */}
                  <circle cx="240" cy="145" r="48" fill="#D96C2C" opacity="0">
                    <animate attributeName="r" values="12;72" dur="2s" begin="0.3s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.6;0" dur="2s" begin="0.3s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="240" cy="145" r="18" fill="#D96C2C" strokeWidth="3" />

                  {/* Singapore Pulsing Dot */}
                  <circle cx="620" cy="280" r="48" fill="#D96C2C" opacity="0">
                    <animate attributeName="r" values="12;72" dur="2s" begin="0.6s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.6;0" dur="2s" begin="0.6s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="620" cy="280" r="18" fill="#D96C2C" strokeWidth="3" />

                  {/* Map Text Labels (SVG coordinates) */}
                  <text x="240" y="118" fill="#334155" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="var(--font-sans)">New York</text>
                  <text x="430" y="83" fill="#334155" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="var(--font-sans)">Rotterdam</text>
                  <text x="620" y="253" fill="#334155" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="var(--font-sans)">Singapore</text>
                </svg>

                {/* Floating Status Tag Card (Glassmorphic details card) */}
                <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-md border border-slate-200/80 p-2.5 rounded-lg shadow-lg text-[8.5px] text-slate-700 z-20 font-semibold w-[160px] flex flex-col gap-1">
                  <div className="flex justify-between items-center border-b border-slate-150 pb-1">
                    <span className="text-frexia-orange font-bold font-mono">FX-9023</span>
                    <span className="text-[7px] text-slate-400 font-mono">LIVE TRACK</span>
                  </div>
                  <div className="flex flex-col gap-0.5 text-slate-600 font-medium">
                    <div className="flex justify-between">
                      <span>Status:</span>
                      <span className="text-emerald-600 font-bold flex items-center gap-0.5">
                        <span className="w-1 h-1 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
                        On Time
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Speed:</span>
                      <span className="font-mono text-slate-800">22.4 knots</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Cargo Temp:</span>
                      <span className="font-mono text-slate-800">4.2 °C</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
