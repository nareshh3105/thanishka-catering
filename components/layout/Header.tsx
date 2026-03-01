"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX, FiPhone } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { BUSINESS } from "@/lib/data";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/menu", label: "Menu" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-md py-2"
            : "bg-transparent py-4"
        }`}
      >
        <div className="container-custom flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-tight group">
            <span
              className={`font-playfair font-bold text-xl md:text-2xl transition-colors duration-300 ${
                scrolled ? "text-primary" : "text-white"
              } group-hover:text-accent`}
            >
              Thanshika
            </span>
            <span
              className={`text-xs font-inter font-medium tracking-wider transition-colors duration-300 ${
                scrolled ? "text-accent" : "text-accent-light"
              }`}
            >
              CATERING SERVICES
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`font-inter font-medium text-sm transition-colors duration-200 relative group ${
                  scrolled ? "text-gray-700 hover:text-primary" : "text-white/90 hover:text-white"
                } ${pathname === link.href ? (scrolled ? "text-primary" : "text-white") : ""}`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-0.5 left-0 h-0.5 bg-accent transition-all duration-300 ${
                    pathname === link.href ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={BUSINESS.phoneLink}
              className={`flex items-center gap-1.5 text-sm font-semibold font-inter transition-colors duration-200 ${
                scrolled ? "text-primary hover:text-primary-dark" : "text-white hover:text-accent-light"
              }`}
            >
              <FiPhone className="w-4 h-4" />
              {BUSINESS.phone}
            </a>
            <a
              href={BUSINESS.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-green-500 text-white text-sm font-semibold font-inter hover:bg-green-600 transition-all duration-200 hover:-translate-y-0.5 shadow-md"
            >
              <FaWhatsapp className="w-4 h-4" />
              WhatsApp
            </a>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            className="md:hidden p-2 rounded-lg transition-colors duration-200 text-white bg-primary/80 hover:bg-primary"
          >
            {menuOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-primary-dark pt-20 px-6 md:hidden overflow-y-auto"
          >
            <nav className="flex flex-col gap-2">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <Link
                    href={link.href}
                    className={`block py-3 px-4 rounded-xl text-lg font-semibold font-inter transition-all duration-200 ${
                      pathname === link.href
                        ? "bg-white/20 text-white"
                        : "text-white/80 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="mt-8 flex flex-col gap-3">
              <a
                href={BUSINESS.phoneLink}
                className="flex items-center justify-center gap-2 py-4 rounded-2xl bg-primary text-white font-bold font-inter text-lg"
              >
                <FiPhone className="w-5 h-5" />
                Call Now
              </a>
              <a
                href={BUSINESS.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-4 rounded-2xl bg-green-500 text-white font-bold font-inter text-lg"
              >
                <FaWhatsapp className="w-5 h-5" />
                WhatsApp Us
              </a>
            </div>

            <div className="mt-8 text-center">
              <p className="text-white/50 font-inter text-sm">தன்ஷிகா கேட்டரிங் சேர்விசஸ்</p>
              <p className="text-accent-light font-semibold mt-1">⭐ 4.9 Rating • 24 Hours Open</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
