import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-700 w-full py-16 px-8 md:px-16 relative z-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        {/* Column 1: Company Logo & Info */}
        <div className="flex flex-col gap-4">
          <div className="font-heading font-semibold text-2xl tracking-tighter">
            <Image src="/logo/logo2.png" alt="logo" width={200} height={200} className="mb-2" style={{ width: "auto", height: "auto" }} />
          </div>
          <p className="text-sm text-gray-600 leading-relaxed">
            Your trusted global logistics partner delivering reliable, efficient, and custom-tailored supply chain and freight forwarding solutions worldwide.
          </p>
          <div className="text-xs text-gray-650 mt-2 flex flex-col gap-2 font-medium">
            <span>Phone: +971 55 10 82 212</span>
            <span>Email: Info@frexialogistics.com</span>
            <span>Web: www.frexialogisticllc.com</span>
          </div>
        </div>

        {/* Column 2: Our Services */}
        <div>
          <h4 className="font-heading font-semibold text-sm text-frexia-dark tracking-wider uppercase mb-6">Our Services</h4>
          <ul className="flex flex-col gap-3 text-sm text-gray-600 font-medium">
            <li><Link href="#" className="hover:text-frexia-orange transition-colors">Air Freight</Link></li>
            <li><Link href="#" className="hover:text-frexia-orange transition-colors">Sea Freight (FCL & LCL)</Link></li>
            <li><Link href="#" className="hover:text-frexia-orange transition-colors">Land Transport</Link></li>
            <li><Link href="#" className="hover:text-frexia-orange transition-colors">Customs Clearance</Link></li>
            <li><Link href="#" className="hover:text-frexia-orange transition-colors">Cross Trade Logistics</Link></li>
          </ul>
        </div>

        {/* Column 3: Industries */}
        <div>
          <h4 className="font-heading font-semibold text-sm text-frexia-dark tracking-wider uppercase mb-6">Industries Served</h4>
          <ul className="flex flex-col gap-3 text-sm text-gray-600 font-medium">
            <li><Link href="#" className="hover:text-frexia-orange transition-colors">Aerospace & AOG</Link></li>
            <li><Link href="#" className="hover:text-frexia-orange transition-colors">Healthcare & Pharma</Link></li>
            <li><Link href="#" className="hover:text-frexia-orange transition-colors">Oil & Gas Logistics</Link></li>
            <li><Link href="#" className="hover:text-frexia-orange transition-colors">Technology & Retail</Link></li>
          </ul>
        </div>

        {/* Column 4: Quick Links */}
        <div>
          <h4 className="font-heading font-semibold text-sm text-frexia-dark tracking-wider uppercase mb-6">Quick Links</h4>
          <ul className="flex flex-col gap-3 text-sm text-gray-600 font-medium">
            <li><Link href="#" className="hover:text-frexia-orange transition-colors">About Us</Link></li>
            <li><Link href="#" className="hover:text-frexia-orange transition-colors">Careers</Link></li>
            <li><Link href="#" className="hover:text-frexia-orange transition-colors">Contact Support</Link></li>
            <li><Link href="#" className="hover:text-frexia-orange transition-colors">Track Cargo</Link></li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto border-t border-gray-300 pt-8 flex flex-col md:flex-row justify-between items-center text-xs font-semibold text-gray-500">
        <div>&copy; {new Date().getFullYear()} FREXIA LOGISTIC LLC. All rights reserved.</div>
        <div className="flex gap-6 mt-4 md:mt-0">
          <Link href="#" className="hover:text-frexia-orange transition-colors">PRIVACY POLICY</Link>
          <span>|</span>
          <Link href="#" className="hover:text-frexia-orange transition-colors">TERMS OF SERVICE</Link>
          <span>|</span>
          <Link href="#" className="hover:text-frexia-orange transition-colors">SECURITY</Link>
        </div>
      </div>
    </footer>
  );
}
