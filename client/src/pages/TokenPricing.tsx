import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Coins, TrendingUp, Zap, Star, Rocket, Crown, Calculator } from 'lucide-react';
import { useTokenAccess } from '@/hooks/useTokenAccess';
import { useAuth } from '@/hooks/useAuth';
import { Link } from 'wouter';
import { TOKEN_PACKAGES, getEffectiveTokenPrice, calculateSavings } from '@shared/tokenPricing';

// Dynamic token pricing structure based on listing value
const TOKEN_PRICING = [
  {
    action: 'equipment_listing',
    cost: '15-100',
    title: 'Equipment Listing',
    description: 'Dynamic pricing: 15-100 tokens based on equipment value ($1K-$100K+)',
    details: 'Under $5K: 15 tokens | $5K-$15K: 25 tokens | $15K-$50K: 50 tokens | $50K-$100K: 75 tokens | Over $100K: 100 tokens',
    icon: '🏭',
    category: 'Marketplace'
  },
  {
    action: 'real_estate_listing',
    cost: '25-150',
    title: 'Real Estate Listing',
    description: 'Dynamic pricing: 25-150 tokens based on property value ($100K-$1M+)',
    details: 'Under $100K: 25 tokens | $100K-$300K: 50 tokens | $300K-$500K: 75 tokens | $500K-$1M: 100 tokens | Over $1M: 150 tokens',
    icon: '🏢',
    category: 'Real Estate'
  },
  {
    action: 'parts_listing',
    cost: 10,
    title: 'Parts Listing',
    description: 'List individual parts or supplies (flat rate)',
    details: 'All parts and supplies: 10 tokens',
    icon: '🔧',
    category: 'Marketplace'
  },
  {
    action: 'featured_listing',
    cost: '+50%',
    title: 'Featured Listing Upgrade',
    description: 'Promote any listing to top of search results (+50% of base cost)',
    details: 'Adds 50% to your listing cost for premium placement',
    icon: '⭐',
    category: 'Marketplace'
  },
  {
    action: 'location_analysis',
    cost: 75,
    title: 'AI Location Analysis',
    description: 'Comprehensive demographic and market analysis for a location',
    details: 'Fixed rate for professional market analysis',
    icon: '📊',
    category: 'Analytics'
  },
  {
    action: 'business_consultation',
    cost: 100,
    title: 'Expert Consultation Hour',
    description: '1-hour consultation with Nicholas Kremers',
    details: 'Fixed rate for expert business consultation',
    icon: '👨‍💼',
    category: 'Consulting'
  },
  {
    action: 'document_template',
    cost: 15,
    title: 'Business Template',
    description: 'Access to premium business plan and operational templates',
    details: 'Per template download',
    icon: '📄',
    category: 'Resources'
  },
  {
    action: 'vendor_storefront',
    cost: 0,
    title: 'Vendor Storefront',
    description: 'Create your professional vendor storefront (FREE)',
    details: 'Always free to encourage platform participation',
    icon: '🏪',
    category: 'Marketplace'
  }
];

// Token package icons
const PACKAGE_ICONS = [Zap, TrendingUp, Star, Rocket, Crown];

