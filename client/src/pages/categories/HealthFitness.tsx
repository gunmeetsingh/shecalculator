import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import SEO from "@/components/SEO";
import { getCalculatorsByCategory } from "@/config/calculators";

export default function HealthFitness() {
  const calculators = getCalculatorsByCategory("health-fitness");

  return (
    <>
      <SEO
        title="Health & Fitness Calculators - BMI, BMR, Body Fat & More"
        description="Calculate your BMI, BMR, TDEE, body fat percentage, and ideal weight with our specialized women's health and fitness calculators. Get personalized health insights."
        keywords="BMI calculator women, BMR calculator, TDEE calculator, body fat calculator, ideal weight calculator, health calculators"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Health & Fitness Calculators
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Track your health metrics and fitness goals with our comprehensive collection of women's health calculators. Monitor your BMI, calculate your daily calorie needs, and assess your overall wellness.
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
                  Understanding Your Health Metrics
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    These calculators help you understand key health indicators and plan your fitness journey effectively.
                  </p>
                  <ul className="text-gray-600 dark:text-gray-400 space-y-2">
                    <li>• <strong>BMI (Body Mass Index)</strong> - Assess your weight status relative to height</li>
                    <li>• <strong>BMR (Basal Metabolic Rate)</strong> - Calculate calories burned at rest</li>
                    <li>• <strong>TDEE (Total Daily Energy Expenditure)</strong> - Determine daily calorie needs</li>
                    <li>• <strong>Body Fat Percentage</strong> - Estimate your body composition</li>
                    <li>• <strong>Ideal Weight</strong> - Find your healthy weight range</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                  Women's Health Considerations
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Women have unique physiological considerations that affect health calculations:
                  </p>
                  <ul className="text-gray-600 dark:text-gray-400 space-y-2">
                    <li>• Hormonal fluctuations affect metabolism throughout the menstrual cycle</li>
                    <li>• Women naturally have higher body fat percentages than men</li>
                    <li>• Pregnancy and breastfeeding significantly impact calorie needs</li>
                    <li>• Bone density considerations are important for long-term health</li>
                    <li>• Age-related changes in metabolism and body composition</li>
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
