import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Share2, Facebook, Twitter, Linkedin, Instagram, Copy, ExternalLink } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface SocialMediaIntegrationProps {
  title: string;
  description: string;
  url: string;
  imageUrl?: string;
  price?: number;
  category?: string;
}

export function SocialMediaIntegration({
  title,
  description,
  url,
  imageUrl,
  price,
  category
}: SocialMediaIntegrationProps) {
  const { toast } = useToast();
  const [customMessage, setCustomMessage] = useState('');

  const shareUrl = encodeURIComponent(url);
  const shareTitle = encodeURIComponent(title);
  const shareDescription = encodeURIComponent(description.slice(0, 200));

  const socialLinks = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}&quote=${shareTitle}`,
    twitter: `https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}&hashtags=LaundryBusiness,Equipment,LaundryGuys`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}&title=${shareTitle}&summary=${shareDescription}`,
    pinterest: `https://pinterest.com/pin/create/button/?url=${shareUrl}&media=${encodeURIComponent(imageUrl || '')}&description=${shareTitle}`,
    reddit: `https://reddit.com/submit?url=${shareUrl}&title=${shareTitle}`,
    email: `mailto:?subject=${shareTitle}&body=Check out this ${category || 'listing'} on Laundry Guys: ${url}`
  };

  const handleShare = async (platform: keyof typeof socialLinks | 'copy') => {
    if (platform === 'copy') {
      try {
        await navigator.clipboard.writeText(url);
        toast({
          title: "Link copied!",
          description: "Share link has been copied to clipboard"
        });
      } catch (err) {
        toast({
          title: "Copy failed",
          description: "Please copy the link manually",
          variant: "destructive"
        });
      }
      return;
    }

    if (platform !== 'copy') {
      window.open(socialLinks[platform], '_blank', 'width=600,height=400');
    }
    
    toast({
      title: "Sharing on " + platform.charAt(0).toUpperCase() + platform.slice(1),
      description: "Share window opened"
    });
  };

  const generateHashtags = () => {
    const hashtags = ['#LaundryBusiness', '#CommercialLaundry', '#LaundryGuys'];
    if (category) hashtags.push(`#${category.replace(/\s+/g, '')}`);
    if (price && price > 50000) hashtags.push('#PremiumEquipment');
    return hashtags.join(' ');
  };

  const generateSocialPost = (platform: 'facebook' | 'twitter' | 'linkedin') => {
    const hashtags = generateHashtags();
    const priceText = price ? ` - $${price.toLocaleString()}` : '';
    
    switch (platform) {
      case 'twitter':
        return `🚀 ${title}${priceText}\n\n${description.slice(0, 100)}...\n\nFREE listings on @LaundryGuys marketplace\n\n${hashtags}\n\n${url}`;
      case 'facebook':
        return `${title}${priceText}\n\n${description}\n\nDiscover premium laundromat equipment with FREE listings and expert support on Laundry Guys marketplace.\n\n${url}`;
      case 'linkedin':
        return `${title}${priceText}\n\n${description}\n\nExpanding your commercial laundry business? Explore our comprehensive marketplace with FREE listings and industry expertise.\n\n${hashtags}\n\n${url}`;
      default:
        return '';
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Share2 className="h-5 w-5" />
          Social Media Sharing
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="quick" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="quick">Quick Share</TabsTrigger>
            <TabsTrigger value="custom">Custom Posts</TabsTrigger>
            <TabsTrigger value="analytics">Share Analytics</TabsTrigger>
          </TabsList>
          
          <TabsContent value="quick" className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleShare('facebook')}
                className="flex items-center gap-2"
              >
                <Facebook className="h-4 w-4 text-blue-600" />
                Facebook
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleShare('twitter')}
                className="flex items-center gap-2"
              >
                <Twitter className="h-4 w-4 text-blue-400" />
                Twitter
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleShare('linkedin')}
                className="flex items-center gap-2"
              >
                <Linkedin className="h-4 w-4 text-blue-700" />
                LinkedIn
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleShare('copy')}
                className="flex items-center gap-2"
              >
                <Copy className="h-4 w-4" />
                Copy Link
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleShare('email')}
                className="flex items-center gap-2"
              >
                <ExternalLink className="h-4 w-4" />
                Email
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleShare('reddit')}
                className="flex items-center gap-2"
              >
                <span className="text-orange-600 font-bold">R</span>
                Reddit
              </Button>
            </div>
            
            <div className="p-3 bg-gray-50 rounded-lg text-sm">
              <p className="font-medium mb-1">Share URL:</p>
              <p className="text-gray-600 break-all">{url}</p>
            </div>
          </TabsContent>
          
          <TabsContent value="custom" className="space-y-4">
            <div className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">Facebook Post</h4>
                <Textarea
                  value={generateSocialPost('facebook')}
                  readOnly
                  rows={4}
                  className="text-sm"
                />
                <Button 
                  size="sm" 
                  className="mt-2"
                  onClick={() => handleShare('facebook')}
                >
                  Share on Facebook
                </Button>
              </div>
              
              <div>
                <h4 className="font-medium mb-2">Twitter/X Post</h4>
                <Textarea
                  value={generateSocialPost('twitter')}
                  readOnly
                  rows={4}
                  className="text-sm"
                />
                <div className="flex justify-between items-center mt-2">
                  <Badge variant={generateSocialPost('twitter').length <= 280 ? 'default' : 'destructive'}>
                    {generateSocialPost('twitter').length}/280 characters
                  </Badge>
                  <Button 
                    size="sm"
                    onClick={() => handleShare('twitter')}
                  >
                    Share on X
                  </Button>
                </div>
              </div>
              
              <div>
                <h4 className="font-medium mb-2">LinkedIn Post</h4>
                <Textarea
                  value={generateSocialPost('linkedin')}
                  readOnly
                  rows={4}
                  className="text-sm"
                />
                <Button 
                  size="sm" 
                  className="mt-2"
                  onClick={() => handleShare('linkedin')}
                >
                  Share on LinkedIn
                </Button>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="analytics" className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="p-3 bg-blue-50 rounded-lg">
                <div className="font-medium text-blue-900">Facebook Group Reach</div>
                <div className="text-2xl font-bold text-blue-700">65.1K</div>
                <div className="text-blue-600">Laundry Guys Community</div>
              </div>
              
              <div className="p-3 bg-green-50 rounded-lg">
                <div className="font-medium text-green-900">Estimated Views</div>
                <div className="text-2xl font-bold text-green-700">2.5K-8K</div>
                <div className="text-green-600">Per social share</div>
              </div>
              
              <div className="p-3 bg-purple-50 rounded-lg">
                <div className="font-medium text-purple-900">SEO Boost</div>
                <div className="text-2xl font-bold text-purple-700">+15%</div>
                <div className="text-purple-600">Social signals</div>
              </div>
              
              <div className="p-3 bg-orange-50 rounded-lg">
                <div className="font-medium text-orange-900">Lead Quality</div>
                <div className="text-2xl font-bold text-orange-700">High</div>
                <div className="text-orange-600">Industry-targeted</div>
              </div>
            </div>
            
            <div className="p-4 bg-gradient-to-r from-teal-50 to-blue-50 rounded-lg">
              <h4 className="font-medium text-gray-900 mb-2">Social Media Strategy</h4>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Post during peak hours: 9-11 AM, 1-3 PM EST</li>
                <li>• Use industry hashtags for maximum reach</li>
                <li>• Engage with Laundry Guys Facebook group (65.1K members)</li>
                <li>• Cross-post to LinkedIn for B2B networking</li>
                <li>• Include price and location for equipment listings</li>
              </ul>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}