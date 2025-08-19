import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";
import AdSenseSlot from "@/components/AdSenseSlot";
import { getFeaturedCalculators } from "@/config/calculators";
import { ArrowRight, CheckCircle } from "lucide-react";

export default function Home() {
  const featuredCalculators = getFeaturedCalculators();
  
  const { data: featuredBlogs = [] } = useQuery({
    queryKey: ["/api/blogs/featured"],
  });

  const categories = [
    {
      title: "Health & Fitness",
      description: "BMI, BMR, Body Fat %, TDEE calculators and more",
      href: "/category/health-fitness",
      icon: "🏃‍♀️",
      features: ["BMI Calculator", "BMR Calculator", "Body Fat % Calculator", "TDEE Calculator"],
    },
    {
      title: "Pregnancy & Fertility",
      description: "Ovulation, due date, conception calculators",
      href: "/category/pregnancy-fertility",
      icon: "🤱",
      features: ["Ovulation Calculator", "Due Date Calculator", "Conception Date Calculator", "Pregnancy Weight Gain"],
    },
    {
      title: "Period & Cycle",
      description: "Track your menstrual cycle and symptoms",
      href: "/category/period-cycle",
      icon: "📅",
      features: ["Period Tracker", "Cycle Length Calculator", "Safe Days Calculator", "PMS Symptoms Tracker"],
    },
  ];

  return (
    <>
      <SEO
        title="SheCalculator - Smart Calculators for Women's Health, Lifestyle & Finances"
        description="Comprehensive collection of health, pregnancy, period tracking, nutrition, beauty, and finance calculators designed specifically for women. Free, accurate, and easy to use."
        keywords="women health calculators, pregnancy calculator, ovulation calculator, BMI calculator women, period tracker, calorie calculator"
      />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-purple-50 dark:from-gray-800 dark:to-gray-900 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center animate-fade-in">
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Smart Calculators for Women's{" "}
              <span className="text-primary">Health, Lifestyle & Finances</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-3xl mx-auto">
              Discover our comprehensive collection of health, pregnancy, nutrition, and finance calculators designed specifically for women. Get accurate results instantly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/calculators">
                <Button size="lg" className="px-8 py-3 text-lg shadow-lg hover:shadow-xl">
                  Explore Calculators
                </Button>
              </Link>
              <Link href="/about">
                <Button variant="outline" size="lg" className="px-8 py-3 text-lg">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Calculators */}
      <section className="py-16 lg:py-24 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              Featured Calculators
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Our most popular calculators trusted by thousands of women worldwide
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {featuredCalculators.map((calculator) => {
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
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 lg:py-24 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              Explore All Calculators
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Browse our complete collection of calculators organized by category
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((category) => (
              <Card key={category.title} className="hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-8">
                  <div className="flex items-center mb-6">
                    <div className="text-4xl mr-4">{category.icon}</div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                      {category.title}
                    </h3>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    {category.description}
                  </p>
                  <ul className="space-y-2 mb-6">
                    {category.features.map((feature) => (
                      <li key={feature} className="flex items-center text-gray-600 dark:text-gray-400">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link href={category.href}>
                    <Button variant="outline" className="group">
                      View All
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/calculators">
              <Button size="lg" className="px-8 py-3 shadow-lg hover:shadow-xl">
                View All Calculators
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* AdSense Results Area */}
      <section className="py-8 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center">
          <AdSenseSlot slot="results" />
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-16 lg:py-24 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              Learn & Explore
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Latest articles about women's health, wellness, and lifestyle
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredBlogs.map((blog: any) => (
              <Card key={blog.id} className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
                {blog.imageUrl && (
                  <img
                    src={blog.imageUrl}
                    alt={blog.title}
                    className="w-full h-48 object-cover"
                  />
                )}
                <CardContent className="p-6">
                  <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-2">
                    <span>{new Date(blog.publishedAt).toLocaleDateString()}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-3 hover:text-primary transition-colors duration-200">
                    <Link href={`/blog/${blog.slug}`}>
                      <a>{blog.title}</a>
                    </Link>
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {blog.excerpt}
                  </p>
                  <Link href={`/blog/${blog.slug}`}>
                    <Button variant="ghost" className="p-0 h-auto font-semibold">
                      Read More <ArrowRight className="ml-1 h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/blog">
              <Button variant="outline" size="lg">
                View All Articles
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
