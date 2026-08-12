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
    <nav
      className={`w-full flex items-center justify-between px-8 py-4 fixed top-0 left-0 right-0 z-50 bg-white text-frexia-dark shadow-sm transition-transform duration-300 ease-in-out ${isVisible ? "translate-y-0" : "-translate-y-full"
        }`}
    >
      <Link href="/" className="font-heading">
        <Image src="/logo/logo.png" alt="logo" width={180} height={80} style={{ width: "auto", height: "60px" }} priority />
      </Link>

      <div className="hidden lg:flex gap-6 items-center font-medium text-sm tracking-wide">
        <Link href="/" className="hover:text-frexia-blue transition-colors">Home</Link>

        {/* Services Dropdown */}
        <div className="relative group py-2">
          <button className="flex items-center gap-1 hover:text-frexia-blue transition-colors cursor-pointer">
            Services
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="transition-transform duration-200 group-hover:rotate-180">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
          <div className="absolute top-full left-0 mt-1 w-56 bg-white border border-gray-100 rounded-xl shadow-xl p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform scale-95 group-hover:scale-100 z-50 text-gray-800 flex flex-col gap-1">
            <Link href="#" className="px-4 py-2 hover:bg-frexia-blue-light hover:text-frexia-blue rounded-lg transition-colors text-xs font-semibold">Air Freight</Link>
            <Link href="#" className="px-4 py-2 hover:bg-frexia-blue-light hover:text-frexia-blue rounded-lg transition-colors text-xs font-semibold">Sea Freight (FCL/LCL)</Link>
            <Link href="#" className="px-4 py-2 hover:bg-frexia-blue-light hover:text-frexia-blue rounded-lg transition-colors text-xs font-semibold">Land Transport</Link>
            <Link href="#" className="px-4 py-2 hover:bg-frexia-blue-light hover:text-frexia-blue rounded-lg transition-colors text-xs font-semibold">Customs Clearance</Link>
            <Link href="#" className="px-4 py-2 hover:bg-frexia-blue-light hover:text-frexia-blue rounded-lg transition-colors text-xs font-semibold">Cross Trade Logistics</Link>
          </div>
        </div>

        {/* Industries Dropdown */}
        <div className="relative group py-2">
          <button className="flex items-center gap-1 hover:text-frexia-blue transition-colors cursor-pointer">
            Industries
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="transition-transform duration-200 group-hover:rotate-180">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
          <div className="absolute top-full left-0 mt-1 w-64 bg-white border border-gray-100 rounded-xl shadow-xl p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform scale-95 group-hover:scale-100 z-50 text-gray-800 flex flex-col gap-1">
            <Link href="#" className="px-4 py-2 hover:bg-frexia-blue-light hover:text-frexia-blue rounded-lg transition-colors text-xs font-semibold">Aircraft Spare &amp; AOG</Link>
            <Link href="#" className="px-4 py-2 hover:bg-frexia-blue-light hover:text-frexia-blue rounded-lg transition-colors text-xs font-semibold">Healthcare &amp; Pharmaceuticals</Link>
            <Link href="#" className="px-4 py-2 hover:bg-frexia-blue-light hover:text-frexia-blue rounded-lg transition-colors text-xs font-semibold">Oil &amp; Gas</Link>
            <Link href="#" className="px-4 py-2 hover:bg-frexia-blue-light hover:text-frexia-blue rounded-lg transition-colors text-xs font-semibold">Technology &amp; Manufacturing</Link>
            <Link href="#" className="px-4 py-2 hover:bg-frexia-blue-light hover:text-frexia-blue rounded-lg transition-colors text-xs font-semibold">Manufacturing</Link>
            <Link href="#" className="px-4 py-2 hover:bg-frexia-blue-light hover:text-frexia-blue rounded-lg transition-colors text-xs font-semibold">Automotive</Link>
            <Link href="#" className="px-4 py-2 hover:bg-frexia-blue-light hover:text-frexia-blue rounded-lg transition-colors text-xs font-semibold">Construction</Link>
            <Link href="#" className="px-4 py-2 hover:bg-frexia-blue-light hover:text-frexia-blue rounded-lg transition-colors text-xs font-semibold">Food &amp; Beverage</Link>
            <Link href="#" className="px-4 py-2 hover:bg-frexia-blue-light hover:text-frexia-blue rounded-lg transition-colors text-xs font-semibold">Dangerous Goods</Link>
          </div>
        </div>

        <Link href="#" className="hover:text-frexia-blue transition-colors">Technology</Link>
        <Link href="#" className="hover:text-frexia-blue transition-colors">Careers</Link>
        <Link href="#" className="hover:text-frexia-blue transition-colors">About Us</Link>
      </div>

      <div className="flex items-center gap-6">
        <a
          href="tel:+971551082212"
          className="hidden sm:flex items-center gap-1.5 text-xs font-bold text-frexia-dark hover:text-frexia-blue transition-colors"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
          +971 55 10 82 212
        </a>
        <Link
          href="#"
          className="bg-frexia-blue text-white px-6 py-2.5 rounded-md text-sm font-semibold hover:bg-blue-700 transition-colors duration-300"
        >
          Contact Us
        </Link>
      </div>
    </nav>
  );
}
