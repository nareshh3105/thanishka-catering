"use client";
import { motion } from "framer-motion";

const events = [
  { icon: "🎊", name: "Wedding Receptions", desc: "Grand celebrations" },
  { icon: "🏠", name: "Housewarmings", desc: "New beginnings" },
  { icon: "💑", name: "Engagements", desc: "Special moments" },
  { icon: "🎂", name: "Birthday Parties", desc: "Joyful occasions" },
  { icon: "🏢", name: "Corporate Events", desc: "Professional gatherings" },
  { icon: "🙏", name: "Pooja Functions", desc: "Sacred ceremonies" },
  { icon: "👨‍👩‍👧‍👦", name: "Family Gatherings", desc: "Reunion meals" },
  { icon: "🎓", name: "Graduation Parties", desc: "Achievement celebrations" },
];

export default function EventTypes() {
  return (
    <section className="section-padding bg-primary-50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block text-accent font-inter font-semibold text-sm uppercase tracking-wider mb-3">
            Events We Cater
          </span>
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Perfect Catering for{" "}
            <span className="gradient-text">Every Event</span>
          </h2>
          <p className="text-gray-500 font-inter max-w-xl mx-auto">
            No matter the occasion, we bring the same passion and professionalism
            to every event we serve.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6">
          {events.map((event, i) => (
            <motion.div
              key={event.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              whileHover={{ y: -6 }}
              className="flex flex-col items-center text-center p-6 bg-white rounded-2xl shadow-card border border-gray-100 cursor-default"
            >
              <span className="text-4xl mb-3">{event.icon}</span>
              <h3 className="font-playfair font-bold text-gray-900 text-sm md:text-base mb-1">
                {event.name}
              </h3>
              <p className="text-gray-500 font-inter text-xs">{event.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
