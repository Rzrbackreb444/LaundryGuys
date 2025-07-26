import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  MessageSquare, 
  ThumbsUp, 
  Reply, 
  Star, 
  TrendingUp,
  Users,
  Clock,
  Pin,
  Award,
  CheckCircle,
  MessageCircle,
  Eye,
  Send,
  Search,
  Filter,
  Plus,
  BookOpen,
  Lightbulb,
  HelpCircle,
  Zap,
  Target,
  DollarSign
} from "lucide-react";
import { Link } from "wouter";
import SimpleSEOHead from "@/components/SimpleSEOHead";
import { useAuth } from "@/hooks/useAuth";

interface ForumPost {
  id: string;
  title: string;
  content: string;
  author: {
    name: string;
    avatar?: string;
    badge: string;
    experience: string;
  };
  category: string;
  tags: string[];
  likes: number;
  replies: number;
  views: number;
  createdAt: string;
  isPinned?: boolean;
  isSolved?: boolean;
  lastActivity: string;
}

interface Category {
  id: string;
  name: string;
  description: string;
  icon: any;
  color: string;
  postCount: number;
  memberCount: number;
}

const categories: Category[] = [
  {
    id: 'acquisition',
    name: 'Acquisition & Investment',
    description: 'Finding, evaluating, and purchasing laundromats',
    icon: DollarSign,
    color: 'bg-green-100 text-green-800',
    postCount: 1247,
    memberCount: 8920
  },
  {
    id: 'operations',
    name: 'Daily Operations',
    description: 'Equipment, maintenance, and customer service',
    icon: Target,
    color: 'bg-blue-100 text-blue-800',
    postCount: 2156,
    memberCount: 12400
  },
  {
    id: 'troubleshooting',
    name: 'Equipment Troubleshooting',
    description: 'Technical issues and repair solutions',
    icon: Zap,
    color: 'bg-orange-100 text-orange-800',
    postCount: 987,
    memberCount: 5670
  },
  {
    id: 'business-growth',
    name: 'Business Growth',
    description: 'Marketing, expansion, and optimization',
    icon: TrendingUp,
    color: 'bg-purple-100 text-purple-800',
    postCount: 743,
    memberCount: 6830
  },
  {
    id: 'financing',
    name: 'Financing & Loans',
    description: 'SBA loans, equipment financing, and capital',
    icon: BookOpen,
    color: 'bg-teal-100 text-teal-800',
    postCount: 456,
    memberCount: 3920
  },
  {
    id: 'success-stories',
    name: 'Success Stories',
    description: 'Member achievements and case studies',
    icon: Award,
    color: 'bg-yellow-100 text-yellow-800',
    postCount: 234,
    memberCount: 15600
  }
];

const featuredPosts: ForumPost[] = [
  {
    id: '1',
    title: 'Just hit $50K monthly revenue - Here\'s my complete strategy',
    content: 'After 18 months of following the platform guidance, we\'ve achieved consistent $50K/month. Here\'s exactly what worked...',
    author: {
      name: 'Sarah M.',
      avatar: '/api/placeholder/40/40',
      badge: 'Elite Member',
      experience: '3 years'
    },
    category: 'Success Stories',
    tags: ['revenue-growth', 'marketing', 'operations'],
    likes: 247,
    replies: 56,
    views: 3421,
    createdAt: '2 hours ago',
    isPinned: true,
    lastActivity: '12 minutes ago'
  },
  {
    id: '2',
    title: 'Speed Queen vs Huebsch - Real performance comparison after 2 years',
    content: 'I\'ve been running both brands side by side. Here\'s the honest breakdown of maintenance costs, customer satisfaction...',
    author: {
      name: 'Mike Chen',
      avatar: '/api/placeholder/40/40',
      badge: 'Expert',
      experience: '7 years'
    },
    category: 'Equipment',
    tags: ['equipment-comparison', 'maintenance', 'roi'],
    likes: 189,
    replies: 43,
    views: 2876,
    createdAt: '5 hours ago',
    lastActivity: '23 minutes ago'
  },
  {
    id: '3',
    title: 'Digital Service Tech saved me $8,400 this month - Real results',
    content: 'Was skeptical about AI diagnostics, but the numbers don\'t lie. Reduced service calls from 12 to 2 this month...',
    author: {
      name: 'Jennifer L.',
      avatar: '/api/placeholder/40/40',
      badge: 'Pro Member',
      experience: '2 years'
    },
    category: 'Technology',
    tags: ['digital-service-tech', 'cost-savings', 'efficiency'],
    likes: 156,
    replies: 31,
    views: 1987,
    createdAt: '1 day ago',
    isSolved: true,
    lastActivity: '1 hour ago'
  }
];

const trendingTopics = [
  { tag: 'sba-loans', count: 127, trend: '+15%' },
  { tag: 'location-analysis', count: 98, trend: '+23%' },
  { tag: 'equipment-financing', count: 87, trend: '+8%' },
  { tag: 'digital-service-tech', count: 76, trend: '+45%' },
  { tag: 'market-research', count: 65, trend: '+12%' }
];

