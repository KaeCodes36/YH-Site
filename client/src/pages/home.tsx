import { useEffect } from "react";
import HeroSection from "@/components/hero-section";
import ServicesOverview from "@/components/services-overview";
import WhyChooseUs from "@/components/why-choose-us";
import Testimonials from "@/components/testimonials";
import ServiceAreas from "@/components/service-areas";
import ContactForm from "@/components/contact-form";

export default function Home() {
  useEffect(() => {
    document.title = "YellowHats Commercial Painters - South Africa's Premier Commercial Painting Company";
  }, []);

  return (
    <div>
      <HeroSection />
      <ServicesOverview />
      <WhyChooseUs />
      <Testimonials />
      <ServiceAreas />
      <ContactForm />
    </div>
  );
}
