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
import { Menu, Target, LayoutDashboard, Building2, Phone, ChevronDown, Users, Zap, DollarSign, User, CreditCard, LogOut, ExternalLink } from "lucide-react";
import { TokenStatus } from "@/components/TokenStatus";
import { useAuth } from "@/hooks/useAuth";
import laundryGuysLogoPath from "@assets/Laundry Guys_1753516674471.png";

export default function LaundryGuysNavigation() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const { isAuthenticated, user, isLoading } = useAuth();

  const navigation = [
    { name: "Complete Hub", href: "/" },
    { 
      name: "Digital Service Tech", 
      href: "/digital-assistant", 
      description: "AI Equipment Diagnostics & Repair",
      featured: true,
      subitems: [
        { name: "Digital Assistant", href: "/digital-assistant" },
        { name: "Equipment Diagnostics Pro", href: "/equipment-diagnostics-pro" },
        { name: "Parts Marketplace", href: "/parts-marketplace" },
        { name: "Service Tech AI", href: "/ai-service-tech-premium" }
      ]
    },
    { 
      name: "Community Forum", 
      href: "/community-forum", 
      description: "65,000+ Owner Network",
      featured: true,
      subitems: [
        { name: "Success Stories", href: "/community-forum" },
        { name: "Equipment Help", href: "/community-forum" },
        { name: "Business Growth", href: "/community-forum" },
        { name: "Expert Answers", href: "/community-forum" }
      ]
    },
    { 
      name: "Structured Solutions", 
      href: "/structured-solutions", 
      description: "Complete Business Framework",
      featured: true,
      subitems: [
        { name: "Acquisition Path", href: "/structured-solutions" },
        { name: "Operations Path", href: "/structured-solutions" },
        { name: "Optimization Path", href: "/structured-solutions" },
        { name: "Owner Journey", href: "/owner-journey" }
      ]
    },
    { 
      name: "Location Intelligence", 
      href: "/location-analysis", 
      description: "Site Analysis & Demographics",
      subitems: [
        { name: "Location Analysis Pro", href: "/location-analysis" },
        { name: "Laundromat Locator", href: "/laundry-locator" },
        { name: "Real Estate Listings", href: "/laundry-locator" },
        { name: "Market Research", href: "/ai-location" }
      ]
    },
    { 
      name: "Equipment Marketplace", 
      href: "/equipment-marketplace", 
      description: "Buy & Sell Equipment",
      subitems: [
        { name: "Equipment Browse", href: "/equipment-marketplace" },
        { name: "Equipment Calculator", href: "/equipment-calculator" },
        { name: "Business Documents", href: "/professional-documents" }
      ]
    },
    { 
      name: "Professional Services", 
      href: "/professional-services", 
      description: "Complete Business Solutions",
      subitems: [
        { name: "Professional Services", href: "/professional-services" },
        { name: "Equipment Solutions", href: "/equipment-solutions" },
        { name: "ATM Solutions", href: "/atm-solutions" },
        { name: "Nicholas Kremers Consulting", href: "/consulting" },
        { name: "Social Share Strategy", href: "/social-share" }
      ]
    }
  ];

  const externalNavigation = [
    { name: "Equipment Hub", url: "https://equipment.laundryguys.net" },
    { name: "Location Tools", url: "https://location.laundryguys.net" },
    { name: "Service Tech", url: "https://service.laundryguys.net" },
    { name: "Financing Solutions", url: "https://funding.laundryguys.net" }
  ];

  return (
    <header className="fixed top-0 w-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/">
            <div className="flex items-center space-x-3">
              <img src={laundryGuysLogoPath} alt="Laundry Guys" className="h-10 w-auto" />
              <div>
                <div className="text-xl font-bold text-teal-600 dark:text-teal-400">
                  Laundry Guys
                </div>
                <div className="text-xs text-gray-600 dark:text-gray-400">
                  Professional Business Platform
                </div>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <NavigationMenu className="hidden lg:flex">
            <NavigationMenuList className="flex space-x-1">
              {navigation.map((item) => (
                <NavigationMenuItem key={item.name} className="relative group">
                  {item.subitems ? (
                    <div className="relative">
                      <Button
                        variant="ghost"
                        size="sm"
                        className={`flex items-center gap-2 ${item.featured ? 'bg-teal-600 text-white hover:bg-teal-700' : ''}`}
                      >
                        {item.name}
                        <ChevronDown className="h-3 w-3" />
                      </Button>
                      
                      {/* Dropdown Menu */}
                      <div className="absolute left-0 top-full mt-1 w-56 bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                        <div className="p-3 border-b border-gray-200 dark:border-gray-700">
                          <p className="font-semibold text-sm">{item.name}</p>
                          <p className="text-xs text-gray-600 dark:text-gray-400">{item.description}</p>
                        </div>
                        <div className="p-1">
                          {item.subitems.map((subitem) => (
                            <Link key={subitem.name} href={subitem.href}>
                              <Button
                                variant="ghost"
                                size="sm"
                                className={`w-full justify-start text-left ${location === subitem.href ? 'bg-teal-50 text-teal-700 dark:bg-teal-900/20 dark:text-teal-300' : ''}`}
                              >
                                {subitem.name}
                              </Button>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <Link href={item.href}>
                      <Button
                        variant={location === item.href ? "default" : "ghost"}
                        size="sm"
                        className={`flex items-center gap-2 ${item.featured ? 'bg-teal-600 text-white hover:bg-teal-700' : ''}`}
                      >
                        {item.name}
                        {item.featured && <Badge variant="secondary" className="ml-1 bg-yellow-500 text-white text-xs">NEW</Badge>}
                      </Button>
                    </Link>
                  )}
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>

          {/* External Links */}
          <div className="hidden md:flex items-center gap-2">
            {externalNavigation.map((item) => (
              <Button
                key={item.name}
                variant="outline"
                size="sm"
                className="text-teal-600 border-teal-200 hover:bg-teal-50"
                onClick={() => window.open(item.url, '_blank')}
              >
                {item.name}
              </Button>
            ))}
          </div>

          {/* Authentication Menu */}
          <div className="flex items-center gap-3">
            {isLoading ? (
              <div className="animate-spin w-4 h-4 border-2 border-teal-400 border-t-transparent rounded-full"></div>
            ) : isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center gap-2 text-gray-700 hover:bg-gray-100">
                    <User className="h-4 w-4" />
                    <span className="hidden md:inline">{user?.firstName || user?.email?.split('@')[0] || 'Account'}</span>
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard" className="flex items-center gap-2">
                      <LayoutDashboard className="h-4 w-4" />
                      Dashboard
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/payments" className="flex items-center gap-2">
                      <CreditCard className="h-4 w-4" />
                      Payment History
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <a href="/api/logout" className="flex items-center gap-2 text-red-600">
                      <LogOut className="h-4 w-4" />
                      Sign Out
                    </a>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link href="/api/login">
                <Button className="bg-teal-600 hover:bg-teal-700 text-white">
                  <User className="h-4 w-4 mr-2" />
                  Sign In
                </Button>
              </Link>
            )}
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="sm">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <div className="flex flex-col space-y-4 mt-8">
                <div className="flex items-center space-x-3 mb-6">
                  <img src={laundryGuysLogoPath} alt="Laundry Guys" className="h-8 w-auto" />
                  <div>
                    <div className="font-bold text-teal-600">Laundry Guys</div>
                    <div className="text-xs text-gray-600">Professional Platform</div>
                  </div>
                </div>
                {navigation.map((item) => (
                  <Link key={item.name} href={item.href}>
                    <Button
                      variant={location === item.href ? "default" : "ghost"}
                      className="w-full justify-start flex items-center gap-3"
                      onClick={() => setIsOpen(false)}
                    >
                      {item.name}
                    </Button>
                  </Link>
                ))}
                
                <div className="border-t pt-4 mt-4">
                  <div className="text-xs font-semibold text-gray-500 mb-2">ECOSYSTEM</div>
                  {externalNavigation.map((item) => (
                    <Button
                      key={item.name}
                      variant="ghost"
                      className="w-full justify-start flex items-center gap-3 text-teal-600"
                      onClick={() => {
                        window.open(item.url, '_blank');
                        setIsOpen(false);
                      }}
                    >
                      <ExternalLink className="h-4 w-4" />
                      {item.name}
                    </Button>
                  ))}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}