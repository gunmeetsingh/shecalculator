import SEO from "@/components/SEO";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Baby, Clock } from "lucide-react";

export default function ChildcareCostCalculator() {
  return (
    <div className="container mx-auto px-4 py-8">
      <SEO 
        title="Childcare Cost Calculator - Daycare & Babysitting Expenses | SheCalculator"
        description="Calculate monthly and annual childcare expenses including daycare, babysitting, and care services. Coming soon!"
        keywords="childcare cost calculator, daycare costs, babysitting expenses"
      />
      
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-violet-100 dark:bg-violet-900 text-violet-500 rounded-full mb-4">
            <Baby size={32} />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Childcare Cost Calculator
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Estimate monthly and annual childcare expenses to budget effectively for your family's needs.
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
                  Comprehensive Childcare Budget Planning
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Our childcare cost calculator will help you estimate expenses for different care options, 
                  compare costs, and plan your family budget effectively.
                </p>
                <div className="grid md:grid-cols-2 gap-4 text-left">
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100">Features will include:</h4>
                    <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                      <li>• Daycare cost estimates</li>
                      <li>• Nanny/babysitter rates</li>
                      <li>• After-school care costs</li>
                      <li>• Regional price variations</li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100">Budget planning:</h4>
                    <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                      <li>• Monthly vs annual costs</li>
                      <li>• Multiple children discounts</li>
                      <li>• Tax benefit calculations</li>
                      <li>• Cost comparison tools</li>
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