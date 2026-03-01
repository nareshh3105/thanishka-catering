"use client";
import { FiPhone } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { RiMessage2Line } from "react-icons/ri";
import { BUSINESS } from "@/lib/data";
import Link from "next/link";

export default function MobileBottomBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden mobile-bottom-bar bg-white border-t border-gray-200 shadow-[0_-4px_20px_rgba(0,0,0,0.1)]">
      <div className="grid grid-cols-3 divide-x divide-gray-200">
        <a
          href={BUSINESS.phoneLink}
          className="flex flex-col items-center justify-center py-3 gap-1 text-primary hover:bg-primary/5 transition-colors active:bg-primary/10"
        >
          <FiPhone className="w-5 h-5" />
          <span className="text-xs font-semibold font-inter">Call Now</span>
        </a>

        <a
          href={BUSINESS.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-3 gap-1 bg-green-500 text-white hover:bg-green-600 transition-colors active:bg-green-700"
        >
          <FaWhatsapp className="w-5 h-5" />
          <span className="text-xs font-semibold font-inter">WhatsApp</span>
        </a>

        <Link
          href="/contact"
          className="flex flex-col items-center justify-center py-3 gap-1 text-accent hover:bg-accent/5 transition-colors active:bg-accent/10"
        >
          <RiMessage2Line className="w-5 h-5" />
          <span className="text-xs font-semibold font-inter">Get Quote</span>
        </Link>
      </div>
    </div>
  );
}
