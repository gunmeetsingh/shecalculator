import { useState } from "react";
import SEO from "@/components/SEO";
import CalculatorForm from "@/components/CalculatorForm";
import { Card, CardContent } from "@/components/ui/card";
import { calculateDueDate } from "@/lib/calculations";
import { FormField } from "@/types/calculator";
import { format, addWeeks } from "date-fns";

const fields: FormField[] = [
  {
    name: "lastPeriodDate",
    label: "First Day of Last Period",
    type: "date",
    placeholder: "Select date",
    required: true,
    description: "Select the first day of your last menstrual period (LMP)"
  },
  {
    name: "cycleLength",
    label: "Average Cycle Length",
    type: "number",
    placeholder: "Enter cycle length in days",
    min: 21,
    max: 35,
    required: false,
    description: "Optional: Average length of your menstrual cycle (default: 28 days)"
  }
];

export default function DueDateCalculator() {
  const [result, setResult] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleCalculate = async (values: Record<string, any>) => {
    setIsLoading(true);
    
    try {
      const lastPeriodDate = new Date(values.lastPeriodDate);
      const dueDateResult = calculateDueDate(lastPeriodDate);
      
      setResult(dueDateResult);
    } catch (error) {
      console.error('Error calculating due date:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <SEO
        title="Pregnancy Due Date Calculator - Calculate Your Baby's Due Date"
        description="Calculate your pregnancy due date and track your baby's development week by week. Get accurate pregnancy timeline with milestones and important dates."
        keywords="due date calculator, pregnancy calculator, baby due date, pregnancy timeline, pregnancy weeks, pregnancy milestones"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Pregnancy Due Date Calculator
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Calculate your baby's due date and track your pregnancy journey with week-by-week milestones and important pregnancy dates.
            </p>
          </div>

          <CalculatorForm 
            fields={fields}
            onSubmit={handleCalculate}
            isLoading={isLoading}
          />

          {result && (
            <div className="mt-8 space-y-6">
              <Card className="bg-gradient-to-r from-purple-50 to-pink-100 dark:from-purple-900 dark:to-pink-800 border-0">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6 text-center">Your Pregnancy Timeline</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center mb-8">
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Due Date</h4>
                      <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                        {format(result.dueDate, 'MMM dd, yyyy')}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                        {format(result.dueDate, 'EEEE')}
                      </p>
                    </div>
                    
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Current Week</h4>
                      <p className="text-2xl font-bold text-primary">Week {result.currentWeek}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                        of 40 weeks
                      </p>
                    </div>
                    
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Trimester</h4>
                      <p className="text-2xl font-bold text-accent-500">
                        {result.trimester === 1 ? '1st' : result.trimester === 2 ? '2nd' : '3rd'}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                        Trimester
                      </p>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-600 dark:text-gray-400">Pregnancy Progress</span>
                      <span className="text-gray-900 dark:text-gray-100 font-semibold">{Math.round((result.currentWeek / 40) * 100)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                      <div 
                        className="bg-primary h-3 rounded-full transition-all duration-500"
                        style={{ width: `${Math.min((result.currentWeek / 40) * 100, 100)}%` }}
                      ></div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Milestones */}
              <Card>
                <CardContent className="p-8">
                  <h4 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-6">Pregnancy Milestones</h4>
                  <div className="space-y-4">
                    {result.milestones.map((milestone: any, index: number) => {
                      const milestoneDate = addWeeks(new Date(result.dueDate), milestone.week - 40);
                      const isPassed = result.currentWeek > milestone.week;
                      const isCurrent = result.currentWeek === milestone.week;
                      
                      return (
                        <div 
                          key={index}
                          className={`flex items-center p-4 rounded-lg transition-colors ${
                            isCurrent 
                              ? 'bg-primary-50 dark:bg-primary-900 border border-primary-200 dark:border-primary-700' 
                              : isPassed 
                                ? 'bg-green-50 dark:bg-green-900'
                                : 'bg-gray-50 dark:bg-gray-800'
                          }`}
                        >
                          <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center mr-4 ${
                            isCurrent 
                              ? 'bg-primary text-white' 
                              : isPassed 
                                ? 'bg-green-500 text-white'
                                : 'bg-gray-300 dark:bg-gray-600 text-gray-600 dark:text-gray-300'
                          }`}>
                            {milestone.week}
                          </div>
                          <div className="flex-1">
                            <p className="font-semibold text-gray-900 dark:text-gray-100">
                              Week {milestone.week} - {format(milestoneDate, 'MMM dd')}
                            </p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{milestone.description}</p>
                          </div>
                          {isPassed && (
                            <div className="text-green-500">✓</div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Recommendations */}
              {result.recommendations && (
                <Card>
                  <CardContent className="p-6">
                    <h4 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">Pregnancy Care Recommendations</h4>
                    <ul className="space-y-2">
                      {result.recommendations.map((rec: string, index: number) => (
                        <li key={index} className="flex items-start">
                          <span className="text-green-500 mr-2 mt-1">•</span>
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
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Understanding Pregnancy Dating</h2>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">How Due Dates Are Calculated</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Pregnancy due dates are calculated using Naegele's rule, which assumes a 280-day (40-week) pregnancy from the first day of your last menstrual period (LMP). This method assumes:
                    </p>
                    <ul className="text-gray-600 dark:text-gray-400 space-y-2">
                      <li>• A 28-day menstrual cycle</li>
                      <li>• Ovulation occurred on day 14 of your cycle</li>
                      <li>• Conception happened within 24 hours of ovulation</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Accuracy of Due Dates</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Only about 5% of babies are born on their actual due date. Most babies are born within 2 weeks before or after the estimated due date:
                    </p>
                    <ul className="text-gray-600 dark:text-gray-400 space-y-2">
                      <li>• 70% of babies are born within 10 days of due date</li>
                      <li>• 90% are born within 2 weeks of due date</li>
                      <li>• First babies tend to arrive slightly later</li>
                      <li>• Ultrasound dating in early pregnancy is most accurate</li>
                    </ul>
                  </div>
                </div>
                
                <div className="mt-8">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Pregnancy Trimesters</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">First Trimester</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Weeks 1-12</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                        Major organ development, morning sickness, fatigue common
                      </p>
                    </div>
                    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Second Trimester</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Weeks 13-26</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                        "Golden period" with increased energy, anatomy scan
                      </p>
                    </div>
                    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Third Trimester</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Weeks 27-40</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                        Rapid growth, preparation for birth, increased discomfort
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 bg-blue-50 dark:bg-blue-900 border border-blue-200 dark:border-blue-700 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-blue-800 dark:text-blue-200 mb-4">Important Pregnancy Care</h3>
                  <ul className="text-blue-800 dark:text-blue-200 space-y-2">
                    <li>• Schedule your first prenatal appointment by 8 weeks</li>
                    <li>• Start taking prenatal vitamins with folic acid</li>
                    <li>• Avoid alcohol, smoking, and certain medications</li>
                    <li>• Maintain a healthy diet and stay hydrated</li>
                    <li>• Get adequate rest and gentle exercise as approved by your doctor</li>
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
