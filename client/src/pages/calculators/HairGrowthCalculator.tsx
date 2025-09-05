import SEO from "@/components/SEO";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Scissors, Clock } from "lucide-react";

export default function HairGrowthCalculator() {
  return (
    <div className="container mx-auto px-4 py-8">
      <SEO 
        title="Hair Growth Calculator - Track Hair Length Progress | SheCalculator"
        description="Track and predict your hair growth progress with our comprehensive hair growth calculator. Coming soon!"
        keywords="hair growth calculator, hair length prediction, hair growth rate"
      />
      
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 dark:bg-amber-900 text-amber-500 rounded-full mb-4">
            <Scissors size={32} />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Hair Growth Calculator
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Track and predict your hair growth progress with personalized calculations and growth rate analysis.
          </p>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <Clock className="text-primary" size={24} />
              Coming Soon
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-12">
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-8 mb-6">
                <h3 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-gray-100">
                  Personalized Hair Growth Tracking
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Our hair growth calculator will help you track your hair's progress, predict future length, 
                  and optimize your hair care routine for healthier, longer hair.
                </p>
                <div className="grid md:grid-cols-2 gap-4 text-left">
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100">Features will include:</h4>
                    <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                      <li>• Growth rate calculation</li>
                      <li>• Length predictions</li>
                      <li>• Progress photo tracking</li>
                      <li>• Growth milestone alerts</li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100">Care insights:</h4>
                    <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                      <li>• Seasonal growth patterns</li>
                      <li>• Nutritional impact analysis</li>
                      <li>• Care routine optimization</li>
                      <li>• Health factor considerations</li>
                    </ul>
                  </div>
                </div>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-500">
                This calculator is currently under development. Check back soon for the full experience!
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}