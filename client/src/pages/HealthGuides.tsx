import { Link } from "wouter";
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
  Star,
} from "lucide-react";
import { getAllHealthGuides } from "@/content/health-guides";

// Icon mapping for categories
const categoryIcons = {
  "Health & Fitness": Heart,
  "Period & Cycle": Calendar,
  "Pregnancy & Fertility": Baby,
  "Nutrition & Diet": Apple,
  "Beauty & Body": Sparkles,
  Finance: DollarSign,
};

// Color mapping for categories
const categoryColors = {
  "Health & Fitness":
    "from-red-50 to-pink-50 dark:from-red-900/20 dark:to-pink-900/20",
  "Period & Cycle":
    "from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20",
  "Pregnancy & Fertility":
    "from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20",
  "Nutrition & Diet":
    "from-orange-50 to-yellow-50 dark:from-orange-900/20 dark:to-yellow-900/20",
  "Beauty & Body":
    "from-pink-50 to-rose-50 dark:from-pink-900/20 dark:to-rose-900/20",
  Finance: "from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20",
};

// Get health guides from content system
const healthGuides = getAllHealthGuides();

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
              Evidence-based guides to help you understand and optimize your
              health, wellness, and lifestyle choices at every stage of life.
            </p>
          </div>

          {/* Health Guides Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {healthGuides.map((guide) => {
              const IconComponent =
                categoryIcons[guide.category as keyof typeof categoryIcons] ||
                Heart;
              const colorClass =
                categoryColors[guide.category as keyof typeof categoryColors] ||
                categoryColors["Health & Fitness"];

              return (
                <Card
                  key={guide.slug}
                  className="overflow-hidden hover:shadow-xl transition-all duration-300 group"
                >
                  <div className={`h-4 bg-gradient-to-r ${colorClass}`}></div>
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
                          {guide.readTime} min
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

                    <Link href={`/health-guides/${guide.slug}`}>
                      <Button
                        variant="outline"
                        className="w-full group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all"
                      >
                        Read Guide
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
