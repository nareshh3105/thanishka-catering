import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FiCheckCircle, FiArrowRight } from "react-icons/fi";
import QuoteSection from "@/components/home/QuoteSection";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Thanshika Catering Services — Chennai's trusted catering service with 4.9 rating. Professional, quality, customized menus since inception.",
};

const values = [
  {
    icon: "🏆",
    title: "Quality First",
    desc: "Only the freshest ingredients sourced daily for every event we cater.",
  },
  {
    icon: "⚖️",
    title: "Generous Quantity",
    desc: "We always prepare extra — no guest will ever go without food at your event.",
  },
  {
    icon: "💰",
    title: "Fair Pricing",
    desc: "Premium catering at reasonable prices. No hidden charges, ever.",
  },
  {
    icon: "⏰",
    title: "Punctuality",
    desc: "We arrive early, set up professionally, and serve on time, every time.",
  },
  {
    icon: "🧹",
    title: "Hygiene Standards",
    desc: "Strict food safety practices from kitchen to serving table.",
  },
  {
    icon: "🤝",
    title: "Customer Focus",
    desc: "Your satisfaction is our mission. We go above and beyond for every client.",
  },
];

const serviceAreas = [
  "Kattupakkam",
  "Porur",
  "Valasaravakkam",
  "Mogappair",
  "Anna Nagar",
  "Chrompet",
  "Tambaram",
  "Velachery",
  "T. Nagar",
  "Guindy",
  "Ambattur",
  "Avadi",
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-24 pb-16 bg-hero-gradient overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full border border-white" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full border border-white" />
        </div>
        <div className="container-custom relative z-10 text-center">
          <span className="inline-block text-accent-light font-inter text-sm font-semibold uppercase tracking-wider mb-4">
            Our Story
          </span>
          <h1 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-5">
            About Thanshika Catering
          </h1>
          <p className="text-white/75 font-inter text-lg max-w-2xl mx-auto">
            A trusted name in professional catering across Chennai — built on
            passion, quality, and genuine care for our clients.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-float">
              <Image
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80"
                alt="Thanshika Catering Services"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/50 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-4 flex items-center gap-4">
                  <div className="text-3xl">⭐</div>
                  <div>
                    <p className="font-playfair font-bold text-primary text-xl">
                      4.9 Rating
                    </p>
                    <p className="text-gray-600 font-inter text-sm">
                      Based on 106+ genuine reviews
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <span className="inline-block text-accent font-inter font-semibold text-sm uppercase tracking-wider mb-4">
                Who We Are
              </span>
              <h2 className="font-playfair text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
                Chennai&apos;s Most Trusted{" "}
                <span className="gradient-text">Catering Partner</span>
              </h2>
              <div className="space-y-4 text-gray-600 font-inter leading-relaxed">
                <p>
                  Thanshika Catering Services was founded with a simple mission:
                  to bring restaurant-quality food to every family celebration,
                  with the warmth and care that a home-cooked meal provides.
                </p>
                <p>
                  Based in Kattupakkam, Chennai, we have grown into one of the
                  most sought-after catering services in the city, known for our
                  exceptional food quality, generous portions, and
                  professionalism that shines through at every event.
                </p>
                <p>
                  Our team of experienced chefs and service staff work
                  tirelessly to ensure that every dish served meets our
                  exacting standards. From traditional Tamil breakfast items
                  like Ven Pongal and Sambar to our signature biryanis and
                  elaborate wedding spreads, we take pride in every plate.
                </p>
                <p>
                  What truly sets us apart is our dedication to customization.
                  We understand that every family has unique tastes, traditions,
                  and budgets — and we honor that by crafting menus that feel
                  personal and authentic.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-primary-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="inline-block text-accent font-inter font-semibold text-sm uppercase tracking-wider mb-3">
              Our Values
            </span>
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-gray-900">
              Built on <span className="gradient-text">Core Principles</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <div
                key={i}
                className="bg-white p-6 rounded-2xl shadow-card border border-gray-100 hover:-translate-y-1 transition-transform duration-300"
              >
                <div className="text-4xl mb-4">{v.icon}</div>
                <h3 className="font-playfair text-xl font-bold text-gray-900 mb-2">
                  {v.title}
                </h3>
                <p className="text-gray-500 font-inter text-sm">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specialties */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <span className="inline-block text-accent font-inter font-semibold text-sm uppercase tracking-wider mb-4">
                What Makes Us Special
              </span>
              <h2 className="font-playfair text-3xl font-bold text-gray-900 mb-6">
                Our <span className="gradient-text">Specializations</span>
              </h2>
              <ul className="space-y-4">
                {[
                  "Housewarming specialists with authentic Tamil breakfast menus",
                  "Wedding and reception catering with grand spreads",
                  "Customized menus for any dietary preference or tradition",
                  "Proactive backup food for extra unexpected guests",
                  "Professional, uniformed serving staff for every event",
                  "Transparent pricing with no hidden charges",
                  "Early setup and timely cleanup after events",
                  "Serving all areas across Chennai with reliable delivery",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <FiCheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-gray-700 font-inter text-sm leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 mt-8 px-6 py-3.5 rounded-full bg-primary text-white font-semibold font-inter hover:bg-primary-dark transition-all duration-300 hover:-translate-y-0.5 shadow-green"
              >
                Book Our Services
                <FiArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="relative h-[450px] rounded-3xl overflow-hidden shadow-float">
              <Image
                src="https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&q=80"
                alt="Our Speciality Dishes"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-10">
            <span className="inline-block text-accent font-inter font-semibold text-sm uppercase tracking-wider mb-3">
              Coverage
            </span>
            <h2 className="font-playfair text-3xl font-bold text-gray-900 mb-4">
              Areas We <span className="gradient-text">Serve in Chennai</span>
            </h2>
            <p className="text-gray-500 font-inter max-w-xl mx-auto">
              We provide catering services across all major areas in Chennai and
              its suburbs.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {serviceAreas.map((area) => (
              <span
                key={area}
                className="px-5 py-2.5 bg-white border border-primary/20 text-primary font-inter font-medium text-sm rounded-full shadow-sm hover:bg-primary hover:text-white transition-all duration-200 cursor-default"
              >
                📍 {area}
              </span>
            ))}
            <span className="px-5 py-2.5 bg-primary text-white font-inter font-medium text-sm rounded-full">
              & All Chennai
            </span>
          </div>
        </div>
      </section>

      <QuoteSection />
    </>
  );
}
