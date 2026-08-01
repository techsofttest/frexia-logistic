import Image from "next/image";
import Button from "../ui/Button";

export default function WhyChooseUs() {
  return (
    <section className="relative z-20 bg-white text-frexia-dark w-full px-16 md:px-32 py-20 overflow-hidden">
      {/* Background Image Decoration */}
      <div className="absolute right-[2%] bottom-[-5%] w-[400px] h-[400px] pointer-events-none z-0 opacity-0 animate-fade-in-slow">
        <style>{`
          @keyframes fadeInSlow {
            from {
              opacity: 0;
              transform: translate(15px, 15px);
            }
            to {
              opacity: 0.08;
              transform: translate(0, 0);
            }
          }
          .animate-fade-in-slow {
            animation: fadeInSlow 3.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          }
        `}</style>
        <Image
          src="/bg-shape/arrows.png"
          alt="Growth Arrows Background"
          fill
          sizes="400px"
          className="object-contain"
        />
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16 relative z-10">
        <div className="w-full md:w-1/2">
          <h2 className="font-heading font-bold text-5xl mb-6 uppercase">
            Why Choose <span className="italic text-frexia-orange">Us</span>
          </h2>
          <div className="relative h-[450px] w-full mb-6">
            <Image src="/warehouse/warehouse-png1.png" alt="Logistics Experts" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
          </div>
        </div>
        <div className="w-full md:w-1/2 flex flex-col justify-center">
          <h3 className="font-heading font-semibold text-2xl mb-4">People Driven By Expertise.</h3>
          <p className="text-gray-700 mb-8 leading-relaxed text-lg">
            Frexia Logistic LLC is a dynamic, customer-focused company dedicated to delivering reliable, efficient, and cost-effective transportation solutions worldwide.
          </p>
          <div className="flex items-center gap-3 cursor-pointer group">
            <span className="text-sm font-semibold group-hover:text-frexia-orange transition-colors">Discover our commitment</span>
            <Button variant="circle-icon-dark">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
