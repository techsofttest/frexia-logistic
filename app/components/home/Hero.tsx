import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative w-full pt-40 pb-32 px-8 md:px-16 flex flex-col md:flex-row bg-frexia-dark text-white min-h-[70vh] items-center">
      <div className="absolute inset-0 w-full h-ful z-0">
        <Image
          src="/banner/b1.jpg"
          alt="Global Shipping Network"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-frexia-dark/70 via-frexia-dark/30 to-transparent"></div>
      </div>

      <div className="relative z-10 w-full md:w-1/2 flex flex-col justify-center">
        <h1 className="font-heading font-semibold text-4xl md:text-[52px] leading-[1.0] tracking-tight mb-4 uppercase">
          Your Trusted<br />
          Global <span className="italic font-light text-gray-300">Partner.</span>
        </h1>
      </div>
    </section>
  );
}
