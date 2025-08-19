import { useState } from "react";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";
import { getAllCalculators } from "@/config/calculators";
import { Search } from "lucide-react";

export default function AllCalculators() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  
  const allCalculators = getAllCalculators();
  
  const categories = [
    { id: "all", name: "All Calculators" },
    { id: "health-fitness", name: "Health & Fitness" },
    { id: "pregnancy-fertility", name: "Pregnancy & Fertility" },
    { id: "period-cycle", name: "Period & Cycle" },
    { id: "nutrition-diet", name: "Nutrition & Diet" },
    { id: "beauty-body", name: "Beauty & Body" },
    { id: "finance", name: "Finance" },
  ];

  const filteredCalculators = allCalculators.filter((calculator) => {
    const matchesSearch = calculator.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         calculator.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || calculator.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <SEO
        title="All Calculators - Complete Collection of Women's Health & Lifestyle Tools"
        description="Browse our complete collection of calculators for women's health, pregnancy, fitness, nutrition, beauty, and finance. Find the perfect tool for your needs."
        keywords="women calculators, health calculators, pregnancy calculators, fitness tools, nutrition calculators, beauty calculators, finance calculators"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              All Calculators
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Explore our complete collection of {allCalculators.length} calculators designed specifically for women's health, lifestyle, and financial needs.
            </p>
          </div>

          {/* Search and Filter */}
          <div className="mb-8 space-y-4">
            {/* Search */}
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input
                type="text"
                placeholder="Search calculators..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap justify-center gap-2">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category.id)}
                  className="transition-colors duration-200"
                >
                  {category.name}
                </Button>
              ))}
            </div>
          </div>

          {/* Results Count */}
          <div className="text-center mb-8">
            <p className="text-gray-600 dark:text-gray-400">
              Showing {filteredCalculators.length} calculator{filteredCalculators.length !== 1 ? 's' : ''}
              {selectedCategory !== "all" && ` in ${categories.find(c => c.id === selectedCategory)?.name}`}
              {searchTerm && ` matching "${searchTerm}"`}
            </p>
          </div>

          {/* Calculators Grid */}
          {filteredCalculators.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredCalculators.map((calculator) => {
                const IconComponent = calculator.icon;
                return (
                  <Link key={calculator.id} href={calculator.href}>
                    <Card className="h-full hover:shadow-lg transition-all duration-300 group hover:border-primary/20 dark:hover:border-primary/40 cursor-pointer hover:scale-105">
                      <CardContent className="p-6 text-center">
                        <div className={`w-16 h-16 ${calculator.color} rounded-full flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform duration-300`}>
                          <IconComponent className="h-8 w-8" />
                        </div>
                        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2 group-hover:text-primary transition-colors">
                          {calculator.name}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {calculator.description}
                        </p>
                        {calculator.featured && (
                          <div className="mt-2">
                            <span className="inline-block px-2 py-1 text-xs font-semibold text-primary bg-primary-100 dark:bg-primary-900 rounded-full">
                              Featured
                            </span>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <Search className="h-16 w-16 mx-auto" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
                No calculators found
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Try adjusting your search terms or category filter.
              </p>
              <Button
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("all");
                }}
                variant="outline"
              >
                Clear Filters
              </Button>
            </div>
          )}

          {/* Categories Overview */}
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-8 text-center">
              Browse by Category
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {categories.slice(1).map((category) => {
                const categoryCalculators = allCalculators.filter(calc => calc.category === category.id);
                return (
                  <Card key={category.id} className="hover:shadow-lg transition-shadow duration-300">
                    <CardContent className="p-6">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                        {category.name}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">
                        {categoryCalculators.length} calculator{categoryCalculators.length !== 1 ? 's' : ''} available
                      </p>
                      <Link href={`/category/${category.id}`}>
                        <Button variant="outline" size="sm">
                          View Category
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
