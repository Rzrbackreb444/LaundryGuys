import { ReactNode } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Lock, Eye, Plus, Edit } from "lucide-react";
import { Link } from "wouter";

interface AccessControlWrapperProps {
  children: ReactNode;
  requiresAuth?: boolean;
  action?: 'view' | 'create' | 'edit' | 'delete';
  resource?: string;
  fallbackMessage?: string;
}

export function AccessControlWrapper({ 
  children, 
  requiresAuth = false, 
  action = 'view',
  resource = 'this content',
  fallbackMessage 
}: AccessControlWrapperProps) {
  const { isAuthenticated, isLoading } = useAuth();

  // Allow viewing with token access, but require auth for modifications
  const needsAuth = requiresAuth || ['create', 'edit', 'delete'].includes(action);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin w-6 h-6 border-2 border-teal-600 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  if (needsAuth && !isAuthenticated) {
    const actionIcons = {
      view: Eye,
      create: Plus,
      edit: Edit,
      delete: Lock
    };
    
    const ActionIcon = actionIcons[action];
    
    return (
      <Card className="border-2 border-orange-200 dark:border-orange-800">
        <CardContent className="p-6 text-center">
          <ActionIcon className="w-12 h-12 text-orange-500 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Authentication Required
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            {fallbackMessage || `To ${action} ${resource}, please sign in to your account.`}
          </p>
          <div className="flex justify-center space-x-3">
            <Button asChild>
              <Link href="/">
                Sign In
              </Link>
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

  return <>{children}</>;
}

// Specific wrapper for create actions
export function CreateAccessControl({ children, resource = "content" }: { children: ReactNode; resource?: string }) {
  return (
    <AccessControlWrapper 
      action="create" 
      resource={resource}
      fallbackMessage={`Creating ${resource} requires authentication. Sign in to add your listings and manage your storefront.`}
    >
      {children}
    </AccessControlWrapper>
  );
}

// Specific wrapper for edit actions
export function EditAccessControl({ children, resource = "content" }: { children: ReactNode; resource?: string }) {
  return (
    <AccessControlWrapper 
      action="edit" 
      resource={resource}
      fallbackMessage={`Editing ${resource} requires authentication. Sign in to manage your listings.`}
    >
      {children}
    </AccessControlWrapper>
  );
}