"use client";
import { motion } from "framer-motion";
import { FiPhone, FiMapPin, FiClock } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { BUSINESS } from "@/lib/data";

export default function ContactSection() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-block text-accent font-inter font-semibold text-sm uppercase tracking-wider mb-3">
            Get In Touch
          </span>
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Find Us &amp; Contact Us
          </h2>
          <p className="text-gray-500 font-inter max-w-xl mx-auto">
            We&apos;re always ready to help plan your perfect event. Reach out
            anytime.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl overflow-hidden shadow-card h-[400px]"
          >
            <iframe
              src={BUSINESS.mapEmbed}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Thanshika Catering Services Location"
            />
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Address */}
            <div className="flex items-start gap-4 p-5 rounded-2xl bg-primary-50 border border-primary/10">
              <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center shrink-0">
                <FiMapPin className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-playfair font-bold text-gray-900 mb-1">
                  Our Location
                </h3>
                <p className="text-gray-600 font-inter text-sm leading-relaxed">
                  {BUSINESS.address}
                </p>
              </div>
            </div>

            {/* Phone */}
            <a
              href={BUSINESS.phoneLink}
              className="flex items-center gap-4 p-5 rounded-2xl bg-primary-50 border border-primary/10 hover:bg-primary/10 transition-colors group"
            >
              <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center shrink-0">
                <FiPhone className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-playfair font-bold text-gray-900 mb-1">
                  Call Us
                </h3>
                <p className="text-primary font-inter font-semibold group-hover:text-primary-dark">
                  {BUSINESS.phoneFormatted}
                </p>
              </div>
            </a>

            {/* WhatsApp */}
            <a
              href={BUSINESS.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-5 rounded-2xl bg-green-50 border border-green-200 hover:bg-green-100 transition-colors group"
            >
              <div className="w-12 h-12 rounded-xl bg-green-500 flex items-center justify-center shrink-0">
                <FaWhatsapp className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-playfair font-bold text-gray-900 mb-1">
                  WhatsApp Us
                </h3>
                <p className="text-green-700 font-inter text-sm">
                  Chat for instant quote &amp; booking
                </p>
              </div>
            </a>

            {/* Hours */}
            <div className="flex items-center gap-4 p-5 rounded-2xl bg-accent/10 border border-accent/20">
              <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center shrink-0">
                <FiClock className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-playfair font-bold text-gray-900 mb-1">
                  Service Hours
                </h3>
                <p className="text-gray-600 font-inter text-sm">
                  Open 24 Hours • 7 Days a Week
                </p>
                <span className="inline-block mt-1 text-xs font-bold text-accent bg-accent/15 px-2 py-0.5 rounded-full">
                  Always Available
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