export default function TokenPricing() {
  const { balance, addTokens, isLoading } = useTokenAccess();
  const { isAuthenticated } = useAuth();

  const categories = [...new Set(TOKEN_PRICING.map(item => item.category))];

  const handlePurchaseTokens = async (amount: number) => {
    if (!isAuthenticated) {
      alert('Please sign in to purchase tokens');
      return;
    }
    
    try {
      await addTokens(amount);
      alert(`Successfully added ${amount} tokens to your account!`);
    } catch (error) {
      console.error('Failed to purchase tokens:', error);
      alert('Failed to purchase tokens. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Coins className="w-12 h-12 text-teal-600 mr-3" />
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
              Token Pricing
            </h1>
          </div>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Spend tokens to access premium features and services across the Laundry Guys platform
          </p>
          
          {isAuthenticated && (
            <div className="mt-6">
              <Badge className="text-lg px-6 py-2 bg-green-100 text-green-800">
                <Coins className="w-4 h-4 mr-2" />
                Current Balance: {balance} tokens
              </Badge>
            </div>
          )}
        </div>

        {/* Token Packages */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-8">
            Purchase Token Packages
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {TOKEN_PACKAGES.map((pkg, index) => {
              const Icon = PACKAGE_ICONS[index];
              const totalTokens = pkg.tokens + pkg.bonus;
              const effectivePrice = getEffectiveTokenPrice(index);
              const savings = calculateSavings(index);
              return (
                <Card key={index} className={`relative ${pkg.popular ? 'ring-2 ring-teal-500 scale-105' : ''}`}>
                  {pkg.popular && (
                    <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-teal-600 text-white">
                      Most Popular
                    </Badge>
                  )}
                  {pkg.bonus > 0 && (
                    <Badge className="absolute -top-3 -right-3 bg-green-600 text-white">
                      {pkg.savings} BONUS
                    </Badge>
                  )}
                  <CardHeader className="text-center">
                    <Icon className="w-12 h-12 text-teal-600 mx-auto mb-2" />
                    <CardTitle className="text-xl">{pkg.title}</CardTitle>
                    <p className="text-sm text-gray-600">{pkg.description}</p>
                  </CardHeader>
                  <CardContent className="text-center">
                    <div className="mb-4">
                      <div className="text-3xl font-bold text-teal-600">${pkg.price}</div>
                      <div className="text-lg font-semibold">{pkg.tokens} tokens</div>
                      {pkg.bonus > 0 && (
                        <div className="text-sm text-green-600 font-semibold">+ {pkg.bonus} bonus tokens!</div>
                      )}
                      <div className="text-xs text-gray-500 mt-1">
                        Total: {totalTokens} tokens
                      </div>
                      {savings > 0 && (
                        <div className="text-xs text-green-600 font-medium mt-1">
                          Save {savings.toFixed(0)}% vs individual purchase
                        </div>
                      )}
                      <div className="text-xs text-gray-400 mt-1">
                        ${effectivePrice.toFixed(3)} per token
                      </div>
                    </div>
                    <Button 
                      className="w-full"
                      onClick={() => handlePurchaseTokens(totalTokens)}
                      disabled={isLoading}
                    >
                      Purchase Now
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Pricing by Category */}
        {categories.map(category => (
          <div key={category} className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              {category}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {TOKEN_PRICING.filter(item => item.category === category).map((item, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="text-2xl">{item.icon}</div>
                      <Badge variant={item.cost === 0 ? "secondary" : "default"}>
                        {item.cost === 0 ? 'FREE' : 
                         typeof item.cost === 'string' && item.cost.includes('-') ? `${item.cost} tokens` :
                         typeof item.cost === 'string' && item.cost.includes('%') ? item.cost :
                         `${item.cost} tokens`}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 dark:text-gray-300 text-sm mb-3">
                      {item.description}
                    </p>
                    {item.details && (
                      <p className="text-xs text-gray-500 dark:text-gray-400 border-t pt-2">
                        {item.details}
                      </p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        ))}

        {/* Dynamic Pricing Explanation */}
        <div className="mt-16">
          <Card className="max-w-6xl mx-auto">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">Smart Dynamic Pricing</CardTitle>
              <p className="text-gray-600">Fair pricing that scales with your listing value</p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-semibold mb-3 text-lg">Equipment Pricing Tiers</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Under $5,000</span>
                      <Badge variant="outline">15 tokens ($1.50)</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>$5,000 - $15,000</span>
                      <Badge variant="outline">25 tokens ($2.50)</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>$15,000 - $50,000</span>
                      <Badge variant="outline">50 tokens ($5.00)</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>$50,000 - $100,000</span>
                      <Badge variant="outline">75 tokens ($7.50)</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Over $100,000</span>
                      <Badge variant="outline">100 tokens ($10.00)</Badge>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold mb-3 text-lg">Real Estate Pricing Tiers</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Under $100,000</span>
                      <Badge variant="outline">25 tokens ($2.50)</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>$100,000 - $300,000</span>
                      <Badge variant="outline">50 tokens ($5.00)</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>$300,000 - $500,000</span>
                      <Badge variant="outline">75 tokens ($7.50)</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>$500,000 - $1,000,000</span>
                      <Badge variant="outline">100 tokens ($10.00)</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Over $1,000,000</span>
                      <Badge variant="outline">150 tokens ($15.00)</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Bulk Purchase Benefits */}
        <div className="mt-16">
          <Card className="max-w-4xl mx-auto bg-gradient-to-r from-green-600 to-teal-600 text-white">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">🎉 Bulk Purchase Incentives</h3>
              <p className="text-lg mb-6">The more tokens you buy, the more bonus tokens you get!</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="text-2xl font-bold">10%</div>
                  <div className="text-sm">Business Pack Bonus</div>
                </div>
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="text-2xl font-bold">15%</div>
                  <div className="text-sm">Professional Pack Bonus</div>
                </div>
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="text-2xl font-bold">20%</div>
                  <div className="text-sm">Enterprise Pack Bonus</div>
                </div>
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="text-2xl font-bold">25%</div>
                  <div className="text-sm">Industry Leader Bonus</div>
                </div>
              </div>
              <p className="text-sm mt-4 opacity-90">
                Example: Buy the Industry Leader pack and get 3,125 tokens for $125 instead of $312.50!
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Value Proposition */}
        <div className="mt-16 text-center">
          <Card className="max-w-4xl mx-auto bg-gradient-to-r from-teal-600 to-blue-600 text-white">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4">Why Our Token System?</h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div>
                  <Calculator className="w-8 h-8 mx-auto mb-2" />
                  <h4 className="font-semibold mb-2">Smart Pricing</h4>
                  <p className="text-sm">Dynamic pricing based on listing value - fair for everyone</p>
                </div>
                <div>
                  <TrendingUp className="w-8 h-8 mx-auto mb-2" />
                  <h4 className="font-semibold mb-2">Bulk Bonuses</h4>
                  <p className="text-sm">Up to 25% bonus tokens on large purchases</p>
                </div>
                <div>
                  <Star className="w-8 h-8 mx-auto mb-2" />
                  <h4 className="font-semibold mb-2">Premium Quality</h4>
                  <p className="text-sm">Token requirements ensure serious sellers</p>
                </div>
                <div>
                  <Coins className="w-8 h-8 mx-auto mb-2" />
                  <h4 className="font-semibold mb-2">Pay As You Go</h4>
                  <p className="text-sm">No subscriptions, use tokens when needed</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* CTA */}
        {!isAuthenticated && (
          <div className="text-center mt-12">
            <Button size="lg" asChild>
              <Link href="/">
                Sign In to Start Using Tokens
              </Link>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}