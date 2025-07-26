import { ReactNode } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useTokenAccess } from "@/hooks/useTokenAccess";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Lock, Eye, Plus, Edit, Key } from "lucide-react";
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
  const { hasToken, canBrowse, canCreate } = useTokenAccess();

  // Allow viewing with token access, but require auth for modifications
  const needsAuth = requiresAuth || ['create', 'edit', 'delete'].includes(action);
  const hasAccess = action === 'view' ? canBrowse : (isAuthenticated && canCreate);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin w-6 h-6 border-2 border-teal-600 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  if (needsAuth && !hasAccess) {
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
          <div className="flex justify-center mb-4">
            <ActionIcon className="w-12 h-12 text-orange-500" />
          </div>
          
          {hasToken && (
            <Badge className="mb-3 bg-green-100 text-green-800">
              <Key className="w-3 h-3 mr-1" />
              Browse Token Active
            </Badge>
          )}
          
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Authentication Required for {action === 'create' ? 'Creating' : 'Editing'}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            {fallbackMessage || `To ${action} ${resource}, please sign in to your account. Your browse token allows viewing all content.`}
          </p>
          <div className="flex justify-center space-x-3">
            <Button asChild>
              <Link href="/">
                Sign In to Create
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/tools-marketplace">
                Continue Browsing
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