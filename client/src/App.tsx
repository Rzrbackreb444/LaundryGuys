import { Switch, Route } from "wouter";
import { lazy } from "react";
import OptimalHub from "./pages/OptimalHub";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { HelmetProvider } from "react-helmet-async";
import NotFound from "@/pages/not-found";
import LaundryGuysHomePremium from "@/pages/LaundryGuysHomePremium";
import PremiumLocationAnalysis from "@/pages/PremiumLocationAnalysis";
import ProfessionalDocuments from "@/pages/ProfessionalDocuments";
import ConsultingMarketplace from "@/pages/ConsultingMarketplace";
import EquipmentMarketplace from "@/pages/EquipmentMarketplace";
import Contact from "@/pages/Contact";
import SubdomainHub from "@/pages/SubdomainHub";
import SubdomainServices from "@/pages/SubdomainServices";
import LaundryEverything from "@/pages/LaundryEverything";
import Dashboard from "@/pages/Dashboard";
import PlatformHub from "@/pages/PlatformHub";
import CRMDashboard from "@/pages/CRMDashboard";
import EquipmentCalculator from "@/pages/EquipmentCalculator";
import AILocationAnalysis from "@/pages/AILocationAnalysis";
import ServiceTechAI from "@/pages/ServiceTechAI";
import ExpertLocationAnalysis from "@/pages/ExpertLocationAnalysis";
import CompleteBusinessJourney from "@/pages/CompleteBusinessJourney";
import InnovationLab from "@/pages/InnovationLab";
import Premium3DDesign from "@/pages/Premium3DDesign";
import AIConsultingPro from "@/pages/AIConsultingPro";
import AllInOneExpert from "@/pages/AllInOneExpert";
import PartsMarketplace from "@/pages/PartsMarketplace";
import LaundryLocator from "@/pages/LaundryLocator";
import OptimalBusinessFlow from "@/pages/OptimalBusinessFlow";
import ToolsMarketplace from "@/pages/ToolsMarketplace";
import TokenPricing from "@/pages/TokenPricing";
import DualChoiceConfig from "@/pages/DualChoiceConfig";
import EquipmentDiagnosticsPro from "@/pages/EquipmentDiagnosticsPro";
import LaundryGuysNavigation from "@/components/LaundryGuysNavigation";
import Checkout from "@/pages/Checkout";
import PaymentSuccess from "@/pages/PaymentSuccess";
import PaymentDashboard from "@/pages/PaymentDashboard";
import OwnerJourney from "@/pages/OwnerJourney";
import SuccessJourney from "@/pages/SuccessJourney";
import FinancingHub from "@/pages/FinancingHub";
import RealEstateHub from "@/pages/RealEstateHub";
import AIAdvisor from "@/pages/AIAdvisor";
import EquipmentSolutions from "@/pages/EquipmentSolutions";
import ATMSolutions from "@/pages/ATMSolutions";
import ProfessionalServices from "@/pages/ProfessionalServices";
import TrueBrutalAssessment from "@/pages/TrueBrutalAssessment";
import Landing from "@/pages/Landing";
import RevenueDashboard from "@/pages/RevenueDashboard";
import PlatformAssessment100 from "@/pages/PlatformAssessment100";
import SocialShareStrategy from "@/pages/SocialShareStrategy";
import FundingHub from "@/pages/FundingHub";
import { useAuth } from "@/hooks/useAuth";
import Marketplace from "@/pages/Marketplace";
import Advertising from "@/pages/Advertising";

