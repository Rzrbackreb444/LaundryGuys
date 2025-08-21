import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { NavigationMenu, NavigationMenuItem, NavigationMenuList } from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { 
  Menu, 
  Building2, 
  DollarSign, 
  TrendingUp,
  User, 
  LogOut, 
  LayoutDashboard,
  CreditCard,
  ChevronDown,
  Star,
  Users,
  Megaphone,
  Store
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import laundryGuysLogoPath from "@assets/Laundry Guys_1753516674471.png";

export default function LaundryGuysNavigation() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const { isAuthenticated, user, isLoading } = useAuth();

  // STREAMLINED NAVIGATION - Focus on MONEY-MAKING features
  const primaryNavigation = [
    { 
      name: "Marketplace", 
      href: "/marketplace", 
      icon: Building2,
      description: "Buy & Sell Laundromats",
      hot: true 
    },
    { 
      name: "Advertising", 
      href: "/advertising", 
      icon: Megaphone,
      description: "Boost Your Listings", 
      revenue: true 
    },
    { 
      name: "Create Listing", 
      href: "/create-listing", 
      icon: TrendingUp,
      description: "Mutation-Grade Intelligence", 
      hot: true 
    },
    { 
      name: "Pricing", 
      href: "/mutation-pricing", 
      icon: DollarSign,
      description: "Sliding Scale Pricing", 
      revenue: true 
    },
    { 
      name: "Equipment", 
      href: "/equipment-marketplace", 
      icon: Store,
      description: "Equipment Solutions" 
    },
    { 
      name: "Financing", 
      href: "/funding-hub", 
      icon: DollarSign,
      description: "Get Funded Fast" 
    }
  ];

  return (
    <header className="fixed top-0 w-full bg-white/98 dark:bg-slate-900/98 backdrop-blur-md border-b border-gray-200/60 dark:border-gray-800/60 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* PROFESSIONAL LOGO */}
          <Link href="/" className="flex items-center space-x-4 group">
            <img 
              src={laundryGuysLogoPath} 
              alt="Laundry Guys" 
              className="h-12 w-auto transition-transform group-hover:scale-105" 
            />
            <div>
              <div className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
                Laundry Guys
              </div>
              <div className="text-xs text-gray-600 dark:text-gray-400 font-medium">
                65K+ Member Marketplace
              </div>
            </div>
          </Link>

          {/* MAIN NAVIGATION - REVENUE FOCUSED */}
          <NavigationMenu className="hidden lg:flex">
            <NavigationMenuList className="flex space-x-2">
              {primaryNavigation.map((item) => {
                const Icon = item.icon;
                return (
                  <NavigationMenuItem key={item.name}>
                    <Link href={item.href}>
                      <Button
                        variant={location === item.href ? "default" : "ghost"}
                        size="default"
                        className={`
                          flex items-center gap-2 px-4 py-2 font-medium transition-all
                          ${item.hot ? 'bg-gradient-to-r from-teal-600 to-teal-700 text-white hover:from-teal-700 hover:to-teal-800 shadow-md' : ''}
                          ${item.revenue ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white hover:from-orange-600 hover:to-red-700 shadow-md' : ''}
                          ${location === item.href && !item.hot && !item.revenue ? 'bg-teal-100 text-teal-700 dark:bg-teal-900/20 dark:text-teal-300' : ''}
                        `}
                        data-testid={`nav-${item.name.toLowerCase()}`}
                      >
                        <Icon className="h-4 w-4" />
                        {item.name}
                        {item.hot && <Badge className="ml-1 bg-yellow-400 text-black text-xs px-2">HOT</Badge>}
                        {item.revenue && <Badge className="ml-1 bg-green-500 text-white text-xs px-2">💰</Badge>}
                      </Button>
                    </Link>
                  </NavigationMenuItem>
                );
              })}
            </NavigationMenuList>
          </NavigationMenu>

          {/* REVENUE HIGHLIGHTS */}
          <div className="hidden xl:flex items-center gap-4 px-4 py-2 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/10 dark:to-emerald-900/10 rounded-lg border border-green-200 dark:border-green-800">
            <div className="flex items-center gap-2 text-green-700 dark:text-green-400">
              <Users className="h-4 w-4" />
              <span className="text-sm font-semibold">65,100 Members</span>
            </div>
            <div className="w-px h-4 bg-green-300"></div>
            <div className="flex items-center gap-2 text-green-700 dark:text-green-400">
              <TrendingUp className="h-4 w-4" />
              <span className="text-sm font-semibold">$2.3M+ Sales</span>
            </div>
          </div>

          {/* AUTH MENU */}
          <div className="flex items-center gap-3">
            {isLoading ? (
              <div className="animate-spin w-5 h-5 border-2 border-teal-500 border-t-transparent rounded-full"></div>
            ) : isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button 
                    variant="ghost" 
                    className="flex items-center gap-2 hover:bg-teal-50 dark:hover:bg-teal-900/20 px-3 py-2 rounded-lg"
                    data-testid="user-menu-trigger"
                  >
                    <div className="w-8 h-8 bg-gradient-to-br from-teal-500 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                      {user?.firstName?.charAt(0) || user?.email?.charAt(0)?.toUpperCase() || 'U'}
                    </div>
                    <div className="hidden md:block text-left">
                      <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
                        {user?.firstName || user?.email?.split('@')[0] || 'User'}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        Member
                      </div>
                    </div>
                    <ChevronDown className="h-4 w-4 text-gray-500" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 p-2">
                  <div className="px-3 py-2 border-b border-gray-200 dark:border-gray-700 mb-2">
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                      {user?.firstName || 'User Account'}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {user?.email || 'member@laundryguys.net'}
                    </p>
                  </div>
                  
                  <DropdownMenuItem asChild>
                    <Link href="/revenue-dashboard" className="flex items-center gap-3 px-3 py-2 cursor-pointer">
                      <LayoutDashboard className="h-4 w-4 text-teal-600" />
                      <span>Dashboard</span>
                    </Link>
                  </DropdownMenuItem>
                  
                  <DropdownMenuItem asChild>
                    <Link href="/payment-dashboard" className="flex items-center gap-3 px-3 py-2 cursor-pointer">
                      <CreditCard className="h-4 w-4 text-blue-600" />
                      <span>Payment History</span>
                    </Link>
                  </DropdownMenuItem>
                  
                  <DropdownMenuSeparator />
                  
                  <DropdownMenuItem asChild>
                    <a href="/api/logout" className="flex items-center gap-3 px-3 py-2 cursor-pointer text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20">
                      <LogOut className="h-4 w-4" />
                      <span>Sign Out</span>
                    </a>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link href="/api/login">
                <Button 
                  className="bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700 text-white font-medium px-6 py-2 shadow-md transition-all"
                  data-testid="sign-in-button"
                >
                  <User className="h-4 w-4 mr-2" />
                  Join 65K Members
                </Button>
              </Link>
            )}
          </div>

          {/* MOBILE MENU */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="sm" className="p-2">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80 p-0">
              <div className="bg-gradient-to-b from-teal-50 to-white dark:from-teal-900/20 dark:to-slate-900 h-full">
                
                {/* Mobile Header */}
                <div className="p-6 border-b border-teal-200 dark:border-teal-800">
                  <div className="flex items-center space-x-3 mb-4">
                    <img src={laundryGuysLogoPath} alt="Laundry Guys" className="h-10 w-auto" />
                    <div>
                      <div className="font-bold text-teal-700 dark:text-teal-300">Laundry Guys</div>
                      <div className="text-xs text-teal-600 dark:text-teal-400">65K+ Members</div>
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-r from-green-100 to-emerald-100 dark:from-green-900/20 dark:to-emerald-900/20 rounded-lg p-3 text-center">
                    <div className="text-sm font-semibold text-green-800 dark:text-green-300">
                      $2.3M+ in Sales This Year
                    </div>
                  </div>
                </div>

                {/* Mobile Navigation */}
                <div className="p-4 space-y-2">
                  {primaryNavigation.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link key={item.name} href={item.href}>
                        <Button
                          variant={location === item.href ? "default" : "ghost"}
                          className={`
                            w-full justify-start flex items-center gap-4 py-3 px-4
                            ${item.hot ? 'bg-teal-100 text-teal-700 hover:bg-teal-200' : ''}
                            ${item.revenue ? 'bg-orange-100 text-orange-700 hover:bg-orange-200' : ''}
                          `}
                          onClick={() => setIsOpen(false)}
                          data-testid={`mobile-nav-${item.name.toLowerCase()}`}
                        >
                          <Icon className="h-5 w-5" />
                          <div>
                            <div className="font-medium">{item.name}</div>
                            <div className="text-xs text-gray-500">{item.description}</div>
                          </div>
                          {item.hot && <Badge className="ml-auto bg-teal-600 text-white">HOT</Badge>}
                          {item.revenue && <Badge className="ml-auto bg-orange-500 text-white">💰</Badge>}
                        </Button>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}