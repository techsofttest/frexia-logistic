import InnerPageBanner from "@/components/global/InnerPageBanner";
import ContactForm from "@/components/contact/ContactForm";
import Image from "next/image";

export const metadata = {
    title: "Contact Us | Frexia Logistic LLC",
    description: "Get in touch with Frexia Logistic LLC. We are here to help with any questions about our freight forwarding and logistics services.",
};

export default function ContactUsPage() {
    return (
        <main className="flex flex-col min-h-screen w-full bg-white font-sans">
            {/* 1. Inner Page Banner */}
            <InnerPageBanner
                title={"Get in Touch With"}
                titleHighlight={"Our Logistics Experts"}
                description={
                    "We are here to help with any questions about our services. Reach out and we’ll respond as soon as we can."
                }
                bgImage="/banner/contact.png"
            />

            {/* Section 1: Contact Information with Image */}
            <section className="w-full bg-white py-20  px-16 md:px-24">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="relative w-full h-80 lg:h-full rounded-2xl overflow-hidden">
                        <Image
                            src="/ship/aerial-view-cargo-ship-cargo-container-harbor.jpg"
                            alt="Frexia Logistics Office"
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover"
                        />
                    </div>
                    <div className="bg-gray-50 p-8 rounded-xl">
                        <div className="flex flex-col gap-8">
                            <h2 className="text-3xl font-bold text-frexia-dark font-heading">Contact Information</h2>

                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-full bg-frexia-blue-light text-frexia-blue flex items-center justify-center flex-shrink-0 mt-1">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                                        <polyline points="9 22 9 12 15 12 15 22" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-bold text-frexia-dark">Our Office</h3>
                                    <p className="text-gray-600 text-sm mt-1">OF13-760, 13th Floor, Royal Palm Business Center, Oud Metha, Dubai, United Arab Emirates</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-full bg-frexia-blue-light text-frexia-blue flex items-center justify-center flex-shrink-0 mt-1">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                        <polyline points="22,6 12,13 2,6" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-bold text-frexia-dark">Email Us</h3>
                                    <a href="mailto:info@frexialogistics.com" className="text-gray-600 text-sm mt-1 hover:text-frexia-blue hover:underline">info@frexialogistics.com</a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-full bg-frexia-blue-light text-frexia-blue flex items-center justify-center flex-shrink-0 mt-1">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-bold text-frexia-dark">Call Us</h3>
                                    <a href="tel:+97142244022" className="text-gray-600 text-sm mt-1 hover:text-frexia-blue hover:underline">+971 422 440 22</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Section 3: Location Map */}
            <section className="w-full bg-white pt-0 pb-20 px-16 md:px-24">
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

            {/* Section 2: Contact Form with Image */}
            <section className="w-full bg-gray-50 py-20  px-16 md:px-24">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="lg:order-last relative w-full h-80 lg:h-full rounded-2xl overflow-hidden">
                        <Image
                            src="/news/compliance.jpg"
                            alt="Customer Support"
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover"
                        />
                    </div>
                    <div className="lg:order-first">
                        <ContactForm />
                    </div>
                </div>
            </section>
        </main>
    );
}