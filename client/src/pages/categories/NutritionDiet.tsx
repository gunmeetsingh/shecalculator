import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import SEO from "@/components/SEO";
import { getCalculatorsByCategory } from "@/config/calculators";

export default function NutritionDiet() {
  const calculators = getCalculatorsByCategory("nutrition-diet");

  return (
    <>
      <SEO
        title="Nutrition & Diet Calculators - Macro, Calorie & Water Intake"
        description="Plan your nutrition goals with our comprehensive diet calculators. Calculate macros, daily calories, water intake, and create effective meal plans for women."
        keywords="macro calculator women, calorie calculator, water intake calculator, diet planner, nutrition calculator, weight loss calculator"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Nutrition & Diet Calculators
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Achieve your nutrition goals with our comprehensive diet and meal planning calculators. Calculate your macros, track calories, and create sustainable eating plans tailored for women's nutritional needs.
            </p>
          </div>

          {/* Calculators Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {calculators.map((calculator) => {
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

          {/* Information Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                  Women's Nutritional Needs
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Women have unique nutritional requirements that change throughout life stages:
                  </p>
                  <ul className="text-gray-600 dark:text-gray-400 space-y-2">
                    <li>• <strong>Iron</strong> - Higher needs due to menstruation</li>
                    <li>• <strong>Calcium</strong> - Essential for bone health, especially post-menopause</li>
                    <li>• <strong>Folate</strong> - Critical during reproductive years</li>
                    <li>• <strong>Protein</strong> - Important for muscle maintenance and metabolism</li>
                    <li>• <strong>Healthy Fats</strong> - Support hormone production and brain health</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                  Sustainable Diet Planning
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Successful nutrition planning focuses on sustainability and balance rather than restriction:
                  </p>
                  <ul className="text-gray-600 dark:text-gray-400 space-y-2">
                    <li>• Set realistic calorie and macro targets</li>
                    <li>• Include foods you enjoy in moderation</li>
                    <li>• Plan for social situations and special occasions</li>
                    <li>• Focus on nutrient density over calorie restriction</li>
                    <li>• Adjust goals based on your lifestyle and preferences</li>
                    <li>• Track progress through how you feel, not just the scale</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
