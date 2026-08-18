export default function ContactMapSection() {
  return (
    <section className="w-full bg-white pt-0 pb-20 px-6 sm:px-12 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-frexia-blue text-xs font-bold tracking-widest uppercase mb-3 block">
            Our Location
          </span>
          <h2 className="font-heading font-bold text-4xl md:text-5xl text-slate-800">
            Find Us on the <span className="text-frexia-blue">Map</span>
          </h2>
        </div>
        <div className="w-full h-[500px] rounded-2xl overflow-hidden border border-gray-100">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3609.993303919985!2d55.31898367592139!3d25.20338813031203!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f42d75c8c1569%3A0x251b603948318f87!2sRoyal%20Palms%20Business%20Center%20-%20Oud%20Metha!5e0!3m2!1sen!2sae!4v1723894939775!5m2!1sen!2sae"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
