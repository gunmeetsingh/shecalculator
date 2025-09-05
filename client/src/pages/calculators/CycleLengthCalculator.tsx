import SEO from "@/components/SEO";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CalendarDays, Clock } from "lucide-react";

export default function CycleLengthCalculator() {
  return (
    <div className="container mx-auto px-4 py-8">
      <SEO 
        title="Cycle Length Calculator - Average Menstrual Cycle | SheCalculator"
        description="Calculate your average menstrual cycle length and track patterns over time. Coming soon!"
        keywords="cycle length calculator, menstrual cycle length, period length"
      />
      
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-rose-100 dark:bg-rose-900 text-rose-500 rounded-full mb-4">
            <CalendarDays size={32} />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Cycle Length Calculator
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Calculate your average menstrual cycle length and identify patterns in your reproductive health.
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
                  Precise Cycle Analysis
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Our cycle length calculator will help you determine your average cycle length, identify irregularities, 
                  and understand your unique menstrual patterns for better health monitoring.
                </p>
                <div className="grid md:grid-cols-2 gap-4 text-left">
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100">Features will include:</h4>
                    <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                      <li>• Average cycle calculation</li>
                      <li>• Cycle variation analysis</li>
                      <li>• Trend identification</li>
                      <li>• Normal range comparison</li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100">Health insights:</h4>
                    <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                      <li>• Regularity assessment</li>
                      <li>• Pattern recognition</li>
                      <li>• Health recommendations</li>
                      <li>• When to consult a doctor</li>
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