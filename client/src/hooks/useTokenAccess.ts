import { useAuth } from './useAuth';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';

interface TokenAccess {
  balance: number;
  hasTokens: boolean;
  canAfford: (cost: number) => boolean;
  spendTokens: (amount: number, source: string, description: string) => Promise<boolean>;
  addTokens: (amount: number) => Promise<void>;
  isLoading: boolean;
}

export function useTokenAccess(): TokenAccess {
  const { isAuthenticated } = useAuth();
  const queryClient = useQueryClient();

  // Fetch token balance
  const { data: tokenData, isLoading } = useQuery({
    queryKey: ['/api/tokens/balance'],
    enabled: isAuthenticated,
    staleTime: 1000 * 60, // 1 minute
  });

  // Spend tokens mutation
  const spendMutation = useMutation({
    mutationFn: async ({ amount, source, description }: { amount: number; source: string; description: string }) => {
      return await apiRequest('/api/tokens/spend', {
        method: 'POST',
        body: JSON.stringify({ amount, source, description }),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/tokens/balance'] });
    },
  });

  // Add tokens mutation
  const addMutation = useMutation({
    mutationFn: async (amount: number) => {
      return await apiRequest('/api/tokens/add', {
        method: 'POST',
        body: JSON.stringify({ amount }),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/tokens/balance'] });
    },
  });

  const balance = tokenData?.balance || 0;
  const hasTokens = balance > 0;

  const canAfford = (cost: number): boolean => {
    return balance >= cost;
  };

  const spendTokens = async (amount: number, source: string, description: string): Promise<boolean> => {
    if (!canAfford(amount)) {
      return false;
    }

    try {
      await spendMutation.mutateAsync({ amount, source, description });
      return true;
    } catch (error) {
      console.error('Failed to spend tokens:', error);
      return false;
    }
  };

  const addTokens = async (amount: number): Promise<void> => {
    await addMutation.mutateAsync(amount);
  };

  return {
    balance,
    hasTokens,
    canAfford,
    spendTokens,
    addTokens,
    isLoading: isLoading || spendMutation.isPending || addMutation.isPending,
  };
}