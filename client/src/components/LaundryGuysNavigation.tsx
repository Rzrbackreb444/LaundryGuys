import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function LaundryGuysNavigation() {
  const [location] = useLocation();

  return (
    <div className="fixed top-4 left-4 z-50">
      <div className="bg-slate-900/95 backdrop-blur border border-slate-700/50 rounded-lg p-3">
        <div className="flex items-center space-x-3">
          <Badge variant="secondary" className="bg-amber-500/10 text-amber-400 border-amber-500/20">
            Platform Preview
          </Badge>
          <div className="flex space-x-2">
            <Link href="/">
              <Button 
                size="sm" 
                variant={location === "/" ? "default" : "ghost"}
                className={location === "/" ? "bg-amber-500 text-slate-900" : "text-slate-300 hover:text-amber-400"}
              >
                TLFG
              </Button>
            </Link>
            <Link href="/laundryguys">
              <Button 
                size="sm" 
                variant={location === "/laundryguys" ? "default" : "ghost"}
                className={location === "/laundryguys" ? "bg-amber-500 text-slate-900" : "text-slate-300 hover:text-amber-400"}
              >
                LaundryGuys
              </Button>
            </Link>
            <Link href="/equipment">
              <Button 
                size="sm" 
                variant={location === "/equipment" ? "default" : "ghost"}
                className={location === "/equipment" ? "bg-amber-500 text-slate-900" : "text-slate-300 hover:text-amber-400"}
              >
                Equipment
              </Button>
            </Link>
            <Link href="/marketplace">
              <Button 
                size="sm" 
                variant={location === "/marketplace" ? "default" : "ghost"}
                className={location === "/marketplace" ? "bg-amber-500 text-slate-900" : "text-slate-300 hover:text-amber-400"}
              >
                Marketplace
              </Button>
            </Link>
            <Link href="/consulting">
              <Button 
                size="sm" 
                variant={location === "/consulting" ? "default" : "ghost"}
                className={location === "/consulting" ? "bg-amber-500 text-slate-900" : "text-slate-300 hover:text-amber-400"}
              >
                Consulting
              </Button>
            </Link>
            <Link href="/ai-consulting">
              <Button 
                size="sm" 
                variant={location === "/ai-consulting" ? "default" : "ghost"}
                className={location === "/ai-consulting" ? "bg-purple-500 text-white" : "text-slate-300 hover:text-purple-400"}
              >
                AI Pro Consulting
              </Button>
            </Link>
            <Link href="/ai-location">
              <Button 
                size="sm" 
                variant={location === "/ai-location" ? "default" : "ghost"}
                className={location === "/ai-location" ? "bg-amber-500 text-slate-900" : "text-slate-300 hover:text-amber-400"}
              >
                AI Location
              </Button>
            </Link>
            <Link href="/ai-service">
              <Button 
                size="sm" 
                variant={location === "/ai-service" ? "default" : "ghost"}
                className={location === "/ai-service" ? "bg-amber-500 text-slate-900" : "text-slate-300 hover:text-amber-400"}
              >
                AI Service
              </Button>
            </Link>
            <Link href="/credits">
              <Button 
                size="sm" 
                variant={location === "/credits" ? "default" : "ghost"}
                className={location === "/credits" ? "bg-amber-500 text-slate-900" : "text-slate-300 hover:text-amber-400"}
              >
                Credits
              </Button>
            </Link>
          </div>
          
          {/* Marketplace Split */}
          <div className="flex items-center space-x-2">
            <Link href="/usa-market">
              <Button 
                size="sm" 
                variant={location === "/usa-market" ? "default" : "outline"}
                className={location === "/usa-market" ? "bg-red-600 text-white" : "border-slate-600 text-slate-300 hover:bg-slate-700"}
              >
                🇺🇸 USA Market
              </Button>
            </Link>
            <Link href="/global-market">
              <Button 
                size="sm" 
                variant={location === "/global-market" ? "default" : "outline"}
                className={location === "/global-market" ? "bg-blue-600 text-white" : "border-slate-600 text-slate-300 hover:bg-slate-700"}
              >
                🌍 Global Market
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}