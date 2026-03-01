import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FiCheckCircle, FiArrowRight, FiPhone } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { SERVICES, BUSINESS } from "@/lib/data";
import QuoteSection from "@/components/home/QuoteSection";

export const metadata: Metadata = {
  title: "Catering Services",
  description:
    "Explore Thanshika Catering Services — wedding catering, housewarming catering, reception, engagement, corporate events and customized catering packages in Chennai.",
};

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-24 pb-16 bg-hero-gradient overflow-hidden">
        <div className="container-custom relative z-10 text-center">
          <span className="inline-block text-accent-light font-inter text-sm font-semibold uppercase tracking-wider mb-4">
            What We Offer
          </span>
          <h1 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-5">
            Our Catering Services
          </h1>
          <p className="text-white/75 font-inter text-lg max-w-2xl mx-auto">
            From intimate housewarmings to grand wedding receptions, we bring
            the same passion and professionalism to every event.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding bg-white">
        <div className="container-custom space-y-20">
          {SERVICES.map((service, i) => (
            <div
              key={service.id}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                i % 2 === 1 ? "lg:grid-flow-col-dense" : ""
              }`}
            >
              {/* Image */}
              <div
                className={`relative h-[420px] rounded-3xl overflow-hidden shadow-float ${
                  i % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/40 to-transparent" />
                <div className="absolute top-5 left-5 w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-2xl">
                  {service.icon}
                </div>
              </div>

              {/* Content */}
              <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                <span className="inline-block text-accent font-inter font-semibold text-xs uppercase tracking-wider mb-3">
                  Service {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="font-playfair text-3xl font-bold text-gray-900 mb-4">
                  {service.title}
                </h2>
                <p className="text-gray-600 font-inter leading-relaxed mb-6">
                  {service.description}
                </p>

                <h3 className="font-playfair font-semibold text-gray-800 mb-3">
                  What&apos;s Included:
                </h3>
                <ul className="space-y-2.5 mb-8">
                  {service.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-center gap-3">
                      <FiCheckCircle className="w-5 h-5 text-primary shrink-0" />
                      <span className="text-gray-700 font-inter text-sm">
                        {benefit}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/contact"
                    className="flex items-center gap-2 px-5 py-3 rounded-full bg-primary text-white font-semibold font-inter text-sm hover:bg-primary-dark transition-all duration-300 hover:-translate-y-0.5 shadow-green"
                  >
                    Book This Service
                    <FiArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href={BUSINESS.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-3 rounded-full bg-green-500 text-white font-semibold font-inter text-sm hover:bg-green-600 transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <FaWhatsapp className="w-4 h-4" />
                    Quick Enquiry
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-primary-50">
        <div className="container-custom text-center">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Not Sure Which Package Fits?
          </h2>
          <p className="text-gray-600 font-inter max-w-xl mx-auto mb-8">
            Call us or WhatsApp us and we&apos;ll help you choose the perfect
            catering solution for your event and budget.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href={BUSINESS.phoneLink}
              className="flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-white font-bold font-inter hover:bg-primary-dark transition-all duration-300 hover:-translate-y-1 shadow-green"
            >
              <FiPhone className="w-5 h-5" />
              Call Now: {BUSINESS.phone}
            </a>
            <a
              href={BUSINESS.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-8 py-4 rounded-full bg-green-500 text-white font-bold font-inter hover:bg-green-600 transition-all duration-300 hover:-translate-y-1"
            >
              <FaWhatsapp className="w-5 h-5" />
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      <QuoteSection />
    </>
  );
}
