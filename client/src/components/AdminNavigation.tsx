import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { 
  LayoutDashboard, 
  Building2, 
  Wrench, 
  DollarSign, 
  Users, 
  BarChart3, 
  Settings, 
  Database,
  Zap,
  MapPin,
  FileText,
  MessageSquare,
  PlusCircle,
  ChevronDown,
  Menu,
  X
} from "lucide-react";
import { cn } from "@/lib/utils";

interface NavItem {
  name: string;
  href: string;
  icon: any;
  badge?: string;
  children?: NavItem[];
}

const navigation: NavItem[] = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Marketplace",
    href: "/marketplace",
    icon: Building2,
    children: [
      { name: "Browse Listings", href: "/marketplace", icon: Building2 },
      { name: "Create Listing", href: "/marketplace/create", icon: PlusCircle },
      { name: "My Listings", href: "/marketplace/my-listings", icon: FileText },
    ]
  },
  {
    name: "Equipment Intelligence",
    href: "/equipment",
    icon: Wrench,
    badge: "AI",
  },
  {
    name: "Affiliate Network",
    href: "/affiliates",
    icon: DollarSign,
    children: [
      { name: "Partners", href: "/affiliates", icon: Users },
      { name: "Transactions", href: "/affiliates?tab=transactions", icon: DollarSign },
      { name: "Analytics", href: "/affiliates?tab=analytics", icon: BarChart3 },
    ]
  },
  {
    name: "Location Analysis",
    href: "/location-analysis",
    icon: MapPin,
    badge: "Premium",
    children: [
      { name: "AI Analysis", href: "/ai-location-analysis", icon: Zap },
      { name: "Expert Analysis", href: "/expert-location-analysis", icon: Users },
      { name: "Premium Analysis", href: "/location-analysis", icon: MapPin },
    ]
  },
  {
    name: "Financing Hub",
    href: "/funding",
    icon: DollarSign,
  },
  {
    name: "Admin Tools",
    href: "/admin",
    icon: Settings,
    children: [
      { name: "Database Manager", href: "/admin/database", icon: Database },
      { name: "AI Assistant", href: "/admin/ai", icon: Zap },
      { name: "Content Manager", href: "/admin/content", icon: FileText },
      { name: "Settings", href: "/admin/settings", icon: Settings },
    ]
  },
];

export function AdminNavigation() {
  const [location] = useLocation();
  const [expandedItems, setExpandedItems] = useState<string[]>([]);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const toggleExpanded = (itemName: string) => {
    setExpandedItems(prev => 
      prev.includes(itemName) 
        ? prev.filter(name => name !== itemName)
        : [...prev, itemName]
    );
  };

  const isActive = (href: string) => location === href;
  const isParentActive = (item: NavItem) => {
    if (isActive(item.href)) return true;
    return item.children?.some(child => isActive(child.href)) || false;
  };

  const NavItemComponent = ({ item, isChild = false }: { item: NavItem; isChild?: boolean }) => {
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expandedItems.includes(item.name);
    const active = isActive(item.href);
    const parentActive = isParentActive(item);

    return (
      <div className={cn("space-y-1", isChild && "ml-4")}>
        {hasChildren ? (
          <Button
            variant="ghost"
            onClick={() => toggleExpanded(item.name)}
            className={cn(
              "w-full justify-between px-3 py-2 text-left font-normal",
              parentActive 
                ? "bg-teal-600/20 text-teal-300 hover:bg-teal-600/30" 
                : "text-gray-300 hover:bg-slate-700 hover:text-white"
            )}
            data-testid={`nav-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
          >
            <div className="flex items-center gap-3">
              <item.icon className="h-4 w-4" />
              <span>{item.name}</span>
              {item.badge && (
                <Badge variant="secondary" className="ml-auto bg-teal-600 text-white text-xs">
                  {item.badge}
                </Badge>
              )}
            </div>
            <ChevronDown 
              className={cn("h-4 w-4 transition-transform", isExpanded && "rotate-180")} 
            />
          </Button>
        ) : (
          <Link href={item.href}>
            <Button
              variant="ghost"
              className={cn(
                "w-full justify-start px-3 py-2 font-normal",
                active 
                  ? "bg-teal-600 text-white hover:bg-teal-700" 
                  : "text-gray-300 hover:bg-slate-700 hover:text-white"
              )}
              data-testid={`nav-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <item.icon className="mr-3 h-4 w-4" />
              {item.name}
              {item.badge && (
                <Badge variant="secondary" className="ml-auto bg-teal-600 text-white text-xs">
                  {item.badge}
                </Badge>
              )}
            </Button>
          </Link>
        )}
        
        {hasChildren && isExpanded && (
          <div className="space-y-1 ml-4">
            {item.children!.map((child) => (
              <NavItemComponent key={child.name} item={child} isChild />
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <Button
        variant="ghost"
        size="sm"
        className="fixed top-4 left-4 z-50 md:hidden bg-slate-800 text-white"
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        data-testid="mobile-menu-toggle"
      >
        {isMobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
      </Button>

      {/* Sidebar */}
      <div className={cn(
        "fixed inset-y-0 left-0 z-40 w-64 bg-slate-900/95 backdrop-blur-sm border-r border-slate-700 transition-transform duration-300",
        isMobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
      )}>
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex h-16 items-center px-4 border-b border-slate-700">
            <Link href="/">
              <div className="flex items-center gap-2" data-testid="logo">
                <Building2 className="h-8 w-8 text-teal-400" />
                <div>
                  <h1 className="text-lg font-bold text-white">LaundryGuys</h1>
                  <p className="text-xs text-gray-400">Network</p>
                </div>
              </div>
            </Link>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-2 p-4 overflow-y-auto">
            {navigation.map((item) => (
              <NavItemComponent key={item.name} item={item} />
            ))}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-slate-700">
            <div className="text-xs text-gray-400 text-center">
              <p>LaundryGuys Network</p>
              <p>Commercial Laundry Platform</p>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 z-30 bg-black/50 md:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}
    </>
  );
}