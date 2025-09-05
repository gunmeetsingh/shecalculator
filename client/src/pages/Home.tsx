import { Link } from "wouter";
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import SEO from "@/components/SEO";
import CalculatorResultDisplay from "@/components/CalculatorResult";
import { getFeaturedCalculators, categories } from "@/config/calculators";
import { calculateBMI } from "@/lib/calculations";
import { Heart, Baby, Calendar, Scale, Flame, Apple, PieChart, Ruler, CheckCircle } from "lucide-react";

export default function Home() {
  const featuredCalculators = getFeaturedCalculators();
  const [bmiData, setBmiData] = useState({ height: '', weight: '', age: '', heightUnit: 'cm', weightUnit: 'kg' });
  const [bmiResult, setBmiResult] = useState<any>(null);

  const handleBMISubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (bmiData.height && bmiData.weight) {
      const result = calculateBMI(
        parseFloat(bmiData.weight),
        parseFloat(bmiData.height),
        bmiData.weightUnit,
        bmiData.heightUnit
      );
      setBmiResult(result);
    }
  };

  return (
    <>
      <SEO
        title="SheCalculator - Smart Calculators for Women's Health, Lifestyle & Finances"
        description="Comprehensive collection of health, pregnancy, period tracking, nutrition, beauty, and finance calculators designed specifically for women. Free, accurate, and easy to use."
        keywords="women health calculators, pregnancy calculator, ovulation calculator, BMI calculator women, period tracker, calorie calculator"
      />

      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary-50 to-purple-50 dark:from-gray-800 dark:to-gray-900 py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center animate-fade-in">
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                Smart Calculators for Women's
                <span className="text-primary block mt-2">Health, Lifestyle & Finances</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-3xl mx-auto">
                Discover our comprehensive collection of health, pregnancy, nutrition, and finance calculators designed specifically for women. Get accurate results instantly.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/calculators">
                  <Button size="lg" className="bg-primary hover:bg-primary-600 text-white px-8 py-3 font-semibold shadow-lg hover:shadow-xl">
                    Explore Calculators
                  </Button>
                </Link>
                <Link href="/about">
                  <Button variant="outline" size="lg" className="px-8 py-3 font-semibold">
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
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">Featured Calculators</h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                Our most popular calculators trusted by thousands of women worldwide
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {featuredCalculators.map((calculator) => {
                const IconComponent = calculator.icon;
                return (
                  <Link key={calculator.id} href={calculator.href}>
                    <Card className="h-full hover:shadow-lg transition-all duration-300 group hover:border-primary/20 dark:hover:border-primary/40 cursor-pointer">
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
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">Explore All Calculators</h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                Browse our complete collection of calculators organized by category
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {Object.entries(categories).map(([key, category]) => {
                const IconComponent = category.icon;
                return (
                  <Card key={key} className="hover:shadow-xl transition-shadow duration-300">
                    <CardContent className="p-8">
                      <div className="flex items-center mb-6">
                        <div className={`w-12 h-12 ${category.color} rounded-lg flex items-center justify-center mr-4`}>
                          <IconComponent className="text-current" size={24} />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">{category.name}</h3>
                      </div>
                      <p className="text-gray-600 dark:text-gray-400 mb-6">{category.description}</p>
                      <Link href={`/categories/${key}`}>
                        <Button variant="ghost" className="text-primary hover:text-primary-600 font-semibold">
                          View All →
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <div className="text-center mt-12">
              <Link href="/calculators">
                <Button size="lg" className="bg-primary hover:bg-primary-600 text-white px-8 py-3 font-semibold shadow-lg hover:shadow-xl">
                  View All Calculators
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Sample BMI Calculator */}
        <section className="py-16 lg:py-24 bg-white dark:bg-gray-900">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">Try Our BMI Calculator</h2>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                Calculate your Body Mass Index tailored for women's health
              </p>
            </div>

            <Card className="shadow-lg border-gray-200 dark:border-gray-700">
              <CardContent className="p-8">
                <form onSubmit={handleBMISubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Height Input */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Height</label>
                      <div className="flex gap-2">
                        <Input
                          type="number"
                          step="0.1"
                          placeholder="Enter height"
                          value={bmiData.height}
                          onChange={(e) => setBmiData({...bmiData, height: e.target.value})}
                          className="flex-1"
                          required
                        />
                        <Select value={bmiData.heightUnit} onValueChange={(value) => setBmiData({...bmiData, heightUnit: value})}>
                          <SelectTrigger className="w-20">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="cm">cm</SelectItem>
                            <SelectItem value="ft">ft</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    {/* Weight Input */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Weight</label>
                      <div className="flex gap-2">
                        <Input
                          type="number"
                          step="0.1"
                          placeholder="Enter weight"
                          value={bmiData.weight}
                          onChange={(e) => setBmiData({...bmiData, weight: e.target.value})}
                          className="flex-1"
                          required
                        />
                        <Select value={bmiData.weightUnit} onValueChange={(value) => setBmiData({...bmiData, weightUnit: value})}>
                          <SelectTrigger className="w-20">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="kg">kg</SelectItem>
                            <SelectItem value="lbs">lbs</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>

                  {/* Age Input */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Age (Optional)</label>
                    <Input
                      type="number"
                      placeholder="Enter your age"
                      value={bmiData.age}
                      onChange={(e) => setBmiData({...bmiData, age: e.target.value})}
                      className="w-full"
                    />
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full bg-primary hover:bg-primary-600 text-white py-3 font-semibold shadow-lg hover:shadow-xl"
                  >
                    Calculate BMI
                  </Button>
                </form>
              </CardContent>

              {/* Adsense Slot */}
              <div className="bg-gray-50 dark:bg-gray-700 px-8 py-6 border-t border-gray-200 dark:border-gray-600">
                <div className="bg-gray-200 dark:bg-gray-600 rounded p-4 text-center text-xs text-gray-500">
                  Advertisement Space (336x280) - Results Area
                </div>
              </div>

              {/* Result Display */}
              {bmiResult && (
                <div className="bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900 dark:to-green-800 p-8 border-t border-gray-200 dark:border-gray-600">
                  <div className="text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-green-500 text-white rounded-full mb-4">
                      <CheckCircle size={32} />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                      Your BMI: <span className="text-green-600 dark:text-green-400">{bmiResult.bmi}</span>
                    </h3>
                    <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">{bmiResult.category}</p>
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-4 max-w-md mx-auto">
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">BMI Categories:</p>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600 dark:text-gray-400">Underweight:</span>
                          <span className="text-blue-600 dark:text-blue-400">&lt; 18.5</span>
                        </div>
                        <div className="flex justify-between bg-green-100 dark:bg-green-900 px-2 py-1 rounded">
                          <span className="text-gray-600 dark:text-gray-400">Normal:</span>
                          <span className="text-green-600 dark:text-green-400 font-semibold">18.5 - 24.9</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600 dark:text-gray-400">Overweight:</span>
                          <span className="text-orange-600 dark:text-orange-400">25 - 29.9</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600 dark:text-gray-400">Obese:</span>
                          <span className="text-red-600 dark:text-red-400">≥ 30</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </Card>

            {/* SEO Content */}
            <div className="mt-16 prose prose-lg max-w-none dark:prose-invert">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Understanding BMI for Women</h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">What is BMI?</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Body Mass Index (BMI) is a measure of body fat based on height and weight. For women, BMI calculations use the same formula as men, but the interpretation may differ due to body composition differences.
                  </p>
                  
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Why BMI Matters for Women</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Women's bodies naturally carry more fat than men's, particularly around the hips and thighs. Understanding your BMI helps assess health risks and track fitness progress while considering these natural differences.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">How to Use This Calculator</h3>
                  <ol className="list-decimal list-inside space-y-2 text-gray-600 dark:text-gray-400 mb-4">
                    <li>Enter your height in centimeters or feet</li>
                    <li>Input your current weight in kilograms or pounds</li>
                    <li>Optionally add your age for context</li>
                    <li>Click "Calculate BMI" to get your result</li>
                  </ol>
                  
                  <div className="bg-yellow-50 dark:bg-yellow-900 border border-yellow-200 dark:border-yellow-700 rounded-lg p-4">
                    <p className="text-sm text-yellow-800 dark:text-yellow-200">
                      <strong>Disclaimer:</strong> BMI is a screening tool and not a diagnostic measure. Consult with healthcare professionals for comprehensive health assessments.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Blog Section */}
        <section className="py-16 lg:py-24 bg-gray-50 dark:bg-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">Learn & Explore</h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                Latest articles about women's health, wellness, and lifestyle
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <img 
                  src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=240" 
                  alt="Woman practicing yoga for wellness" 
                  className="w-full h-48 object-cover"
                />
                <CardContent className="p-6">
                  <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-2">
                    <Calendar className="mr-2" size={16} />
                    <span>March 15, 2024</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-3 hover:text-primary transition-colors duration-200">
                    <Link href="/blog/understanding-menstrual-cycle">Understanding Your Menstrual Cycle</Link>
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Learn how to track your cycle effectively and understand what your body is telling you each month.
                  </p>
                  <Link href="/blog/understanding-menstrual-cycle" className="text-primary hover:text-primary-600 font-semibold transition-colors duration-200">
                    Read More →
                  </Link>
                </CardContent>
              </Card>

              <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <img 
                  src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=240" 
                  alt="Healthy meal prep bowls with fresh ingredients" 
                  className="w-full h-48 object-cover"
                />
                <CardContent className="p-6">
                  <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-2">
                    <Calendar className="mr-2" size={16} />
                    <span>March 12, 2024</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-3 hover:text-primary transition-colors duration-200">
                    <Link href="/blog/nutrition-tips-womens-health">Nutrition Tips for Women's Health</Link>
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Essential nutrients and dietary strategies to support women's unique nutritional needs throughout life.
                  </p>
                  <Link href="/blog/nutrition-tips-womens-health" className="text-primary hover:text-primary-600 font-semibold transition-colors duration-200">
                    Read More →
                  </Link>
                </CardContent>
              </Card>

              <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <img 
                  src="https://images.unsplash.com/photo-1555252333-9f8e92e65df9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=240" 
                  alt="Pregnant woman in a peaceful moment" 
                  className="w-full h-48 object-cover"
                />
                <CardContent className="p-6">
                  <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-2">
                    <Calendar className="mr-2" size={16} />
                    <span>March 10, 2024</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-3 hover:text-primary transition-colors duration-200">
                    <Link href="/blog/pregnancy-planning-guide">Pregnancy Planning: What You Need to Know</Link>
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Comprehensive guide to preparing your body and mind for pregnancy, from nutrition to lifestyle changes.
                  </p>
                  <Link href="/blog/pregnancy-planning-guide" className="text-primary hover:text-primary-600 font-semibold transition-colors duration-200">
                    Read More →
                  </Link>
                </CardContent>
              </Card>
            </div>

            <div className="text-center mt-12">
              <Link href="/blog">
                <Button variant="outline" size="lg" className="px-8 py-3 font-semibold shadow-lg hover:shadow-xl">
                  View All Articles
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Sidebar Adsense */}
        <div className="fixed right-4 top-1/2 transform -translate-y-1/2 w-72 hidden xl:block z-40">
          <div className="bg-gray-200 dark:bg-gray-700 rounded-lg p-4 text-center text-xs text-gray-500">
            Advertisement Space (300x600) - Sidebar
          </div>
        </div>
      </div>
    </>
  );
}
