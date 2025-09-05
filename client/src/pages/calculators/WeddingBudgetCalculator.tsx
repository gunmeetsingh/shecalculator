import SEO from "@/components/SEO";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, Clock } from "lucide-react";

export default function WeddingBudgetCalculator() {
  return (
    <div className="container mx-auto px-4 py-8">
      <SEO 
        title="Wedding Budget Calculator - Plan Your Dream Wedding | SheCalculator"
        description="Plan your wedding expenses and budget allocation with our comprehensive wedding calculator. Coming soon!"
        keywords="wedding budget calculator, wedding planning, marriage costs"
      />
      
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-pink-100 dark:bg-pink-900 text-pink-500 rounded-full mb-4">
            <Heart size={32} />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Wedding Budget Calculator
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Plan your dream wedding with smart budget allocation and expense tracking for your special day.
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
                  Complete Wedding Financial Planning
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Our wedding budget calculator will help you allocate funds across all wedding categories, 
                  track expenses, and ensure your dream wedding stays within budget.
                </p>
                <div className="grid md:grid-cols-2 gap-4 text-left">
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100">Features will include:</h4>
                    <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                      <li>• Category budget allocation</li>
                      <li>• Expense tracking</li>
                      <li>• Vendor cost comparison</li>
                      <li>• Timeline-based planning</li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100">Smart planning tools:</h4>
                    <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                      <li>• Regional cost averages</li>
                      <li>• Guest count optimization</li>
                      <li>• Savings goal tracking</li>
                      <li>• Priority-based budgeting</li>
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