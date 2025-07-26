import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Coins, TrendingUp, Zap, Star, Rocket, Crown } from 'lucide-react';
import { useTokenAccess } from '@/hooks/useTokenAccess';
import { useAuth } from '@/hooks/useAuth';
import { Link } from 'wouter';

// Recommended token pricing structure
const TOKEN_PRICING = [
  {
    action: 'equipment_listing',
    cost: 25,
    title: 'Equipment Listing',
    description: 'List equipment for sale in the marketplace',
    icon: '🏭',
    category: 'Marketplace'
  },
  {
    action: 'featured_listing',
    cost: 50,
    title: 'Featured Listing',
    description: 'Promote your listing to the top of search results',
    icon: '⭐',
    category: 'Marketplace'
  },
  {
    action: 'location_analysis',
    cost: 75,
    title: 'AI Location Analysis',
    description: 'Comprehensive demographic and market analysis for a location',
    icon: '📊',
    category: 'Analytics'
  },
  {
    action: 'business_consultation',
    cost: 100,
    title: 'Expert Consultation Hour',
    description: '1-hour consultation with Nicholas Kremers',
    icon: '👨‍💼',
    category: 'Consulting'
  },
  {
    action: 'document_template',
    cost: 15,
    title: 'Business Template',
    description: 'Access to premium business plan and operational templates',
    icon: '📄',
    category: 'Resources'
  },
  {
    action: 'vendor_storefront',
    cost: 0,
    title: 'Vendor Storefront',
    description: 'Create your professional vendor storefront (FREE)',
    icon: '🏪',
    category: 'Marketplace'
  },
  {
    action: 'parts_listing',
    cost: 10,
    title: 'Parts Listing',
    description: 'List individual parts or supplies',
    icon: '🔧',
    category: 'Marketplace'
  },
  {
    action: 'real_estate_listing',
    cost: 40,
    title: 'Real Estate Listing',
    description: 'List commercial laundromat properties',
    icon: '🏢',
    category: 'Real Estate'
  }
];

// Token packages with bonus incentives
const TOKEN_PACKAGES = [
  {
    tokens: 100,
    price: 10,
    bonus: 0,
    title: 'Starter Pack',
    description: 'Perfect for getting started',
    icon: Zap,
    popular: false
  },
  {
    tokens: 250,
    price: 20,
    bonus: 25,
    title: 'Business Pack',
    description: 'Great for active users',
    icon: TrendingUp,
    popular: true
  },
  {
    tokens: 500,
    price: 35,
    bonus: 75,
    title: 'Professional Pack',
    description: 'For serious professionals',
    icon: Star,
    popular: false
  },
  {
    tokens: 1000,
    price: 60,
    bonus: 200,
    title: 'Enterprise Pack',
    description: 'Maximum value for businesses',
    icon: Rocket,
    popular: false
  },
  {
    tokens: 2500,
    price: 125,
    bonus: 625,
    title: 'Industry Leader',
    description: 'For market dominators',
    icon: Crown,
    popular: false
  }
];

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
              const Icon = pkg.icon;
              const totalTokens = pkg.tokens + pkg.bonus;
              return (
                <Card key={index} className={`relative ${pkg.popular ? 'ring-2 ring-teal-500 scale-105' : ''}`}>
                  {pkg.popular && (
                    <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-teal-600 text-white">
                      Most Popular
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
                        <div className="text-sm text-green-600">+ {pkg.bonus} bonus tokens</div>
                      )}
                      <div className="text-xs text-gray-500 mt-1">
                        Total: {totalTokens} tokens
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
                        {item.cost === 0 ? 'FREE' : `${item.cost} tokens`}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        ))}

        {/* Value Proposition */}
        <div className="mt-16 text-center">
          <Card className="max-w-4xl mx-auto bg-gradient-to-r from-teal-600 to-blue-600 text-white">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4">Why Use Tokens?</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <Zap className="w-8 h-8 mx-auto mb-2" />
                  <h4 className="font-semibold mb-2">Instant Access</h4>
                  <p className="text-sm">Pay only for what you use, when you need it</p>
                </div>
                <div>
                  <TrendingUp className="w-8 h-8 mx-auto mb-2" />
                  <h4 className="font-semibold mb-2">Better Value</h4>
                  <p className="text-sm">Bulk token packages include bonus tokens</p>
                </div>
                <div>
                  <Star className="w-8 h-8 mx-auto mb-2" />
                  <h4 className="font-semibold mb-2">Premium Quality</h4>
                  <p className="text-sm">Access to expert-level services and analysis</p>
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