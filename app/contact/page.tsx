"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { FiPhone, FiMapPin, FiClock } from "react-icons/fi";
import { FaWhatsapp, FaStar } from "react-icons/fa";
import { BUSINESS } from "@/lib/data";

const EVENT_TYPES = [
  "Wedding",
  "Reception",
  "Housewarming",
  "Engagement",
  "Corporate Event",
  "Birthday Party",
  "Family Function",
  "Other",
];

const BUDGET_RANGES = [
  "Under ₹50,000",
  "₹50,000 - ₹1,00,000",
  "₹1,00,000 - ₹2,00,000",
  "₹2,00,000 - ₹5,00,000",
  "Above ₹5,00,000",
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    eventType: "",
    guestCount: "",
    budget: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Build WhatsApp message
    const msg = encodeURIComponent(
      `Hello Thanshika Catering Services! 🙏\n\nNew enquiry details:\n\n` +
        `👤 Name: ${form.name}\n` +
        `📱 Phone: ${form.phone}\n` +
        `🎉 Event: ${form.eventType}\n` +
        `👥 Guests: ${form.guestCount}\n` +
        `💰 Budget: ${form.budget}\n` +
        `📝 Message: ${form.message}`
    );
    setTimeout(() => {
      window.open(`https://wa.me/${BUSINESS.whatsapp}?text=${msg}`, "_blank");
      setSubmitted(true);
      setLoading(false);
    }, 800);
  };

  return (
    <>
      {/* Hero */}
      <section className="relative pt-24 pb-16 bg-hero-gradient overflow-hidden">
        <div className="container-custom relative z-10 text-center">
          <span className="inline-block text-accent-light font-inter text-sm font-semibold uppercase tracking-wider mb-4">
            Talk To Us
          </span>
          <h1 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-5">
            Contact Us
          </h1>
          <p className="text-white/75 font-inter text-lg max-w-2xl mx-auto">
            Ready to plan your event? Get in touch and we&apos;ll create the
            perfect catering experience for you.
          </p>
          <div className="flex items-center justify-center gap-2 mt-4">
            <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/15 text-white text-sm font-inter">
              <FiClock className="w-4 h-4" />
              Open 24 Hours
            </span>
            <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/15 text-white text-sm font-inter">
              <FaStar className="w-4 h-4 text-accent-light" />
              4.9 Rated
            </span>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-playfair text-2xl font-bold text-gray-900 mb-2">
                Get Your Free Quote
              </h2>
              <p className="text-gray-500 font-inter text-sm mb-6">
                Fill in the details below and we&apos;ll send you a customized
                quote via WhatsApp.
              </p>

              {submitted ? (
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="p-8 rounded-2xl bg-primary-50 border border-primary/20 text-center"
                >
                  <div className="text-5xl mb-4">🎉</div>
                  <h3 className="font-playfair text-2xl font-bold text-primary mb-2">
                    Enquiry Sent!
                  </h3>
                  <p className="text-gray-600 font-inter text-sm mb-4">
                    Your enquiry has been sent to WhatsApp. We&apos;ll respond
                    within minutes!
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-primary font-inter font-semibold text-sm underline"
                  >
                    Send Another Enquiry
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-700 font-inter font-medium text-sm mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Enter your name"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none font-inter text-sm transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-inter font-medium text-sm mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="Your WhatsApp number"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none font-inter text-sm transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-inter font-medium text-sm mb-1.5">
                      Event Type *
                    </label>
                    <select
                      name="eventType"
                      required
                      value={form.eventType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none font-inter text-sm transition-all bg-white"
                    >
                      <option value="">Select event type</option>
                      {EVENT_TYPES.map((et) => (
                        <option key={et} value={et}>
                          {et}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-700 font-inter font-medium text-sm mb-1.5">
                        Guest Count *
                      </label>
                      <input
                        type="text"
                        name="guestCount"
                        required
                        value={form.guestCount}
                        onChange={handleChange}
                        placeholder="e.g. 100, 200-300"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none font-inter text-sm transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-inter font-medium text-sm mb-1.5">
                        Budget Range
                      </label>
                      <select
                        name="budget"
                        value={form.budget}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none font-inter text-sm transition-all bg-white"
                      >
                        <option value="">Select budget</option>
                        {BUDGET_RANGES.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-inter font-medium text-sm mb-1.5">
                      Additional Message
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Any specific requirements, date, venue details..."
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none font-inter text-sm transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-green-500 text-white font-bold font-inter text-base hover:bg-green-600 transition-all duration-300 disabled:opacity-70"
                  >
                    {loading ? (
                      <span className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full" />
                    ) : (
                      <FaWhatsapp className="w-5 h-5" />
                    )}
                    {loading ? "Sending..." : "Send via WhatsApp"}
                  </button>

                  <p className="text-center text-gray-400 font-inter text-xs">
                    Your details will be sent to us via WhatsApp. We respond
                    within minutes.
                  </p>
                </form>
              )}
            </motion.div>

            {/* Contact Info + Map */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              {/* Quick Contact */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a
                  href={BUSINESS.phoneLink}
                  className="flex items-center gap-3 p-5 rounded-2xl bg-primary text-white hover:bg-primary-dark transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                    <FiPhone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-inter text-xs text-white/70">Call Us</p>
                    <p className="font-bold font-inter text-sm">
                      {BUSINESS.phone}
                    </p>
                  </div>
                </a>
                <a
                  href={BUSINESS.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-5 rounded-2xl bg-green-500 text-white hover:bg-green-600 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                    <FaWhatsapp className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-inter text-xs text-white/70">WhatsApp</p>
                    <p className="font-bold font-inter text-sm">Chat Now</p>
                  </div>
                </a>
              </div>

              {/* Address */}
              <div className="flex items-start gap-4 p-5 rounded-2xl bg-primary-50 border border-primary/10">
                <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shrink-0">
                  <FiMapPin className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-playfair font-bold text-gray-900 mb-1">
                    Our Address
                  </h3>
                  <p className="text-gray-600 font-inter text-sm leading-relaxed">
                    {BUSINESS.address}
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-center gap-4 p-5 rounded-2xl bg-accent/10 border border-accent/20">
                <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center shrink-0">
                  <FiClock className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-playfair font-bold text-gray-900 mb-1">
                    Working Hours
                  </h3>
                  <p className="text-gray-700 font-inter text-sm">
                    24 Hours • 7 Days a Week
                  </p>
                  <span className="inline-block mt-1 px-2 py-0.5 bg-accent text-white text-xs font-bold rounded-full">
                    Always Open
                  </span>
                </div>
              </div>

              {/* Map */}
              <div className="rounded-2xl overflow-hidden shadow-card h-64">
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
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
