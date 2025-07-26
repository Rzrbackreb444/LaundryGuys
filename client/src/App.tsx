import { Switch, Route } from "wouter";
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
import PartsMarketplace from "@/pages/PartsMarketplace";
import LaundryLocator from "@/pages/LaundryLocator";
import OptimalBusinessFlow from "@/pages/OptimalBusinessFlow";
import ToolsMarketplace from "@/pages/ToolsMarketplace";
import TokenPricing from "@/pages/TokenPricing";
import LaundryGuysNavigation from "@/components/LaundryGuysNavigation";

import Landing from "@/pages/Landing";
import UserDashboard from "@/pages/UserDashboard";
import ProfileSettings from "@/pages/ProfileSettings";
import PurchaseHistory from "@/pages/PurchaseHistory";
import { useAuth } from "@/hooks/useAuth";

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
      {/* Shared routes for all users */}
      <Route path="/tools-marketplace" component={ToolsMarketplace} />
      <Route path="/optimal-flow" component={OptimalBusinessFlow} />
      <Route path="/token-pricing" component={TokenPricing} />
      <Route path="/contact" component={Contact} />
      
      {!isAuthenticated ? (
        // Public routes for non-authenticated users
        <Route path="/" component={Landing} />
      ) : (
        // Protected routes for authenticated users
        <>
          <Route path="/" component={UserDashboard} />
          <Route path="/dashboard" component={Dashboard} />
          <Route path="/platform-hub" component={PlatformHub} />
          <Route path="/crm" component={CRMDashboard} />
          <Route path="/equipment-calculator" component={EquipmentCalculator} />
          <Route path="/location-analysis" component={PremiumLocationAnalysis} />
          <Route path="/professional-documents" component={ProfessionalDocuments} />
          <Route path="/consulting" component={ConsultingMarketplace} />
          <Route path="/equipment" component={EquipmentMarketplace} />
          <Route path="/subdomains" component={SubdomainServices} />
          <Route path="/everything" component={LaundryEverything} />
          <Route path="/ai-location" component={AILocationAnalysis} />
          <Route path="/expert-location" component={ExpertLocationAnalysis} />
          <Route path="/servicetech-ai" component={ServiceTechAI} />
          <Route path="/complete-journey" component={CompleteBusinessJourney} />
          <Route path="/innovation-lab" component={InnovationLab} />
          <Route path="/premium-3d-design" component={Premium3DDesign} />
          <Route path="/ai-consulting-pro" component={AIConsultingPro} />
          <Route path="/parts-marketplace" component={PartsMarketplace} />
          <Route path="/laundry-locator" component={LaundryLocator} />
          <Route path="/optimal-flow" component={OptimalBusinessFlow} />
          <Route path="/tools-marketplace" component={ToolsMarketplace} />
          <Route path="/token-pricing" component={TokenPricing} />
          <Route path="/profile" component={ProfileSettings} />
          <Route path="/purchases" component={PurchaseHistory} />
          <Route path="/contact" component={Contact} />
        </>
      )}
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
