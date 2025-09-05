import SEO from "@/components/SEO";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Heart, 
  Baby, 
  Calendar, 
  Apple, 
  Sparkles, 
  DollarSign,
  ArrowRight,
  Clock,
  Star
} from "lucide-react";

const healthGuides = [
  {
    id: 1,
    title: "Understanding Your BMI and What It Means",
    description: "Learn how to interpret your BMI results and understand the limitations of BMI as a health indicator.",
    category: "Health & Fitness",
    icon: Heart,
    readTime: "5 min",
    color: "from-red-50 to-pink-50 dark:from-red-900/20 dark:to-pink-900/20",
    topics: ["BMI calculation", "Health ranges", "Limitations", "Alternatives"]
  },
  {
    id: 2,
    title: "Menstrual Cycle Tracking: A Complete Guide",
    description: "Master the art of cycle tracking to understand your body's patterns and optimize your health.",
    category: "Period & Cycle",
    icon: Calendar,
    readTime: "8 min",
    color: "from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20",
    topics: ["Cycle phases", "Tracking methods", "Pattern recognition", "Health insights"]
  },
  {
    id: 3,
    title: "Pregnancy Planning: Preparing Your Body",
    description: "Essential steps to prepare your body and mind for a healthy pregnancy journey.",
    category: "Pregnancy & Fertility",
    icon: Baby,
    readTime: "10 min",
    color: "from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20",
    topics: ["Preconception health", "Nutrition", "Lifestyle changes", "Medical checkups"]
  },
  {
    id: 4,
    title: "Nutrition for Women's Health",
    description: "Understand the unique nutritional needs of women throughout different life stages.",
    category: "Nutrition & Diet",
    icon: Apple,
    readTime: "7 min",
    color: "from-orange-50 to-yellow-50 dark:from-orange-900/20 dark:to-yellow-900/20",
    topics: ["Essential nutrients", "Life stage needs", "Meal planning", "Supplements"]
  },
  {
    id: 5,
    title: "Body Composition vs. Weight",
    description: "Why body fat percentage matters more than the number on the scale for health assessment.",
    category: "Beauty & Body",
    icon: Sparkles,
    readTime: "6 min",
    color: "from-pink-50 to-rose-50 dark:from-pink-900/20 dark:to-rose-900/20",
    topics: ["Body composition", "Muscle vs. fat", "Measurement methods", "Health goals"]
  },
  {
    id: 6,
    title: "Financial Wellness for Women",
    description: "Build financial confidence with strategies designed for women's unique financial challenges.",
    category: "Finance",
    icon: DollarSign,
    readTime: "9 min",
    color: "from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20",
    topics: ["Budgeting", "Investing", "Career gaps", "Retirement planning"]
  }
];

export default function HealthGuides() {
  return (
    <>
      <SEO
        title="Health Guides & Educational Resources - SheCalculator"
        description="Comprehensive health guides covering women's fitness, nutrition, pregnancy, menstrual health, and financial wellness. Expert-backed information to support your health journey."
        keywords="health guides, women's health education, pregnancy guide, nutrition tips, fitness advice, financial wellness"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Health Guides & Resources
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Evidence-based guides to help you understand and optimize your health, wellness, and lifestyle choices at every stage of life.
            </p>
          </div>

          {/* Featured Guide */}
          <Card className="mb-12 overflow-hidden bg-gradient-to-r from-primary-50 to-purple-50 dark:from-primary-900/30 dark:to-purple-900/30 border-0">
            <CardContent className="p-8 md:p-12">
              <div className="flex items-center mb-4">
                <Star className="h-6 w-6 text-yellow-500 mr-2" />
                <span className="text-sm font-medium text-primary">Featured Guide</span>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                Complete Women's Health Calculator Guide
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-6 max-w-3xl">
                Master all our calculators with this comprehensive guide. Learn when to use each tool, how to interpret results, and integrate them into your health routine for maximum benefit.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="bg-primary hover:bg-primary-600">
                  Read Full Guide
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <div className="flex items-center text-gray-600 dark:text-gray-400">
                  <Clock className="h-4 w-4 mr-2" />
                  <span className="text-sm">15 min read</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Health Guides Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {healthGuides.map((guide) => {
              const IconComponent = guide.icon;
              return (
                <Card key={guide.id} className="overflow-hidden hover:shadow-xl transition-all duration-300 group">
                  <div className={`h-4 bg-gradient-to-r ${guide.color}`}></div>
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg mr-3">
                        <IconComponent className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <span className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                          {guide.category}
                        </span>
                        <div className="flex items-center text-xs text-gray-500 dark:text-gray-400 mt-1">
                          <Clock className="h-3 w-3 mr-1" />
                          {guide.readTime}
                        </div>
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-3 group-hover:text-primary transition-colors">
                      {guide.title}
                    </h3>
                    
                    <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                      {guide.description}
                    </p>
                    
                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-2">
                        What You'll Learn:
                      </h4>
                      <div className="flex flex-wrap gap-1">
                        {guide.topics.slice(0, 2).map((topic, index) => (
                          <span 
                            key={index}
                            className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 px-2 py-1 rounded"
                          >
                            {topic}
                          </span>
                        ))}
                        {guide.topics.length > 2 && (
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            +{guide.topics.length - 2} more
                          </span>
                        )}
                      </div>
                    </div>
                    
                    <Button 
                      variant="outline" 
                      className="w-full group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all"
                    >
                      Read Guide
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Coming Soon Section */}
          <Card className="mt-12 bg-gray-100 dark:bg-gray-800 border-dashed border-2 border-gray-300 dark:border-gray-600">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                More Guides Coming Soon
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-2xl mx-auto">
                We're continuously adding new health guides and educational resources. Subscribe to our newsletter to be notified when new guides are published.
              </p>
              <Button variant="outline">
                Subscribe for Updates
              </Button>
            </CardContent>
          </Card>

          {/* CTA Section */}
          <Card className="mt-12 bg-gradient-to-r from-primary-50 to-purple-50 dark:from-primary-900 dark:to-purple-900 border-0">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                Questions About Our Guides?
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Need help understanding any of our health guides or have specific questions? Our support team is here to help.
              </p>
              <Button size="lg" asChild>
                <a href="/contact">Contact Our Team</a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}