import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { SEOMetadata, optimizeWithFocusKeyword, industrySEOTemplates } from '@shared/seoSchema';

interface SEOEditorProps {
  seoData: Partial<SEOMetadata>;
  onSEOChange: (seo: Partial<SEOMetadata>) => void;
  contentTitle?: string;
  contentDescription?: string;
  category?: string;
  price?: number;
  location?: string;
  industry?: keyof typeof industrySEOTemplates;
}

export function SEOEditor({ 
  seoData, 
  onSEOChange, 
  contentTitle = '',
  contentDescription = '',
  category,
  price,
  location,
  industry = 'laundromat'
}: SEOEditorProps) {
  const [focusKeyword, setFocusKeyword] = useState('');
  const [autoOptimize, setAutoOptimize] = useState(true);

  const handleFieldChange = (field: keyof SEOMetadata, value: any) => {
    const updated = { ...seoData, [field]: value };
    
    // Auto-optimize related fields if enabled
    if (autoOptimize) {
      if (field === 'title') {
        updated.ogTitle = updated.ogTitle || value;
        const optimized = optimizeWithFocusKeyword(
          { title: value, description: contentDescription },
          category || 'business opportunity'
        );
        updated.keywords = optimized.keywords;
      }
      if (field === 'description') {
        updated.ogDescription = updated.ogDescription || value;
      }
    }
    
    onSEOChange(updated);
  };

  const autoGenerateSEO = () => {
    const keyword = focusKeyword || category || industrySEOTemplates[industry].focusKeywords[0];
    
    const optimized = optimizeWithFocusKeyword(
      { title: contentTitle, description: contentDescription },
      keyword,
      { location, price, category }
    );
    
    onSEOChange({
      ...seoData,
      ...optimized
    });
  };

  const titleLength = seoData.title?.length || 0;
  const descriptionLength = seoData.description?.length || 0;

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>SEO & Social Media Settings</CardTitle>
          <div className="flex gap-2">
            <Button onClick={autoGenerateSEO} variant="outline" size="sm">
              🚀 Auto-Optimize SEO
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="basic" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="basic">Basic SEO</TabsTrigger>
            <TabsTrigger value="social">Social Media</TabsTrigger>
            <TabsTrigger value="advanced">Advanced</TabsTrigger>
            <TabsTrigger value="preview">Preview</TabsTrigger>
          </TabsList>
          
          <TabsContent value="basic" className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="focus-keyword">Focus Keyword</Label>
              <Input
                id="focus-keyword"
                value={focusKeyword}
                onChange={(e) => setFocusKeyword(e.target.value)}
                placeholder={`e.g. "${industrySEOTemplates[industry].focusKeywords[0]}"`}
              />
              <p className="text-sm text-gray-500">
                Enter your target keyword phrase. All SEO elements will optimize around this.
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="seo-title">Page Title</Label>
              <Input
                id="seo-title"
                value={seoData.title || ''}
                onChange={(e) => handleFieldChange('title', e.target.value)}
                placeholder="Enter page title (10-60 characters)"
                maxLength={60}
              />
              <div className="flex justify-between text-sm">
                <span className={titleLength < 10 ? 'text-red-500' : titleLength > 60 ? 'text-orange-500' : 'text-green-500'}>
                  {titleLength}/60 characters
                </span>
                <Badge variant={titleLength >= 10 && titleLength <= 60 ? 'default' : 'destructive'}>
                  {titleLength >= 10 && titleLength <= 60 ? 'Optimal' : 'Needs adjustment'}
                </Badge>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="seo-description">Meta Description</Label>
              <Textarea
                id="seo-description"
                value={seoData.description || ''}
                onChange={(e) => handleFieldChange('description', e.target.value)}
                placeholder="Enter meta description (50-160 characters)"
                maxLength={160}
                rows={3}
              />
              <div className="flex justify-between text-sm">
                <span className={descriptionLength < 50 ? 'text-red-500' : descriptionLength > 160 ? 'text-orange-500' : 'text-green-500'}>
                  {descriptionLength}/160 characters
                </span>
                <Badge variant={descriptionLength >= 50 && descriptionLength <= 160 ? 'default' : 'destructive'}>
                  {descriptionLength >= 50 && descriptionLength <= 160 ? 'Optimal' : 'Needs adjustment'}
                </Badge>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="seo-keywords">Keywords</Label>
              <Input
                id="seo-keywords"
                value={seoData.keywords || ''}
                onChange={(e) => handleFieldChange('keywords', e.target.value)}
                placeholder="Comma-separated keywords"
                maxLength={200}
              />
              <p className="text-sm text-gray-500">
                Separate keywords with commas. Focus on relevant terms your audience searches for.
              </p>
            </div>
          </TabsContent>

          <TabsContent value="social" className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="og-title">Open Graph Title</Label>
              <Input
                id="og-title"
                value={seoData.ogTitle || ''}
                onChange={(e) => handleFieldChange('ogTitle', e.target.value)}
                placeholder="Title for social media sharing"
                maxLength={60}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="og-description">Open Graph Description</Label>
              <Textarea
                id="og-description"
                value={seoData.ogDescription || ''}
                onChange={(e) => handleFieldChange('ogDescription', e.target.value)}
                placeholder="Description for social media sharing"
                maxLength={160}
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="og-image">Open Graph Image URL</Label>
              <Input
                id="og-image"
                value={seoData.ogImage || ''}
                onChange={(e) => handleFieldChange('ogImage', e.target.value)}
                placeholder="https://example.com/image.jpg"
                type="url"
              />
              <p className="text-sm text-gray-500">
                Recommended size: 1200x630 pixels. Shows when shared on social media.
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="twitter-card">Twitter Card Type</Label>
              <Select
                value={seoData.twitterCard || 'summary_large_image'}
                onValueChange={(value) => handleFieldChange('twitterCard', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="summary">Summary</SelectItem>
                  <SelectItem value="summary_large_image">Summary Large Image</SelectItem>
                  <SelectItem value="app">App</SelectItem>
                  <SelectItem value="player">Player</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </TabsContent>

          <TabsContent value="advanced" className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="canonical-url">Canonical URL</Label>
              <Input
                id="canonical-url"
                value={seoData.canonicalUrl || ''}
                onChange={(e) => handleFieldChange('canonicalUrl', e.target.value)}
                placeholder="https://laundryguys.net/listing/123"
                type="url"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="robots">Robots Directive</Label>
              <Select
                value={seoData.robotsDirective || 'index,follow'}
                onValueChange={(value) => handleFieldChange('robotsDirective', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="index,follow">Index, Follow</SelectItem>
                  <SelectItem value="noindex,follow">No Index, Follow</SelectItem>
                  <SelectItem value="index,nofollow">Index, No Follow</SelectItem>
                  <SelectItem value="noindex,nofollow">No Index, No Follow</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="priority">Sitemap Priority</Label>
                <Select
                  value={seoData.priority?.toString() || '0.5'}
                  onValueChange={(value) => handleFieldChange('priority', parseFloat(value))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1.0">1.0 (Highest)</SelectItem>
                    <SelectItem value="0.8">0.8 (High)</SelectItem>
                    <SelectItem value="0.5">0.5 (Normal)</SelectItem>
                    <SelectItem value="0.3">0.3 (Low)</SelectItem>
                    <SelectItem value="0.1">0.1 (Lowest)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="change-freq">Change Frequency</Label>
                <Select
                  value={seoData.changeFreq || 'weekly'}
                  onValueChange={(value) => handleFieldChange('changeFreq', value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="always">Always</SelectItem>
                    <SelectItem value="hourly">Hourly</SelectItem>
                    <SelectItem value="daily">Daily</SelectItem>
                    <SelectItem value="weekly">Weekly</SelectItem>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="yearly">Yearly</SelectItem>
                    <SelectItem value="never">Never</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="preview" className="space-y-4">
            <div className="space-y-4">
              <div className="border rounded-lg p-4">
                <h3 className="font-semibold mb-2">Google Search Preview</h3>
                <div className="space-y-1">
                  <div className="text-blue-600 text-lg hover:underline cursor-pointer">
                    {seoData.title || 'Page Title'}
                  </div>
                  <div className="text-green-700 text-sm">
                    https://laundryguys.net/listing/example
                  </div>
                  <div className="text-gray-600 text-sm">
                    {seoData.description || 'Meta description will appear here...'}
                  </div>
                </div>
              </div>

              <div className="border rounded-lg p-4">
                <h3 className="font-semibold mb-2">Social Media Preview</h3>
                <div className="border rounded-lg overflow-hidden max-w-md">
                  {seoData.ogImage && (
                    <div className="h-40 bg-gray-200 flex items-center justify-center">
                      <img 
                        src={seoData.ogImage} 
                        alt="Preview" 
                        className="max-h-full max-w-full object-cover"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                          e.currentTarget.parentElement!.innerHTML = '<div class="text-gray-400">Image preview unavailable</div>';
                        }}
                      />
                    </div>
                  )}
                  <div className="p-3">
                    <div className="font-semibold text-sm">
                      {seoData.ogTitle || seoData.title || 'Open Graph Title'}
                    </div>
                    <div className="text-gray-600 text-xs mt-1">
                      {seoData.ogDescription || seoData.description || 'Open Graph description...'}
                    </div>
                    <div className="text-gray-500 text-xs mt-2">
                      laundryguys.net
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}