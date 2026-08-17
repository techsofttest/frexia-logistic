"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Navigation() {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      setLastScrollY(currentScrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ease-in-out ${isVisible ? "translate-y-0" : "-translate-y-full"
        }`}
    >
      {/* Top blue strip */}
      <div className="w-full bg-frexia-blue text-white py-2 px-16 md:px-24 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-semibold border-b border-white/10">
        {/* Left: Contact Info */}
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 md:gap-6">
          <div className="flex items-center gap-1.5">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
            <span>OF13-760, 13th Floor, Royal Palm Business Center, Oud Metha, Dubai, United Arab Emirates</span>
          </div>
          <div className="hidden md:flex items-center gap-1.5">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
            <a href="mailto:info@frexialogistics.com" className="hover:underline">
              info@frexialogistics.com
            </a>
          </div>
        </div>

        {/* Right: Social Icons */}
        <div className="flex items-center gap-4 border-l border-white/20 pl-4">
          <a href="#" className="hover:opacity-80 transition-opacity">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
          <a href="#" className="hover:opacity-80 transition-opacity">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
          </a>
        </div>
      </div>

      {/* Main navigation */}
      <nav
        className="w-full flex items-center justify-between px-16 md:px-24 py-4 bg-white text-frexia-dark shadow-sm"
      >
        <Link href="/" className="font-heading">
          <Image src="/logo/logo.png" alt="logo" width={180} height={80} style={{ width: "auto", height: "60px" }} priority />
        </Link>

        <div className="hidden lg:flex gap-8 items-center font-bold text-base tracking-wide">
          <Link href="/" className="hover:text-frexia-blue transition-colors">Home</Link>
          <Link href="/about-us" className="hover:text-frexia-blue transition-colors">About Us</Link>

          {/* Services Dropdown */}
          <div className="relative group py-2">
            <Link href="/services" className="flex items-center gap-1 hover:text-frexia-blue transition-colors cursor-pointer">
              Services
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="transition-transform duration-200 group-hover:rotate-180">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </Link>
            <div className="absolute top-full left-0 mt-1 w-64 bg-white border border-gray-100 rounded-xl shadow-xl p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform scale-95 group-hover:scale-100 z-50 text-gray-800 flex flex-col gap-1">
              <Link href="/services/air-freight" className="px-4 py-2.5 hover:bg-frexia-blue-light hover:text-frexia-blue rounded-lg transition-colors text-sm font-semibold">Air Freight</Link>
              <Link href="/services/sea-freight" className="px-4 py-2.5 hover:bg-frexia-blue-light hover:text-frexia-blue rounded-lg transition-colors text-sm font-semibold">Sea Freight (FCL/LCL)</Link>
              <Link href="/services/land-transport" className="px-4 py-2.5 hover:bg-frexia-blue-light hover:text-frexia-blue rounded-lg transition-colors text-sm font-semibold">Land Transport</Link>
              <Link href="/services/customs-clearance" className="px-4 py-2.5 hover:bg-frexia-blue-light hover:text-frexia-blue rounded-lg transition-colors text-sm font-semibold">Customs Clearance</Link>
              <Link href="/services/cross-trade" className="px-4 py-2.5 hover:bg-frexia-blue-light hover:text-frexia-blue rounded-lg transition-colors text-sm font-semibold">Cross Trade Logistics</Link>
            </div>
          </div>

          {/* Industries Link */}
          <div className="relative group py-2">
            <Link href="/industries" className="flex items-center gap-1 hover:text-frexia-blue transition-colors cursor-pointer">
              Industries
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="transition-transform duration-200 group-hover:rotate-180">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </Link>
            <div className="absolute top-full left-0 mt-1 w-72 bg-white border border-gray-100 rounded-xl shadow-xl p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform scale-95 group-hover:scale-100 z-50 text-gray-800 flex flex-col gap-1">
              <Link href="/industries/aircraft-spare-aog" className="px-4 py-2.5 hover:bg-frexia-blue-light hover:text-frexia-blue rounded-lg transition-colors text-sm font-semibold">Aircraft Spare &amp; AOG</Link>
              <Link href="/industries/healthcare-pharmaceuticals" className="px-4 py-2.5 hover:bg-frexia-blue-light hover:text-frexia-blue rounded-lg transition-colors text-sm font-semibold">Healthcare &amp; Pharmaceuticals</Link>
              <Link href="/industries/oil-gas" className="px-4 py-2.5 hover:bg-frexia-blue-light hover:text-frexia-blue rounded-lg transition-colors text-sm font-semibold">Oil &amp; Gas</Link>
              <Link href="/industries/technology-manufacturing" className="px-4 py-2.5 hover:bg-frexia-blue-light hover:text-frexia-blue rounded-lg transition-colors text-sm font-semibold">Technology &amp; Manufacturing</Link>
              <Link href="/industries/manufacturing" className="px-4 py-2.5 hover:bg-frexia-blue-light hover:text-frexia-blue rounded-lg transition-colors text-sm font-semibold">Manufacturing</Link>
              <Link href="/industries/automotive" className="px-4 py-2.5 hover:bg-frexia-blue-light hover:text-frexia-blue rounded-lg transition-colors text-sm font-semibold">Automotive</Link>
              <Link href="/industries/construction" className="px-4 py-2.5 hover:bg-frexia-blue-light hover:text-frexia-blue rounded-lg transition-colors text-sm font-semibold">Construction</Link>
              <Link href="/industries/food-beverage" className="px-4 py-2.5 hover:bg-frexia-blue-light hover:text-frexia-blue rounded-lg transition-colors text-sm font-semibold">Food &amp; Beverage</Link>
              <Link href="/industries/dangerous-goods" className="px-4 py-2.5 hover:bg-frexia-blue-light hover:text-frexia-blue rounded-lg transition-colors text-sm font-semibold">Dangerous Goods</Link>
            </div>
          </div>

          <Link href="/careers" className="hover:text-frexia-blue transition-colors">Careers</Link>
          <Link href="/contact-us" className="hover:text-frexia-blue transition-colors">Contact Us</Link>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden sm:flex items-center gap-3">
            {/* Blue circular icon container */}
            <a
              href="tel:+97142244022"
              className="w-12 h-12 rounded-full bg-frexia-blue text-white flex items-center justify-center hover:bg-frexia-blue-hover active:scale-95 transition-all duration-300 animate-pulse-ring"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="animate-shake-bell">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </a>
            {/* Double line text block */}
            <div className="flex flex-col text-left leading-tight">
              <span className="text-gray-900 text-sm font-bold font-heading">Hotline</span>
              <a
                href="tel:+97142244022"
                className="text-slate-700 text-base font-bold hover:underline transition-colors mt-0.5"
              >
                +971 422 440 22
              </a>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}
