import SEO from "@/components/SEO";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, Clock } from "lucide-react";

export default function MaternityLeavePayCalculator() {
  return (
    <div className="container mx-auto px-4 py-8">
      <SEO 
        title="Maternity Leave Pay Calculator - Benefits & Income | SheCalculator"
        description="Calculate your maternity leave benefits and expected income during pregnancy leave. Coming soon!"
        keywords="maternity leave calculator, maternity pay, pregnancy benefits"
      />
      
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 dark:bg-emerald-900 text-emerald-500 rounded-full mb-4">
            <DollarSign size={32} />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Maternity Leave Pay Calculator
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Calculate your maternity leave benefits, expected income, and plan financially for your pregnancy leave.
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
                  Comprehensive Maternity Benefits Planning
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Our maternity leave pay calculator will help you understand your benefits, calculate expected income, 
                  and plan your finances during your pregnancy leave period.
                </p>
                <div className="grid md:grid-cols-2 gap-4 text-left">
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100">Features will include:</h4>
                    <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                      <li>• Benefit amount calculations</li>
                      <li>• Leave duration planning</li>
                      <li>• State-specific guidelines</li>
                      <li>• Tax implications</li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100">Financial planning:</h4>
                    <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                      <li>• Income replacement ratios</li>
                      <li>• Budget adjustments</li>
                      <li>• Savings recommendations</li>
                      <li>• Return-to-work planning</li>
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