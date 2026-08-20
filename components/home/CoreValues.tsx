import Image from "next/image";
import { Globe, Handshake, Target, Users } from "lucide-react";

const coreValues = [
  {
    icon: <Globe className="w-8 h-8" />,
    title: "Global Reach",
    desc: "Connecting businesses across the world.",
  },
  {
    icon: <Handshake className="w-8 h-8" />,
    title: "Customer Focus",
    desc: "Your success is our priority.",
  },
  {
    icon: <Target className="w-8 h-8" />,
    title: "Integrity",
    desc: "We deliver with transparency.",
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: "Commitment",
    desc: "Dedicated to excellence in every delivery.",
  },
];

export default function CoreValues() {
  return (
    <section className="bg-gray-50 text-frexia-dark w-full py-16 sm:py-20 px-6 sm:px-12 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="text-slate-500 text-xs font-bold tracking-widest uppercase mb-2 sm:mb-3 block">What Drives Us</span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl mb-3 sm:mb-4 text-slate-800">
            Our Core <span className="text-slate-700">Values</span>
          </h2>
          <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
            Every shipment is handled with professionalism, precision, and care. These values define who we are and how we operate across every trade route and every client relationship.
          </p>
        </div>

        {/* Values grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {coreValues.map((value) => (
            <div
              key={value.title}
              className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-xl hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 group cursor-pointer flex flex-col gap-4 sm:gap-6"
            >
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-frexia-blue-light text-frexia-blue flex items-center justify-center transition-colors duration-300 group-hover:bg-frexia-blue group-hover:text-white shrink-0">
                {value.icon}
              </div>
              <div>
                <h3 className="font-heading font-bold text-xl sm:text-2xl text-frexia-dark mb-2 sm:mb-3 group-hover:text-frexia-blue transition-colors">
                  {value.title}
                </h3>
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed">{value.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
