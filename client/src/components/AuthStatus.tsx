import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { User, LogIn, Shield } from "lucide-react";

interface AuthStatusProps {
  user?: any;
  isLoading: boolean;
  isAuthenticated: boolean;
  showLoginPrompt?: boolean;
}

export default function AuthStatus({ user, isLoading, isAuthenticated, showLoginPrompt }: AuthStatusProps) {
  if (isLoading) {
    return (
      <Card className="w-full max-w-md mx-auto">
        <CardContent className="flex items-center justify-center py-8">
          <div className="animate-spin w-6 h-6 border-2 border-primary border-t-transparent rounded-full" />
          <span className="ml-2">Checking authentication...</span>
        </CardContent>
      </Card>
    );
  }

  if (isAuthenticated && user) {
    return (
      <Card className="w-full max-w-md mx-auto border-green-200 bg-green-50">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center text-green-800">
            <Shield className="mr-2 h-5 w-5" />
            Authenticated User
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex items-center">
              <User className="mr-2 h-4 w-4 text-green-600" />
              <span className="font-medium">{user.firstName} {user.lastName}</span>
            </div>
            <p className="text-sm text-green-600">{user.email}</p>
            <Badge variant="secondary" className="bg-green-100 text-green-800">
              Premium Access
            </Badge>
          </div>
          <div className="mt-4">
            <Button variant="outline" size="sm" onClick={() => window.location.href = '/api/logout'}>
              Sign Out
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (showLoginPrompt) {
    return (
      <Card className="w-full max-w-md mx-auto border-blue-200 bg-blue-50">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center text-blue-800">
            <LogIn className="mr-2 h-5 w-5" />
            Authentication Available
          </CardTitle>
          <CardDescription className="text-blue-600">
            Sign in for personalized experience and saved data
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button 
            className="w-full bg-blue-600 hover:bg-blue-700"
            onClick={() => window.location.href = '/api/login'}
          >
            <LogIn className="mr-2 h-4 w-4" />
            Sign In with Replit
          </Button>
          <p className="text-xs text-blue-500 mt-2 text-center">
            Optional - platform works without authentication
          </p>
        </CardContent>
      </Card>
    );
  }

  // Default state - no authentication required
  return (
    <Card className="w-full max-w-md mx-auto border-gray-200">
      <CardContent className="flex items-center justify-center py-6">
        <div className="text-center space-y-2">
          <Shield className="mx-auto h-8 w-8 text-gray-400" />
          <p className="text-sm text-gray-600">
            Platform ready - authentication optional
          </p>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => window.location.href = '/api/login'}
          >
            Sign In (Optional)
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}