import HeroSection from "@/components/hero-section";
import QualificationForm from "@/components/qualification-form";
import FinancingPrograms from "@/components/financing-programs";
import EquipmentSection from "@/components/equipment-section";
import AboutSection from "@/components/about-section";
import ProcessSection from "@/components/process-section";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <HeroSection />
      <QualificationForm />
      <FinancingPrograms />
      <EquipmentSection />
      <AboutSection />
      <ProcessSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
