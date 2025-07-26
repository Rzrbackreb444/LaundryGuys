import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { NavigationMenu, NavigationMenuItem, NavigationMenuList } from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Target, LayoutDashboard, Building2, Phone, ChevronDown, Users, Zap, DollarSign } from "lucide-react";
import { TokenStatus } from "@/components/TokenStatus";
import laundryGuysLogoPath from "@assets/Laundry Guys_1753516674471.png";

export default function LaundryGuysNavigation() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navigation = [
    { name: "Dashboard", href: "/", icon: <Building2 className="h-4 w-4" /> },
    { 
      name: "Marketplace", 
      href: "/equipment", 
      icon: <Building2 className="h-5 w-5" />,
      description: "Equipment, Parts & Real Estate",
      subitems: [
        { name: "Equipment", href: "/equipment" },
        { name: "Parts", href: "/parts-marketplace" },
        { name: "Real Estate", href: "/laundry-locator" }
      ]
    },
    { 
      name: "Business", 
      href: "/optimal-flow", 
      icon: <Target className="h-5 w-5" />,
      description: "Templates & Resources",
      subitems: [
        { name: "Success Journey", href: "/optimal-flow" },
        { name: "Business Templates", href: "/tools-marketplace" },
        { name: "Industry Resources", href: "/parts-marketplace" }
      ]
    },
    { 
      name: "Expert Services", 
      href: "/all-in-one-expert", 
      icon: <Users className="h-5 w-5" />,
      description: "Complete Business Expert Package",
      featured: true,
      subitems: [
        { name: "All-in-One Expert", href: "/all-in-one-expert" },
        { name: "Location Intelligence Pro", href: "/location-intelligence-pro" },
        { name: "Equipment & Setup Pro", href: "/equipment-setup-pro" },
        { name: "Financing & Capital Pro", href: "/financing-capital-pro" },
        { name: "Digital Service Tech Pro", href: "/digital-service-tech-pro" }
      ]
    },
    { 
      name: "Financing", 
      href: "/dual-choice-config", 
      icon: <DollarSign className="h-5 w-5" />,
      description: "Capital & Funding Options",
      subitems: [
        { name: "Equipment Financing", href: "/equipment-calculator" },
        { name: "Capital Options", href: "/dual-choice-config" },
        { name: "White Label Setup", href: "/token-pricing" }
      ]
    }
  ];

  const externalNavigation = [
    { name: "Get Funding", url: "https://funding.laundryguys.net", icon: "💰" },
    { name: "Equipment", url: "https://equipment.laundryguys.net", icon: "🏭" },
    { name: "Dual AI Hub", url: "https://ai.laundryguys.net", icon: "🤖" }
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
                        <span className="text-lg">{item.icon}</span>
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
                        {item.icon}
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
                <span className="mr-1">{item.icon}</span>
                {item.name}
              </Button>
            ))}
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
                      {item.icon}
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
                      <span>{item.icon}</span>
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