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
                TLFG Finance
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
          </div>
        </div>
      </div>
    </div>
  );
}