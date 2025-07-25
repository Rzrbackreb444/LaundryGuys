import HeroSection from "@/components/hero-section";
import QualificationForm from "@/components/qualification-form";
import LoanCalculator from "@/components/loan-calculator";
import TransparencyDisclosure from "@/components/transparency-disclosure";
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
      <section id="calculator" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Professional Loan Calculator</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Calculate exact monthly payments and see which of my financing partners best fits your situation
            </p>
          </div>
          <LoanCalculator />
        </div>
      </section>
      <TransparencyDisclosure />
      <FinancingPrograms />
      <EquipmentSection />
      <AboutSection />
      <ProcessSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
