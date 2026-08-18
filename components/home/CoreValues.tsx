import Image from "next/image";

const coreValues = [
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: "Integrity",
    desc: "We operate with the highest standards of honesty and transparency in every interaction with our clients and partners.",
  },
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" /><polyline points="12,6 12,12 16,14" />
      </svg>
    ),
    title: "Reliability",
    desc: "Our clients trust us because we consistently deliver on our commitments — on time, every time, without compromise.",
  },
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    title: "Customer Focus",
    desc: "Everything we do starts and ends with our clients. Their success is our success, and we tailor every solution to their unique needs.",
  },
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
    title: "Innovation",
    desc: "We embrace technology and creative thinking to provide smarter, more efficient logistics solutions for a changing world.",
  },
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    ),
    title: "Safety First",
    desc: "Every shipment is handled with rigorous attention to safety protocols, protecting your cargo and our people at every step.",
  },
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" />
      </svg>
    ),
    title: "Excellence",
    desc: "We pursue excellence in every process, continuously improving our operations to deliver the best possible outcomes.",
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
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
