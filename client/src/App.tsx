import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Admin from "@/pages/admin";
import LaundryGuysHome from "@/pages/LaundryGuysHome";
import LaundryGuysHomePremium from "@/pages/LaundryGuysHomePremium";
import EquipmentMarketplace from "@/pages/EquipmentMarketplace";
import LaundryGuysMarketplace from "@/pages/LaundryGuysMarketplace";
import ConsultingMarketplace from "@/pages/ConsultingMarketplace";
import AILocationAnalysis from "@/pages/AILocationAnalysis";
import AIServiceTech from "@/pages/AIServiceTech";
import CreditsSystem from "@/pages/CreditsSystem";
import USAMarketplace from "@/pages/USAMarketplace";
import GlobalMarketplace from "@/pages/GlobalMarketplace";
import AIConsultingPro from "@/pages/AIConsultingPro";
import LaundryGuysOnboarding from "@/pages/LaundryGuysOnboarding";
import PremiumLocationAnalysis from "@/pages/PremiumLocationAnalysis";
import ProfessionalDocuments from "@/pages/ProfessionalDocuments";
import LaundryGuysNavigation from "@/components/LaundryGuysNavigation";

function Router() {
  return (
    <Switch>
      <Route path="/" component={LaundryGuysHomePremium} />
      <Route path="/finance" component={Home} />
      <Route path="/equipment" component={EquipmentMarketplace} />
      <Route path="/marketplace" component={LaundryGuysMarketplace} />
      <Route path="/consulting" component={ConsultingMarketplace} />
      <Route path="/ai-location" component={AILocationAnalysis} />
      <Route path="/ai-service" component={AIServiceTech} />
      <Route path="/credits" component={CreditsSystem} />
      <Route path="/usa-market" component={USAMarketplace} />
      <Route path="/global-market" component={GlobalMarketplace} />
      <Route path="/ai-consulting" component={AIConsultingPro} />
      <Route path="/onboarding" component={LaundryGuysOnboarding} />
      <Route path="/location-analysis" component={PremiumLocationAnalysis} />
      <Route path="/professional-documents" component={ProfessionalDocuments} />
      <Route path="/admin" component={Admin} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <LaundryGuysNavigation />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
