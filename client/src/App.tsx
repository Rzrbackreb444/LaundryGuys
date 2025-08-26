import "./index.css";
import { Switch, Route } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import Contact from "@/pages/Contact";
import Dashboard from "@/pages/Dashboard";
import OwnerJourney from "@/pages/OwnerJourney";
import PremiumLocationAnalysis from "@/pages/PremiumLocationAnalysis";
import AILocationAnalysis from "@/pages/AILocationAnalysis";
import ExpertLocationAnalysis from "@/pages/ExpertLocationAnalysis";
import LaundryGuysHomePremium from "@/pages/LaundryGuysHomePremium";
import Landing from "@/pages/Landing";
import FundingHub from "@/pages/FundingHub";
import CreateListing from "@/pages/CreateListing";
import ListingDetail from "@/pages/ListingDetail";
import Equipment from "@/pages/Equipment";
import Affiliates from "@/pages/Affiliates";
import AdminDashboard from "@/pages/AdminDashboard";
import DatabaseManager from "@/pages/DatabaseManager";
import { useAuth } from "@/hooks/useAuth";
import Marketplace from "@/pages/Marketplace";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      queryFn: async ({ queryKey }) => {
        const [url, params] = queryKey as [string, Record<string, any>?];
        if (params) {
          const searchParams = new URLSearchParams();
          Object.entries(params).forEach(([key, value]) => {
            if (value !== undefined && value !== null && value !== '') {
              searchParams.append(key, value.toString());
            }
          });
          const urlWithParams = `${url}?${searchParams.toString()}`;
          return apiRequest("GET", urlWithParams);
        }
        return apiRequest("GET", url);
      },
    },
  },
});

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
      <Route path="/" component={Marketplace} />
      
      {/* Public routes */}
      <Route path="/landing" component={Landing} />
      <Route path="/contact" component={Contact} />
      <Route path="/funding" component={FundingHub} />
      <Route path="/financing" component={FundingHub} />
      
      {/* Business Tools */}
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/owner-journey" component={OwnerJourney} />
      <Route path="/location-analysis" component={PremiumLocationAnalysis} />
      <Route path="/ai-location-analysis" component={AILocationAnalysis} />
      <Route path="/expert-location-analysis" component={ExpertLocationAnalysis} />
      
      {/* Marketplace */}
      <Route path="/marketplace" component={Marketplace} />
      <Route path="/marketplace/create" component={CreateListing} />
      <Route path="/marketplace/listings/:id" component={ListingDetail} />
      
      {/* Equipment Intelligence */}
      <Route path="/equipment" component={Equipment} />
      
      {/* Affiliate Management */}
      <Route path="/affiliates" component={Affiliates} />
      
      {/* Admin Dashboard */}
      <Route path="/admin" component={AdminDashboard} />
      <Route path="/admin/*" component={AdminDashboard} />
      
      {/* 404 - catches all other routes */}
      <Route>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">404</h1>
            <p className="text-gray-600 dark:text-gray-400 mb-4">Page not found</p>
            <a href="/" className="text-teal-600 hover:text-teal-700">Go home</a>
          </div>
        </div>
      </Route>
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router />
      <Toaster />
    </QueryClientProvider>
  );
}

export default App;