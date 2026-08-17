import InnerPageBanner from "@/components/global/InnerPageBanner";
import ContactInfoSection from "@/components/contact/ContactInfoSection";
import ContactMapSection from "@/components/contact/ContactMapSection";
import ContactFormSection from "@/components/contact/ContactFormSection";

export const metadata = {
  title: "Contact Us | Frexia Logistic LLC",
  description: "Get in touch with Frexia Logistic LLC. We are here to help with any questions about our freight forwarding and logistics services.",
};

export default function ContactUsPage() {
  return (
    <main className="flex flex-col min-h-screen w-full bg-white font-sans">
      <InnerPageBanner
        title={"Get in Touch With"}
        titleHighlight={"Our Logistics Experts"}
        description={
          "We are here to help with any questions about our services. Reach out and we’ll respond as soon as we can."
        }
        bgImage="/banner/contact.png"
      />
      <ContactInfoSection />
      <ContactMapSection />
      <ContactFormSection />
    </main>
  );
}