function Router() {
  const { isAuthenticated, isLoading } = useAuth();

  // Show loading state while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-teal-600 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return (
    <Switch>
      {/* Home route */}
      <Route path="/" component={isAuthenticated ? LaundryGuysHomePremium : Landing} />
      
      {/* Public routes */}
      <Route path="/landing" component={Landing} />
      <Route path="/tools-marketplace" component={ToolsMarketplace} />
      <Route path="/optimal-flow" component={OptimalBusinessFlow} />
      <Route path="/token-pricing" component={TokenPricing} />
      <Route path="/contact" component={Contact} />
      <Route path="/success-journey" component={SuccessJourney} />
      <Route path="/financing-hub" component={FundingHub} />
      <Route path="/funding" component={FundingHub} />
      <Route path="/financing" component={FundingHub} />
      <Route path="/real-estate-hub" component={RealEstateHub} />
      <Route path="/ai-advisor" component={AIAdvisor} />
      <Route path="/equipment-solutions" component={EquipmentSolutions} />
      <Route path="/atm-solutions" component={ATMSolutions} />
      <Route path="/professional-services" component={ProfessionalServices} />
      <Route path="/assessment" component={TrueBrutalAssessment} />
      <Route path="/brutal-assessment" component={TrueBrutalAssessment} />
      <Route path="/true-brutal-assessment" component={TrueBrutalAssessment} />
      <Route path="/revenue-dashboard" component={RevenueDashboard} />
      <Route path="/platform-100" component={PlatformAssessment100} />
      <Route path="/social-share" component={SocialShareStrategy} />
      
      {/* Business Tools */}
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/user-dashboard" component={Dashboard} />
      <Route path="/profile" component={Dashboard} />
      <Route path="/purchase-history" component={PaymentDashboard} />
      <Route path="/crm" component={CRMDashboard} />
      <Route path="/owner-journey" component={OwnerJourney} />
      <Route path="/location-analysis" component={PremiumLocationAnalysis} />
      <Route path="/ai-location-analysis" component={AILocationAnalysis} />
      <Route path="/expert-location-analysis" component={ExpertLocationAnalysis} />
      
      {/* Marketplace */}
      <Route path="/marketplace" component={Marketplace} />
      <Route path="/equipment" component={EquipmentMarketplace} />
      <Route path="/parts" component={PartsMarketplace} />
      <Route path="/real-estate" component={RealEstateHub} />
      <Route path="/financing" component={FinancingHub} />
      <Route path="/consulting" component={ConsultingMarketplace} />
      <Route path="/templates" component={ProfessionalDocuments} />
      
      {/* Services */}
      <Route path="/equipment-calculator" component={EquipmentCalculator} />
      <Route path="/service-tech" component={ServiceTechAI} />
      <Route path="/ai-consulting" component={AIConsultingPro} />
      <Route path="/all-in-one" component={AllInOneExpert} />
      <Route path="/locator" component={LaundryLocator} />
      <Route path="/dual-choice" component={DualChoiceConfig} />
      <Route path="/diagnostics" component={EquipmentDiagnosticsPro} />
      
      {/* Payment */}
      <Route path="/checkout" component={Checkout} />
      <Route path="/payment-success" component={PaymentSuccess} />
      
      {/* Revenue System */}
      <Route path="/advertising" component={Advertising} />
      <Route path="/create-listing" component={lazy(() => import("./pages/CreateListing"))} />
      <Route path="/mutation-pricing" component={lazy(() => import("./pages/MutationPricing"))} />
      
      {/* Legacy routes */}
      <Route path="/platform-hub" component={PlatformHub} />
      <Route path="/subdomains" component={SubdomainServices} />
      <Route path="/everything" component={LaundryEverything} />
      <Route path="/ai-location" component={AILocationAnalysis} />
      <Route path="/expert-location" component={ExpertLocationAnalysis} />
      <Route path="/servicetech-ai" component={ServiceTechAI} />
      <Route path="/ai-service-tech-premium" component={lazy(() => import("./pages/AIServiceTechPremium"))} />
      <Route path="/equipment-diagnostics-pro" component={EquipmentDiagnosticsPro} />
      <Route path="/complete-journey" component={CompleteBusinessJourney} />
      <Route path="/innovation-lab" component={InnovationLab} />
      <Route path="/premium-3d-design" component={Premium3DDesign} />
      <Route path="/ai-consulting-pro" component={AIConsultingPro} />
      <Route path="/all-in-one-expert" component={AllInOneExpert} />
      <Route path="/parts-marketplace" component={PartsMarketplace} />
      <Route path="/laundry-locator" component={LaundryLocator} />
      <Route path="/dual-choice-config" component={DualChoiceConfig} />
      <Route path="/payments" component={PaymentDashboard} />
      <Route path="/digital-assistant" component={lazy(() => import("./pages/DigitalServiceAssistant"))} />
      <Route path="/unified-platform" component={lazy(() => import("./pages/UnifiedPlatform"))} />
      <Route path="/immersive-hub" component={lazy(() => import("./pages/ImmersiveHub"))} />
      <Route path="/structured-solutions" component={lazy(() => import("./pages/StructuredSolutions"))} />
      <Route path="/community-forum" component={lazy(() => import("./pages/CommunityForum"))} />
      <Route path="/industry-research" component={lazy(() => import("./pages/IndustryResearchIntelligence"))} />
      <Route path="/all-in-one-hub" component={OptimalHub} />
      
      {/* 404 - Must be last */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <LaundryGuysNavigation />
          <Router />
        </TooltipProvider>
      </QueryClientProvider>
    </HelmetProvider>
  );
}

export default App;