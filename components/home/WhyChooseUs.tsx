"use client";
import { motion } from "framer-motion";

const reasons = [
  {
    icon: "🏆",
    title: "4.9 Star Rating",
    description:
      "Consistently rated 4.9/5 by our clients. Over 106 genuine reviews reflecting our commitment to excellence.",
  },
  {
    icon: "🍽️",
    title: "Quality & Quantity",
    description:
      "We never compromise on quality. Generous portions ensure every guest leaves satisfied and happy.",
  },
  {
    icon: "⏰",
    title: "On-Time Service",
    description:
      "Punctuality is our promise. We arrive early, set up perfectly, and serve on schedule every time.",
  },
  {
    icon: "👨‍🍳",
    title: "Customized Menus",
    description:
      "Your event is unique. We craft personalized menus that match your tastes, traditions, and budget.",
  },
  {
    icon: "🛡️",
    title: "Backup Arrangements",
    description:
      "We proactively prepare backup food for extra guests — so no one ever goes without a plate.",
  },
  {
    icon: "💰",
    title: "Reasonable Pricing",
    description:
      "Premium catering doesn't have to break the bank. We offer competitive pricing with no hidden charges.",
  },
  {
    icon: "🌿",
    title: "Hygiene Certified",
    description:
      "Food safety is paramount. Our kitchen and serving process meet strict hygiene standards always.",
  },
  {
    icon: "📞",
    title: "24/7 Availability",
    description:
      "We're available around the clock for inquiries, bookings, and last-minute arrangements.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="section-padding bg-hero-gradient relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-white/5 -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-accent/10 translate-y-1/2 -translate-x-1/2" />

      <div className="container-custom relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-block text-accent-light font-inter font-semibold text-sm uppercase tracking-wider mb-3">
            Our Promise
          </span>
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-white mb-4">
            Why Families Choose{" "}
            <span className="text-accent-light">Thanshika</span>
          </h2>
          <p className="text-white/70 font-inter max-w-2xl mx-auto">
            Eight reasons why we&apos;re the most trusted catering service in
            Kattupakkam and across Chennai.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 hover:bg-white/20 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="text-4xl mb-4">{reason.icon}</div>
              <h3 className="font-playfair text-lg font-bold text-white mb-2 group-hover:text-accent-light transition-colors">
                {reason.title}
              </h3>
              <p className="text-white/65 font-inter text-sm leading-relaxed">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
