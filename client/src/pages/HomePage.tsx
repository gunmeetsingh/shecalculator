import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import SEO from "@/components/SEO";
import AdSenseSlot from "@/components/AdSenseSlot";
import { getFeaturedCalculators, categories } from "@/config/calculators";
import { Calculator, ArrowRight, CheckCircle } from "lucide-react";
import * as LucideIcons from "lucide-react";

export default function HomePage() {
  const featuredCalculators = getFeaturedCalculators();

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
                <Button size="lg" className="shadow-lg hover:shadow-xl">
                  Explore Calculators
                </Button>
              </Link>
              <Link href="/about">
                <Button variant="outline" size="lg">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* AdSense Header */}
      <div className="bg-gray-100 dark:bg-gray-800 py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center">
          <AdSenseSlot slot="header" />
        </div>
      </div>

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
              const IconComponent = (LucideIcons as any)[calculator.icon] || Calculator;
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
            {categories.map((category) => {
              const IconComponent = category.icon;
              return (
                <Card key={category.id} className="hover:shadow-xl transition-shadow duration-300">
                  <CardContent className="p-8">
                    <div className="flex items-center mb-6">
                      <div className={`w-12 h-12 ${category.color} rounded-lg flex items-center justify-center mr-4`}>
                        <IconComponent className="h-6 w-6" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                        {category.name}
                      </h3>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">
                      {category.description}
                    </p>
                    <Link href={category.href}>
                      <Button variant="ghost" className="text-primary hover:text-primary-600 font-semibold p-0">
                        View All <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Link href="/calculators">
              <Button size="lg" className="shadow-lg hover:shadow-xl">
                View All Calculators
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 lg:py-24 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              Why Choose SheCalculator?
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Trusted by thousands of women for accurate, personalized results
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900 text-primary rounded-full flex items-center justify-center mb-4 mx-auto">
                <CheckCircle className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
                Women-Focused
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                All calculators are designed specifically for women's unique health and lifestyle needs.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center mb-4 mx-auto">
                <Calculator className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
                Accurate Results
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Based on medical research and validated formulas to provide reliable calculations.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center mb-4 mx-auto">
                <ArrowRight className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
                Easy to Use
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Simple, intuitive interfaces that provide instant results without complex inputs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary to-secondary-500 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Start Calculating Today
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Join thousands of women who trust SheCalculator for their health and wellness journey.
          </p>
          <Link href="/calculators">
            <Button variant="secondary" size="lg" className="shadow-lg hover:shadow-xl">
              Get Started Now
            </Button>
          </Link>
        </div>
      </section>
    </>
  );
}
