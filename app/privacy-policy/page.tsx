import InnerPageBanner from "@/components/global/InnerPageBanner";
import GetInTouch from "@/components/home/GetInTouch";

export const metadata = {
    title: "Privacy Policy | Frexia Logistic LLC",
    description:
        "Review the Privacy Policy for Frexia Logistic LLC to understand how we collect, use, and protect your personal and shipment data.",
};

export default function PrivacyPolicyPage() {
    return (
        <main className="flex flex-col min-h-screen w-full bg-white font-sans overflow-x-hidden">
            {/* 1. Inner Page Banner */}
            <InnerPageBanner
                title={"Our Commitment to"}
                titleHighlight={"Your Privacy"}
                description={
                    "This Privacy Policy outlines how Frexia Logistic LLC collects, uses, maintains, and discloses information collected from users of our website and services."
                }
                bgImage="/banner/b2.jpg"
            />

            {/* 2. Privacy Policy Content */}
            <section className="w-full bg-white text-frexia-dark py-20 px-6 sm:px-12 md:px-16 lg:px-24">
                <div className="max-w-4xl mx-auto flex flex-col gap-8 prose lg:prose-lg">
                    <h2>Privacy Policy</h2>
                    <p>
                        Frexia Logistic LLC ("us", "we", or "our") operates the
                        frexia.live website (the "Service"). This page informs you of our
                        policies regarding the collection, use, and disclosure of personal
                        data when you use our Service and the choices you have associated
                        with that data.
                    </p>

                    <h3>1. Information Collection and Use</h3>
                    <p>
                        We collect several different types of information for various
                        purposes to provide and improve our Service to you.
                    </p>
                    <h4>Types of Data Collected:</h4>
                    <ul>
                        <li>
                            <strong>Personal Data:</strong> While using our Service,
                            especially the quote request form, we may ask you to provide us
                            with certain personally identifiable information that can be used
                            to contact or identify you ("Personal Data"). This may include,
                            but is not limited to: Email address, First name and last name,
                            Phone number, and Company name.
                        </li>
                        <li>
                            <strong>Shipment Data:</strong> To provide logistics services, we
                            collect details about your cargo, including but not limited to:
                            origin, destination, weight, dimensions, commodity type, and value.
                        </li>
                        <li>
                            <strong>Usage Data:</strong> We may also collect information on
                            how the Service is accessed and used ("Usage Data"). This Usage
                            Data may include information such as your computer's Internet
                            Protocol address (e.g. IP address), browser type, browser version,
                            the pages of our Service that you visit, the time and date of your
                            visit, the time spent on those pages, unique device identifiers,
                            and other diagnostic data.
                        </li>
                    </ul>

                    <h3>2. How We Use Your Information</h3>
                    <p>
                        Frexia Logistic LLC uses the collected data for various purposes:
                    </p>
                    <ul>
                        <li>To provide and maintain our Service</li>
                        <li>
                            To generate competitive and accurate shipping quotes for you
                        </li>
                        <li>
                            To manage logistics operations including booking, tracking, and
                            customs clearance
                        </li>
                        <li>
                            To notify you about changes to our Service or provide shipment
                            updates
                        </li>
                        <li>
                            To provide customer care and support
                        </li>
                        <li>
                            To monitor the usage of the Service to improve user experience
                        </li>
                        <li>To detect, prevent and address technical issues</li>
                    </ul>

                    <h3>3. Information Sharing and Disclosure</h3>
                    <p>
                        We do not sell, trade, or rent your personal identification
                        information to others. We may share your information in the
                        following situations:
                    </p>
                    <ul>
                        <li>
                            <strong>With Service Providers:</strong> We may share your
                            information with third-party carriers, agents, and customs
                            brokers who perform services on our behalf to fulfill your
                            shipment request. These parties are obligated not to disclose or
                            use the information for any other purpose.
                        </li>
                        <li>
                            <strong>For Legal Requirements:</strong> We may disclose your
                            Personal Data in the good faith belief that such action is
                            necessary to comply with a legal obligation, protect and defend
                            the rights or property of Frexia Logistic LLC, or protect the
                            personal safety of users of the Service or the public.
                        </li>
                    </ul>

                    <h3>4. Data Security</h3>
                    <p>
                        The security of your data is important to us. We strive to use
                        commercially acceptable means to protect your Personal Data, but
                        remember that no method of transmission over the Internet or method
                        of electronic storage is 100% secure.
                    </p>

                    <h3>5. Your Rights</h3>
                    <p>
                        You have the right to access, update, or delete the information we
                        have on you. If you wish to be informed about what Personal Data we
                        hold about you and if you want it to be removed from our systems,
                        please contact us.
                    </p>

                    <h3>6. Changes to This Privacy Policy</h3>
                    <p>
                        We may update our Privacy Policy from time to time. We will notify
                        you of any changes by posting the new Privacy Policy on this page.
                        You are advised to review this Privacy Policy periodically for any
                        changes.
                    </p>

                    <h3>7. Contact Us</h3>
                    <p>
                        If you have any questions about this Privacy Policy, please contact
                        us:
                    </p>
                    <ul>
                        <li>By email: Info@frexialogistics.com
                        </li>
                        <li>By phone number: +971 55 10 82 212</li>
                    </ul>
                </div>
            </section>

            {/* 3. Get In Touch */}
            <GetInTouch />
        </main>
    );
}