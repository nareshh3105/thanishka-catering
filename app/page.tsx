import HeroSection from "@/components/home/HeroSection";
import AboutPreview from "@/components/home/AboutPreview";
import ServicesOverview from "@/components/home/ServicesOverview";
import MenuHighlights from "@/components/home/MenuHighlights";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import EventTypes from "@/components/home/EventTypes";
import ReviewsCarousel from "@/components/home/ReviewsCarousel";
import GalleryPreview from "@/components/home/GalleryPreview";
import QuoteSection from "@/components/home/QuoteSection";
import FAQSection from "@/components/home/FAQSection";
import ContactSection from "@/components/home/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutPreview />
      <ServicesOverview />
      <MenuHighlights />
      <WhyChooseUs />
      <EventTypes />
      <ReviewsCarousel />
      <GalleryPreview />
      <QuoteSection />
      <FAQSection />
      <ContactSection />
    </>
  );
}