export default function CommunityForum() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostContent, setNewPostContent] = useState('');
  const { isAuthenticated, user } = useAuth();

  const getFilteredPosts = () => {
    if (activeCategory === 'all') return featuredPosts;
    return featuredPosts.filter(post => 
      post.category.toLowerCase().includes(activeCategory.toLowerCase())
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <SimpleSEOHead 
        title="Community Forum - 65,000+ Laundromat Owners | Laundry Guys"
        description="Join 65,000+ successful laundromat owners sharing strategies, troubleshooting equipment, and building businesses together. Real advice from real operators."
      />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4">
            Community Forum
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto mb-6">
            65,000+ successful laundromat owners sharing real strategies, solving problems together, and building profitable businesses
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <Badge className="bg-green-100 text-green-800">
              <Users className="h-3 w-3 mr-1" />
              65,127 Active Members
            </Badge>
            <Badge className="bg-blue-100 text-blue-800">
              <MessageSquare className="h-3 w-3 mr-1" />
              5,863 Posts This Month
            </Badge>
            <Badge className="bg-purple-100 text-purple-800">
              <CheckCircle className="h-3 w-3 mr-1" />
              94.7% Solution Rate
            </Badge>
          </div>
        </div>

        {/* Quick Stats & Search */}
        <Card className="mb-8 bg-gradient-to-r from-teal-50 to-blue-50 dark:from-slate-800 dark:to-slate-700">
          <CardContent className="p-6">
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-teal-600 dark:text-teal-400">$180M+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Business Value Created</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">2,847</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Problems Solved This Month</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 dark:text-green-400">$12.4M</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Avg Monthly Revenue (Top 10%)</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">4.7 hrs</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Avg Response Time</div>
              </div>
            </div>
            
            <div className="flex gap-3 mt-6">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search discussions, solutions, and strategies..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button className="bg-teal-600 hover:bg-teal-700">
                <Plus className="h-4 w-4 mr-2" />
                New Post
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Category Filters */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Discussion Categories</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-4">
                  {categories.map(category => {
                    const Icon = category.icon;
                    return (
                      <Button
                        key={category.id}
                        onClick={() => setActiveCategory(category.id)}
                        variant="outline"
                        className={`h-auto p-4 flex flex-col items-start gap-2 ${
                          activeCategory === category.id ? 'ring-2 ring-teal-500' : ''
                        }`}
                      >
                        <div className="flex items-center gap-2 w-full">
                          <Icon className="h-5 w-5" />
                          <span className="font-semibold">{category.name}</span>
                        </div>
                        <div className="text-xs text-gray-600 text-left">{category.description}</div>
                        <div className="flex justify-between w-full text-xs">
                          <span>{category.postCount} posts</span>
                          <span>{category.memberCount} members</span>
                        </div>
                      </Button>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Featured Posts */}
            <div className="space-y-6">
              {getFilteredPosts().map(post => (
                <Card key={post.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <Avatar className="w-12 h-12">
                        <AvatarImage src={post.author.avatar} alt={post.author.name} />
                        <AvatarFallback>{post.author.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <div className="flex items-center gap-2 mb-2">
                              {post.isPinned && <Pin className="h-4 w-4 text-orange-500" />}
                              {post.isSolved && <CheckCircle className="h-4 w-4 text-green-500" />}
                              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                {post.title}
                              </h3>
                            </div>
                            <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400 mb-2">
                              <span className="font-medium">{post.author.name}</span>
                              <Badge variant="outline" className="text-xs">{post.author.badge}</Badge>
                              <span>• {post.author.experience} experience</span>
                              <span>• {post.createdAt}</span>
                            </div>
                          </div>
                          <Badge className="bg-blue-100 text-blue-800">
                            {post.category}
                          </Badge>
                        </div>
                        
                        <p className="text-gray-700 dark:text-gray-300 mb-4">
                          {post.content}
                        </p>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex gap-2">
                            {post.tags.map(tag => (
                              <Badge key={tag} variant="outline" className="text-xs">
                                #{tag}
                              </Badge>
                            ))}
                          </div>
                          
                          <div className="flex items-center gap-6 text-sm text-gray-600 dark:text-gray-400">
                            <div className="flex items-center gap-1">
                              <ThumbsUp className="h-4 w-4" />
                              {post.likes}
                            </div>
                            <div className="flex items-center gap-1">
                              <MessageCircle className="h-4 w-4" />
                              {post.replies}
                            </div>
                            <div className="flex items-center gap-1">
                              <Eye className="h-4 w-4" />
                              {post.views}
                            </div>
                            <span>Last: {post.lastActivity}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Trending Topics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Trending Topics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {trendingTopics.map(topic => (
                    <div key={topic.tag} className="flex items-center justify-between">
                      <span className="text-sm">#{topic.tag}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-600">{topic.count}</span>
                        <Badge className="bg-green-100 text-green-800 text-xs">
                          {topic.trend}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Expert Help */}
            <Card className="bg-gradient-to-br from-teal-50 to-blue-50 dark:from-slate-800 dark:to-slate-700">
              <CardHeader>
                <CardTitle>Need Expert Help?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  Get direct guidance from Nicholas Kremers and industry experts
                </p>
                <div className="space-y-3">
                  <Link href="/consulting">
                    <Button className="w-full bg-teal-600 hover:bg-teal-700">
                      <Award className="h-4 w-4 mr-2" />
                      Expert Consultation
                    </Button>
                  </Link>
                  <Link href="/digital-assistant">
                    <Button variant="outline" className="w-full">
                      <Zap className="h-4 w-4 mr-2" />
                      AI Assistant
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Community Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Community Impact</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Success Rate</span>
                      <span>94.7%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{width: '94.7%'}}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Member Satisfaction</span>
                      <span>96.3%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{width: '96.3%'}}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Response Time</span>
                      <span>4.7 hrs avg</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-purple-500 h-2 rounded-full" style={{width: '85%'}}></div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}