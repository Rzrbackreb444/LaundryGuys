import { useState } from "react";
import { Button } from "@/components/ui/button";
import { NavigationMenu, NavigationMenuItem, NavigationMenuList } from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Menu, MapPin, CreditCard, Mail, Home } from "lucide-react";
import { Link, useLocation } from "wouter";
import transparentLogoPath from "@assets/transparent logo tlfg_1753417899708.png";

export default function Navigation() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navigation = [
    { name: "Home", href: "/", icon: <Home className="h-4 w-4" /> },
    { name: "Location Analysis", href: "/location-analysis", icon: <MapPin className="h-4 w-4" /> },
    { name: "Pricing", href: "/pricing", icon: <CreditCard className="h-4 w-4" /> },
    { name: "Contact", href: "/contact", icon: <Mail className="h-4 w-4" /> }
  ];

  return (
    <header className="fixed top-0 w-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/">
            <div className="flex items-center space-x-2">
              <img src={transparentLogoPath} alt="TLFG" className="h-8 w-auto" />
              <div className="hidden sm:block">
                <div className="text-lg font-bold text-gray-900 dark:text-white">
                  LaundryGuys
                </div>
                <div className="text-xs text-gray-600 dark:text-gray-400">
                  Professional Site Analysis
                </div>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <NavigationMenu className="hidden md:flex">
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

          {/* Credits Badge */}
          <div className="hidden md:flex items-center gap-4">
            <Badge variant="outline" className="flex items-center gap-1">
              <CreditCard className="h-3 w-3" />
              0 Credits
            </Badge>
            <Button size="sm" className="bg-primary">
              Buy Credits
            </Button>
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="sm">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <div className="flex flex-col space-y-4 mt-8">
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
                <div className="border-t pt-4">
                  <div className="flex items-center justify-between mb-4">
                    <Badge variant="outline" className="flex items-center gap-1">
                      <CreditCard className="h-3 w-3" />
                      0 Credits
                    </Badge>
                  </div>
                  <Button className="w-full bg-primary">
                    Buy Credits
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}