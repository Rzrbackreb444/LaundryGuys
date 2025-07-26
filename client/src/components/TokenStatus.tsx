import { useTokenAccess } from "@/hooks/useTokenAccess";
import { useAuth } from "@/hooks/useAuth";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Coins, User, Eye, Plus } from "lucide-react";
import { Link } from "wouter";

export function TokenStatus() {
  const { balance, hasTokens } = useTokenAccess();
  const { isAuthenticated, user } = useAuth();

  if (isAuthenticated) {
    return (
      <div className="flex items-center space-x-2">
        <Badge className={`${hasTokens ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'} dark:bg-green-900 dark:text-green-200`}>
          <Coins className="w-3 h-3 mr-1" />
          {balance.available} tokens
        </Badge>
        {!hasTokens && (
          <Button size="sm" variant="outline" asChild>
            <Link href="/token-pricing">
              <Plus className="w-3 h-3 mr-1" />
              Buy
            </Link>
          </Button>
        )}
      </div>
    );
  }

  return (
    <Badge variant="outline" className="text-gray-600">
      <Eye className="w-3 h-3 mr-1" />
      Browse Only
    </Badge>
  );
}