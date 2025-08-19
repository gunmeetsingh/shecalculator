import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import SEO from "@/components/SEO";
import { getCalculatorsByCategory } from "@/config/calculators";

export default function PeriodCycle() {
  const calculators = getCalculatorsByCategory("period-cycle");

  return (
    <>
      <SEO
        title="Period & Cycle Calculators - Track Your Menstrual Health"
        description="Monitor your menstrual cycle, track period patterns, calculate safe days, and manage PMS symptoms with our comprehensive period tracking tools."
        keywords="period tracker, menstrual cycle calculator, cycle length calculator, safe days calculator, PMS symptoms tracker"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Period & Cycle Calculators
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Take control of your menstrual health with our comprehensive period tracking and cycle analysis tools. Understand your body's patterns and manage your monthly cycle with confidence.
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
                  Understanding Your Menstrual Cycle
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Your menstrual cycle is a key indicator of your overall health. Tracking it helps you understand your body better.
                  </p>
                  <ul className="text-gray-600 dark:text-gray-400 space-y-2">
                    <li>• <strong>Cycle Length</strong> - Average cycle is 21-35 days</li>
                    <li>• <strong>Menstrual Phase</strong> - Typically lasts 3-7 days</li>
                    <li>• <strong>Follicular Phase</strong> - Prepares for ovulation</li>
                    <li>• <strong>Ovulation</strong> - Egg release, usually mid-cycle</li>
                    <li>• <strong>Luteal Phase</strong> - Prepares for possible pregnancy</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                  Benefits of Period Tracking
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Regular period tracking provides valuable insights into your reproductive health:
                  </p>
                  <ul className="text-gray-600 dark:text-gray-400 space-y-2">
                    <li>• Predict your next period with greater accuracy</li>
                    <li>• Identify irregular patterns that may need medical attention</li>
                    <li>• Plan activities around your cycle</li>
                    <li>• Manage PMS symptoms more effectively</li>
                    <li>• Support fertility planning or natural contraception</li>
                    <li>• Monitor the effects of lifestyle changes on your cycle</li>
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
