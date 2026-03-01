import Link from "next/link";
import { FiPhone, FiMail, FiMapPin, FiClock } from "react-icons/fi";
import { FaWhatsapp, FaStar } from "react-icons/fa";
import { BUSINESS } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Top Wave */}
      <div className="h-1 bg-gold-gradient" />

      <div className="container-custom py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <h3 className="font-playfair text-2xl font-bold text-white">
                Thanshika
              </h3>
              <p className="text-accent text-sm font-inter font-medium tracking-wider">
                CATERING SERVICES
              </p>
              <p className="text-gray-400 font-inter text-sm mt-1">
                தன்ஷிகா கேட்டரிங் சேர்விசஸ்
              </p>
            </div>
            <p className="text-gray-400 font-inter text-sm leading-relaxed mb-5">
              Professional catering service in Chennai with 4.9 star rating.
              Serving families and events with quality, quantity and perfection.
            </p>
            <div className="flex items-center gap-1 mb-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <FaStar key={i} className="w-4 h-4 text-accent" />
              ))}
              <span className="text-white font-bold ml-2">4.9</span>
              <span className="text-gray-400 text-sm ml-1">(106 reviews)</span>
            </div>
            <div className="flex gap-3">
              <a
                href={BUSINESS.phoneLink}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-white text-sm font-semibold font-inter hover:bg-primary-dark transition-colors"
              >
                <FiPhone className="w-4 h-4" />
                Call
              </a>
              <a
                href={BUSINESS.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-green-600 text-white text-sm font-semibold font-inter hover:bg-green-700 transition-colors"
              >
                <FaWhatsapp className="w-4 h-4" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-playfair text-lg font-semibold mb-5 text-white">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Us" },
                { href: "/services", label: "Our Services" },
                { href: "/menu", label: "Our Menu" },
                { href: "/gallery", label: "Gallery" },
                { href: "/contact", label: "Contact Us" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 font-inter text-sm hover:text-accent transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-playfair text-lg font-semibold mb-5 text-white">
              Our Services
            </h4>
            <ul className="space-y-2.5">
              {[
                "Wedding Catering",
                "Reception Catering",
                "Housewarming Catering",
                "Engagement Catering",
                "Corporate Events",
                "Customized Packages",
              ].map((service) => (
                <li key={service}>
                  <Link
                    href="/services"
                    className="text-gray-400 font-inter text-sm hover:text-accent transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-playfair text-lg font-semibold mb-5 text-white">
              Contact Info
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <FiMapPin className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                <span className="text-gray-400 font-inter text-sm leading-relaxed">
                  {BUSINESS.address}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <FiPhone className="w-4 h-4 text-accent shrink-0" />
                <a
                  href={BUSINESS.phoneLink}
                  className="text-gray-400 font-inter text-sm hover:text-white transition-colors"
                >
                  {BUSINESS.phoneFormatted}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaWhatsapp className="w-4 h-4 text-accent shrink-0" />
                <a
                  href={BUSINESS.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 font-inter text-sm hover:text-white transition-colors"
                >
                  WhatsApp Us
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FiClock className="w-4 h-4 text-accent shrink-0" />
                <span className="text-gray-400 font-inter text-sm">
                  Open 24 Hours, 7 Days
                </span>
              </li>
              <li className="flex items-center gap-3">
                <FiMail className="w-4 h-4 text-accent shrink-0" />
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="text-gray-400 font-inter text-sm hover:text-white transition-colors"
                >
                  {BUSINESS.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container-custom py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 font-inter text-sm text-center md:text-left">
            © {new Date().getFullYear()} Thanshika Catering Services. All rights reserved.
          </p>
          <p className="text-gray-500 font-inter text-sm text-center">
            Made with ❤️ for quality catering in Chennai
          </p>
          <p className="text-gray-600 font-inter text-xs">
            Kattupakkam • Chennai • Tamil Nadu
          </p>
        </div>
      </div>
    </footer>
  );
}
