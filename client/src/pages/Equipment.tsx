import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Star, DollarSign, Zap, Filter, ArrowUpDown } from "lucide-react";

interface Equipment {
  id: string;
  name: string;
  brand: string;
  model: string;
  category: string;
  type: string;
  capacity?: string;
  msrpPrice?: string;
  averageRating?: string;
  totalReviews: number;
  overallScore?: number;
  prosConsAnalysis?: {
    pros: string[];
    cons: string[];
  };
}

export default function Equipment() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [brand, setBrand] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  // Fetch equipment data
  const { data: equipment = [], isLoading } = useQuery({
    queryKey: ["/api/equipment", search, category, brand],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (search) params.append("search", search);
      if (category) params.append("category", category);
      if (brand) params.append("brand", brand);
      
      const response = await fetch(`/api/equipment?${params}`);
      return response.json();
    }
  });

  // Fetch filter options
  const { data: filterOptions } = useQuery({
    queryKey: ["/api/equipment/filters/options"],
    queryFn: async () => {
      const response = await fetch("/api/equipment/filters/options");
      return response.json();
    }
  });

  const formatPrice = (price?: string) => {
    if (!price) return "Price on request";
    const num = parseFloat(price);
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(num);
  };

  const getRatingStars = (rating?: string) => {
    const num = parseFloat(rating || "0");
    return "★".repeat(Math.round(num)) + "☆".repeat(5 - Math.round(num));
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      washer: "bg-blue-100 text-blue-800",
      dryer: "bg-orange-100 text-orange-800", 
      ironer: "bg-green-100 text-green-800",
      folder: "bg-purple-100 text-purple-800",
      "washer-extractor": "bg-cyan-100 text-cyan-800",
      "tunnel-washer": "bg-red-100 text-red-800"
    };
    return colors[category] || "bg-gray-100 text-gray-800";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Equipment Intelligence
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
            Comprehensive database of commercial laundry equipment with real user reviews, pricing, and specifications
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm border p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-end">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                <Input
                  placeholder="Search equipment by name, brand, or model..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-10"
                  data-testid="input-equipment-search"
                />
              </div>
            </div>

            {/* Filter Toggle */}
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              data-testid="button-toggle-filters"
            >
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>

          {/* Expanded Filters */}
          {showFilters && (
            <div className="mt-4 pt-4 border-t">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Category</label>
                  <Select value={category} onValueChange={setCategory}>
                    <SelectTrigger data-testid="select-category">
                      <SelectValue placeholder="All Categories" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">All Categories</SelectItem>
                      {filterOptions?.categories?.map((cat: string) => (
                        <SelectItem key={cat} value={cat}>
                          {cat.charAt(0).toUpperCase() + cat.slice(1)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Brand</label>
                  <Select value={brand} onValueChange={setBrand}>
                    <SelectTrigger data-testid="select-brand">
                      <SelectValue placeholder="All Brands" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">All Brands</SelectItem>
                      {filterOptions?.brands?.map((br: string) => (
                        <SelectItem key={br} value={br}>
                          {br}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSearch("");
                      setCategory("");
                      setBrand("");
                    }}
                    className="mt-6"
                    data-testid="button-clear-filters"
                  >
                    Clear Filters
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Equipment Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardHeader>
                  <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded mb-2"></div>
                  <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-2/3"></div>
                </CardHeader>
                <CardContent>
                  <div className="h-20 bg-slate-200 dark:bg-slate-700 rounded"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : equipment.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-slate-500 dark:text-slate-400 text-lg">
              {search || category || brand ? "No equipment found matching your criteria" : "No equipment data available"}
            </div>
            <Button
              variant="outline"
              className="mt-4"
              onClick={() => {
                setSearch("");
                setCategory("");
                setBrand("");
              }}
              data-testid="button-clear-search"
            >
              Clear Search
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {equipment.map((item: Equipment) => (
              <Card key={item.id} className="hover:shadow-lg transition-shadow" data-testid={`card-equipment-${item.id}`}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg">{item.name}</CardTitle>
                      <CardDescription className="font-medium">
                        {item.brand} {item.model}
                      </CardDescription>
                    </div>
                    <Badge className={getCategoryColor(item.category)}>
                      {item.category}
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Capacity & Type */}
                  <div className="flex items-center gap-4 text-sm text-slate-600 dark:text-slate-300">
                    {item.capacity && (
                      <div className="flex items-center gap-1">
                        <Zap className="h-4 w-4" />
                        {item.capacity} lbs
                      </div>
                    )}
                    <Badge variant="outline">{item.type}</Badge>
                  </div>

                  {/* Rating */}
                  {item.averageRating && (
                    <div className="flex items-center gap-2">
                      <span className="text-yellow-500" data-testid={`text-rating-${item.id}`}>
                        {getRatingStars(item.averageRating)}
                      </span>
                      <span className="text-sm text-slate-600 dark:text-slate-300">
                        ({item.totalReviews} reviews)
                      </span>
                    </div>
                  )}

                  {/* Price */}
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4 text-green-600" />
                    <span className="font-semibold text-green-600" data-testid={`text-price-${item.id}`}>
                      {formatPrice(item.msrpPrice)}
                    </span>
                  </div>

                  {/* Pros/Cons Preview */}
                  {item.prosConsAnalysis && (
                    <div className="text-sm">
                      {item.prosConsAnalysis.pros.length > 0 && (
                        <div className="text-green-700 dark:text-green-300">
                          ✓ {item.prosConsAnalysis.pros[0]}
                        </div>
                      )}
                      {item.prosConsAnalysis.cons.length > 0 && (
                        <div className="text-red-700 dark:text-red-300">
                          ✗ {item.prosConsAnalysis.cons[0]}
                        </div>
                      )}
                    </div>
                  )}

                  <Button className="w-full" data-testid={`button-view-details-${item.id}`}>
                    View Details & Reviews
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Results count */}
        {equipment.length > 0 && (
          <div className="text-center mt-8 text-slate-600 dark:text-slate-300">
            Showing {equipment.length} equipment items
          </div>
        )}
      </div>
    </div>
  );
}