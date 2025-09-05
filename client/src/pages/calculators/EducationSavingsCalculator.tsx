import SEO from "@/components/SEO";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap, Clock } from "lucide-react";

export default function EducationSavingsCalculator() {
  return (
    <div className="container mx-auto px-4 py-8">
      <SEO 
        title="Education Savings Calculator - College Planning | SheCalculator"
        description="Plan and save for your child's education expenses with our comprehensive savings calculator. Coming soon!"
        keywords="education savings calculator, college savings, 529 plan calculator"
      />
      
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-100 dark:bg-teal-900 text-teal-500 rounded-full mb-4">
            <GraduationCap size={32} />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Education Savings Calculator
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Plan and save strategically for your child's education expenses with personalized savings projections.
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
                  Strategic Education Investment Planning
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Our education savings calculator will help you plan for rising education costs, 
                  optimize your savings strategy, and ensure your child's educational future is secure.
                </p>
                <div className="grid md:grid-cols-2 gap-4 text-left">
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100">Features will include:</h4>
                    <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                      <li>• Future cost projections</li>
                      <li>• 529 plan optimization</li>
                      <li>• Monthly savings targets</li>
                      <li>• Investment growth modeling</li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100">Smart planning:</h4>
                    <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                      <li>• Inflation adjustments</li>
                      <li>• Tax advantage analysis</li>
                      <li>• Multiple children planning</li>
                      <li>• Scholarship considerations</li>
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