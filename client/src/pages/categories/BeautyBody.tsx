import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import SEO from "@/components/SEO";
import { getCalculatorsByCategory } from "@/config/calculators";

export default function BeautyBody() {
  const calculators = getCalculatorsByCategory("beauty-body");

  return (
    <>
      <SEO
        title="Beauty & Body Calculators - Hair Growth, Measurements & More"
        description="Track your beauty and body goals with our specialized calculators. Monitor hair growth, nail health, body measurements, and beauty milestones."
        keywords="beauty calculators, body measurement calculators, hair growth calculator, nail growth calculator, waist hip ratio"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Beauty & Body Calculators
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Track your beauty goals and body measurements with our specialized calculators designed to help you monitor your wellness and aesthetic journey.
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
                  Beauty & Wellness Tracking
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Monitor your beauty and body goals with precision and celebrate your progress along the way.
                  </p>
                  <ul className="text-gray-600 dark:text-gray-400 space-y-2">
                    <li>• Track hair growth progress and set realistic goals</li>
                    <li>• Monitor nail health and growth rates</li>
                    <li>• Assess body measurements and proportions</li>
                    <li>• Calculate proper fit measurements</li>
                    <li>• Set and achieve beauty milestones</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                  Body Measurements Guide
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Understanding your body measurements helps with health assessment and finding the perfect fit:
                  </p>
                  <ol className="text-gray-600 dark:text-gray-400 space-y-2">
                    <li>1. <strong>Waist-to-Hip Ratio</strong> - Assess body fat distribution</li>
                    <li>2. <strong>Bust Size Calculator</strong> - Find your perfect bra fit</li>
                    <li>3. <strong>Hair Growth</strong> - Track and predict hair length</li>
                    <li>4. <strong>Nail Growth</strong> - Monitor nail health progress</li>
                  </ol>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
