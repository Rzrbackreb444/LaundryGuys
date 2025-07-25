import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  MapPin, 
  Calendar, 
  DollarSign, 
  Users, 
  Star,
  TrendingUp,
  Award
} from "lucide-react";
import dexterLaundromatPath from "@assets/Dexter Laundromat Stock photo_1753480170543.jpg";
import cornerShotPath from "@assets/dexter laundromat corner shot_1753480187605.jpg";

export default function FeaturedLaundromat() {
  const featuredLaundromat = {
    name: "Twin Cities Premium Laundromat",
    owner: "Sarah Martinez", 
    location: "Minneapolis, MN",
    openDate: "March 2023",
    investment: "$485,000",
    monthlyRevenue: "$28,500",
    machines: 42,
    rating: 4.8,
    story: "After using LaundryGuys location analysis, Sarah identified an underserved market in Minneapolis. With our funding partners, she secured $485K and built a state-of-the-art facility featuring Dexter equipment and premium amenities.",
    achievements: [
      "30% above projected revenue in first year",
      "Highest customer satisfaction in market",
      "Featured in Laundromat Industry Magazine",
      "Zero downtime in 18 months"
    ],
    image: dexterLaundromatPath
  };

  return (
    <section className="px-4 py-16 bg-slate-800/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <Badge className="bg-amber-500/10 text-amber-400 border-amber-500/20 mb-4">
            <Award className="w-4 h-4 mr-2" />
            Featured Success Story
          </Badge>
          <h2 className="text-4xl font-bold text-white mb-4">
            Laundromat of the Month
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Celebrating exceptional laundromat owners who've achieved outstanding success with LaundryGuys platform
          </p>
        </div>

        <Card className="bg-gradient-to-r from-slate-800/80 to-slate-700/80 border-slate-600 overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-0">
            {/* Image Section */}
            <div className="relative h-64 lg:h-full">
              <img 
                src={featuredLaundromat.image} 
                alt={featuredLaundromat.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent"></div>
              <Badge className="absolute top-4 left-4 bg-green-500/90 text-white border-0">
                <TrendingUp className="w-3 h-3 mr-1" />
                30% Above Projections
              </Badge>
            </div>

            {/* Content Section */}
            <div className="p-8">
              <CardHeader className="p-0 mb-6">
                <div className="flex items-center justify-between mb-4">
                  <CardTitle className="text-2xl text-white">
                    {featuredLaundromat.name}
                  </CardTitle>
                  <div className="flex items-center text-amber-400">
                    <Star className="w-5 h-5 fill-current mr-1" />
                    <span className="font-semibold">{featuredLaundromat.rating}</span>
                  </div>
                </div>
                <div className="flex items-center text-slate-300 mb-2">
                  <MapPin className="w-4 h-4 mr-2" />
                  {featuredLaundromat.location}
                </div>
                <div className="text-sm text-slate-400">
                  Owned by <span className="text-white font-medium">{featuredLaundromat.owner}</span>
                </div>
              </CardHeader>

              <CardContent className="p-0">
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-slate-900/50 p-3 rounded-lg">
                    <div className="flex items-center text-green-400 mb-1">
                      <DollarSign className="w-4 h-4 mr-1" />
                      <span className="text-xs font-medium">Monthly Revenue</span>
                    </div>
                    <div className="text-lg font-bold text-white">
                      ${featuredLaundromat.monthlyRevenue.toLocaleString()}
                    </div>
                  </div>
                  <div className="bg-slate-900/50 p-3 rounded-lg">
                    <div className="flex items-center text-blue-400 mb-1">
                      <Users className="w-4 h-4 mr-1" />
                      <span className="text-xs font-medium">Equipment</span>
                    </div>
                    <div className="text-lg font-bold text-white">
                      {featuredLaundromat.machines} Machines
                    </div>
                  </div>
                </div>

                <CardDescription className="text-slate-300 mb-6 leading-relaxed">
                  {featuredLaundromat.story}
                </CardDescription>

                <div className="mb-6">
                  <h4 className="text-white font-semibold mb-3">Key Achievements:</h4>
                  <div className="space-y-2">
                    {featuredLaundromat.achievements.map((achievement, index) => (
                      <div key={index} className="flex items-center text-sm text-slate-300">
                        <div className="w-1.5 h-1.5 bg-amber-400 rounded-full mr-3"></div>
                        {achievement}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-600">
                  <div className="flex items-center text-sm text-slate-400">
                    <Calendar className="w-4 h-4 mr-2" />
                    Opened {featuredLaundromat.openDate}
                  </div>
                  <Button 
                    size="sm" 
                    className="bg-gradient-to-r from-amber-500 to-orange-600 hover:opacity-90"
                  >
                    Read Full Story
                  </Button>
                </div>
              </CardContent>
            </div>
          </div>
        </Card>

        <div className="text-center mt-8">
          <p className="text-slate-400 mb-4">
            Want to be featured? Submit your success story for consideration.
          </p>
          <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800">
            Submit Your Story
          </Button>
        </div>
      </div>
    </section>
  );
}