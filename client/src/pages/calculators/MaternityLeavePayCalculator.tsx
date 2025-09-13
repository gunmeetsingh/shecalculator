import { useState } from "react";
import SEO from "@/components/SEO";
import CalculatorForm from "@/components/CalculatorForm";
import { Card, CardContent } from "@/components/ui/card";
import { calculateMaternityLeavePay } from "@/lib/calculations";
import { FormField } from "@/types/calculator";

const fields: FormField[] = [
  {
    name: "annualSalary",
    label: "Annual Salary",
    type: "number",
    placeholder: "Enter your annual salary",
    min: 1,
    step: 1000,
    required: true,
    description: "Your gross annual salary before taxes"
  },
  {
    name: "leaveWeeks",
    label: "Leave Duration (weeks)",
    type: "number",
    placeholder: "12",
    min: 1,
    max: 52,
    required: true,
    description: "How many weeks of maternity leave you plan to take"
  },
  {
    name: "employmentState",
    label: "Employment State",
    type: "select",
    options: [
      { value: "california", label: "California" },
      { value: "new york", label: "New York" },
      { value: "new jersey", label: "New Jersey" },
      { value: "rhode island", label: "Rhode Island" },
      { value: "other", label: "Other State" },
    ],
    required: true,
    description: "State where you are employed (affects benefit eligibility)"
  },
  {
    name: "hasEmployerBenefits",
    label: "Does your employer provide maternity benefits?",
    type: "select",
    options: [
      { value: "yes", label: "Yes" },
      { value: "no", label: "No" },
      { value: "unsure", label: "Not sure" },
    ],
    required: true
  },
  {
    name: "employerPayPercentage",
    label: "Employer Benefit Percentage (if known)",
    type: "number",
    placeholder: "50",
    min: 0,
    max: 100,
    required: false,
    description: "Percentage of salary your employer covers during leave"
  }
];

export default function MaternityLeavePayCalculator() {
  const [result, setResult] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleCalculate = async (values: Record<string, any>) => {
    setIsLoading(true);
    
    try {
      const maternityResult = calculateMaternityLeavePay(
        values.annualSalary,
        values.leaveWeeks,
        values.employmentState,
        values.hasEmployerBenefits === "yes",
        values.employerPayPercentage || 0
      );
      
      setResult(maternityResult);
    } catch (error) {
      console.error('Error calculating maternity leave pay:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <SEO
        title="Maternity Leave Pay Calculator for Women - Plan Your Benefits"
        description="Calculate your maternity leave benefits and expected income during pregnancy leave. Get personalized estimates for state benefits and employer coverage."
        keywords="maternity leave calculator, maternity pay, pregnancy benefits, state disability, family leave benefits"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Maternity Leave Pay Calculator
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Calculate your maternity leave benefits and expected income to plan financially for your pregnancy leave period.
            </p>
          </div>

          <CalculatorForm 
            fields={fields}
            onSubmit={handleCalculate}
            isLoading={isLoading}
          />

          {result && (
            <div className="mt-8 space-y-6">
              {/* Main Benefits Summary */}
              <Card className="bg-gradient-to-r from-emerald-50 to-green-100 dark:from-emerald-900 dark:to-green-800 border-0">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 text-center mb-6">
                    Your Maternity Leave Benefits Summary
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 text-center">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Total Leave Pay</h4>
                      <p className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">${result.totalLeavePay.toLocaleString()}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">For {result.weeklySalary && (result.totalLeavePay / result.weeklySalary).toFixed(0)} weeks</p>
                    </div>
                    
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 text-center">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Income Replacement</h4>
                      <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{result.replacementRate}%</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">of your regular salary</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Weekly Breakdown */}
              <Card>
                <CardContent className="p-8">
                  <h4 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-6">Weekly Benefit Breakdown</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center">
                      <h5 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Regular Weekly Pay</h5>
                      <p className="text-2xl font-bold text-gray-600 dark:text-gray-400">${result.weeklySalary.toLocaleString()}</p>
                    </div>
                    
                    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center">
                      <h5 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">State Benefits</h5>
                      <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">${result.stateWeeklyBenefit.toLocaleString()}</p>
                      {result.stateBenefitRate > 0 && (
                        <p className="text-sm text-gray-600 dark:text-gray-400">{result.stateBenefitRate}% of wages</p>
                      )}
                    </div>
                    
                    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center">
                      <h5 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Employer Benefits</h5>
                      <p className="text-2xl font-bold text-green-600 dark:text-green-400">${result.employerWeeklyBenefit.toLocaleString()}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Financial Gap Analysis */}
              {result.incomeGap > 0 && (
                <Card>
                  <CardContent className="p-8">
                    <h4 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">Financial Planning</h4>
                    <div className="bg-yellow-50 dark:bg-yellow-900 border border-yellow-200 dark:border-yellow-700 rounded-lg p-6">
                      <h5 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">Income Gap</h5>
                      <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400 mb-2">${result.incomeGap.toLocaleString()}</p>
                      <p className="text-sm text-yellow-700 dark:text-yellow-300">
                        This is the difference between your regular income and maternity benefits during your leave period.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Recommendations */}
              {result.recommendations && (
                <Card>
                  <CardContent className="p-6">
                    <h4 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">Recommendations</h4>
                    <ul className="space-y-2">
                      {result.recommendations.map((rec: string, index: number) => (
                        <li key={index} className="flex items-start">
                          <span className="text-emerald-500 mr-2 mt-1">•</span>
                          <span className="text-gray-600 dark:text-gray-400">{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}
            </div>
          )}

          <div className="mt-16 prose prose-lg max-w-none dark:prose-invert">
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Understanding Maternity Leave Benefits</h2>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">State Programs</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Several states offer paid family leave programs that provide income during maternity leave:
                    </p>
                    <ul className="text-gray-600 dark:text-gray-400 space-y-2">
                      <li><strong>California:</strong> State Disability Insurance (SDI) + Paid Family Leave (PFL)</li>
                      <li><strong>New York:</strong> Paid Family Leave provides up to 67% of wages</li>
                      <li><strong>New Jersey:</strong> Family Leave Insurance covers up to 85% of wages</li>
                      <li><strong>Rhode Island:</strong> Temporary Caregiver Insurance provides benefits</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Planning Tips</h3>
                    <ul className="text-gray-600 dark:text-gray-400 space-y-2">
                      <li>• Research your state's specific requirements and benefit amounts</li>
                      <li>• Check with your employer about additional maternity benefits</li>
                      <li>• Apply for state benefits 2-4 weeks before your leave starts</li>
                      <li>• Consider the tax implications of different benefit types</li>
                      <li>• Plan for any income gap with emergency savings</li>
                    </ul>
                  </div>
                </div>
                
                <div className="mt-8">
                  <div className="bg-blue-50 dark:bg-blue-900 border border-blue-200 dark:border-blue-700 rounded-lg p-4">
                    <p className="text-sm text-blue-800 dark:text-blue-200">
                      <strong>Note:</strong> This calculator provides estimates based on general state program rules. 
                      Actual benefits may vary based on your specific employment situation, contribution history, and state regulations. 
                      Always verify with your state's department of labor and your employer's HR department.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}