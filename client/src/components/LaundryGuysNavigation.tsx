import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { NavigationMenu, NavigationMenuItem, NavigationMenuList } from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, MapPin, FileText, Users, Building2, Phone } from "lucide-react";
import transparentLogoPath from "@assets/transparent logo tlfg_1753417899708.png";

export default function LaundryGuysNavigation() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navigation = [
    { name: "Home", href: "/", icon: <Building2 className="h-4 w-4" /> },
    { name: "Location Analysis", href: "/location-analysis", icon: <MapPin className="h-4 w-4" /> },
    { name: "Professional Documents", href: "/professional-documents", icon: <FileText className="h-4 w-4" /> },
    { name: "Expert Consulting", href: "/consulting", icon: <Users className="h-4 w-4" /> },
    { name: "Equipment", href: "/equipment", icon: <Building2 className="h-4 w-4" /> },
    { name: "Contact", href: "/contact", icon: <Phone className="h-4 w-4" /> }
  ];

  return (
    <header className="fixed top-0 w-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/">
            <div className="flex items-center space-x-3">
              <img src={transparentLogoPath} alt="TLFG" className="h-10 w-auto" />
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
                <NavigationMenuItem key={item.name}>
                  <Link href={item.href}>
                    <Button
                      variant={location === item.href ? "default" : "ghost"}
                      size="sm"
                      className="flex items-center gap-2"
                    >
                      {item.icon}
                      {item.name}
                    </Button>
                  </Link>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>

          {/* Platform Badge */}
          <div className="hidden md:flex items-center gap-4">
            <Badge variant="outline" className="text-teal-600 border-teal-200">
              Professional Platform
            </Badge>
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
                  <img src={transparentLogoPath} alt="TLFG" className="h-8 w-auto" />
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
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}