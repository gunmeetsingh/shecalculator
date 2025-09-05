import SEO from "@/components/SEO";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Ruler, Clock } from "lucide-react";

export default function WaistHipRatioCalculator() {
  return (
    <div className="container mx-auto px-4 py-8">
      <SEO 
        title="Waist-to-Hip Ratio Calculator - Body Fat Distribution | SheCalculator"
        description="Calculate your waist-to-hip ratio to assess body fat distribution and health risks. Coming soon!"
        keywords="waist hip ratio calculator, body fat distribution, health assessment"
      />
      
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-pink-100 dark:bg-pink-900 text-pink-500 rounded-full mb-4">
            <Ruler size={32} />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Waist-to-Hip Ratio Calculator
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Assess your body fat distribution and understand your health risks with precise waist-to-hip ratio calculations.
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
                  Body Composition Analysis
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Our waist-to-hip ratio calculator will help you understand your body fat distribution pattern, 
                  assess health risks, and track changes in your body composition over time.
                </p>
                <div className="grid md:grid-cols-2 gap-4 text-left">
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100">Features will include:</h4>
                    <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                      <li>• Precise ratio calculation</li>
                      <li>• Health risk assessment</li>
                      <li>• Body shape analysis</li>
                      <li>• Progress tracking</li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100">Health insights:</h4>
                    <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                      <li>• Cardiovascular risk indicators</li>
                      <li>• Metabolic health markers</li>
                      <li>• Women-specific guidelines</li>
                      <li>• Improvement recommendations</li>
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