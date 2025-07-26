import { ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Store, ArrowRight } from "lucide-react";
import { Link } from "wouter";

interface StorefrontAccessControlProps {
  children: ReactNode;
  allowStorefrontCreation?: boolean;
}

export function StorefrontAccessControl({ 
  children, 
  allowStorefrontCreation = true 
}: StorefrontAccessControlProps) {
  // Storefronts can be created without authentication
  // Only equipment listings require authentication
  
  if (allowStorefrontCreation) {
    return <>{children}</>;
  }

  return (
    <Card className="border-2 border-blue-200 dark:border-blue-800">
      <CardContent className="p-6 text-center">
        <Store className="w-12 h-12 text-blue-500 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          Create Your Storefront
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          Set up your vendor storefront to showcase your equipment and services to potential customers.
        </p>
        <div className="flex justify-center space-x-3">
          <Button>
            Create Storefront
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
          <Button variant="outline" asChild>
            <Link href="/tools-marketplace">
              Browse Tools
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}