import { useState } from "react";
import SEO from "@/components/SEO";
import CalculatorForm from "@/components/CalculatorForm";
import { Card, CardContent } from "@/components/ui/card";
import { FormField } from "@/types/calculator";
import { format, subDays } from "date-fns";

const fields: FormField[] = [
  {
    name: "dueDate",
    label: "Due Date",
    type: "date",
    placeholder: "Select your due date",
    required: true,
    description: "Enter your estimated due date from your doctor or ultrasound"
  },
  {
    name: "cycleLength",
    label: "Average Cycle Length",
    type: "number",
    placeholder: "Enter cycle length in days",
    min: 21,
    max: 35,
    required: false,
    description: "Optional: Your average menstrual cycle length (default: 28 days)"
  }
];

const calculateConceptionDate = (dueDate: Date, cycleLength: number = 28) => {
  // Subtract 280 days (40 weeks) from due date to get LMP
  const lmpDate = subDays(dueDate, 280);
  
  // Conception typically occurs around ovulation (14 days before next period)
  const conceptionDate = subDays(dueDate, 266); // 280 - 14 days
  
  // Fertile window (5 days before ovulation + ovulation day + 1 day after)
  const fertileStart = subDays(conceptionDate, 5);
  const fertileEnd = subDays(dueDate, 265);

  return {
    conceptionDate,
    lmpDate,
    fertileWindow: { start: fertileStart, end: fertileEnd },
    gestationalAge: Math.floor((new Date().getTime() - lmpDate.getTime()) / (1000 * 60 * 60 * 24 * 7)),
    fetalAge: Math.floor((new Date().getTime() - conceptionDate.getTime()) / (1000 * 60 * 60 * 24 * 7)),
    recommendations: [
      'Conception typically occurs during the fertile window around ovulation',
      'The exact date of conception is difficult to pinpoint precisely',
      'Early pregnancy dating by ultrasound is more accurate than LMP dating',
      'Consult your healthcare provider for accurate pregnancy dating'
    ]
  };
};

export default function ConceptionCalculator() {
  const [result, setResult] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleCalculate = async (values: Record<string, any>) => {
    setIsLoading(true);
    
    try {
      const dueDate = new Date(values.dueDate);
      const cycleLength = values.cycleLength || 28;
      const conceptionResult = calculateConceptionDate(dueDate, cycleLength);
      
      setResult(conceptionResult);
    } catch (error) {
      console.error('Error calculating conception date:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <SEO
        title="Conception Date Calculator - Estimate When Conception Occurred"
        description="Calculate when conception likely occurred based on your due date. Estimate the fertile window and understand pregnancy dating for family planning."
        keywords="conception calculator, conception date, pregnancy dating, fertile window, ovulation date, pregnancy timeline"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Conception Date Calculator
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Estimate when conception occurred based on your due date. Calculate your fertile window and understand the timing of your pregnancy.
            </p>
          </div>

          <CalculatorForm 
            fields={fields}
            onSubmit={handleCalculate}
            isLoading={isLoading}
          />

          {result && (
            <div className="mt-8 space-y-6">
              <Card className="bg-gradient-to-r from-pink-50 to-rose-100 dark:from-pink-900 dark:to-rose-800 border-0">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6 text-center">Estimated Conception Timeline</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 text-center">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Most Likely Conception Date</h4>
                      <p className="text-2xl font-bold text-pink-600 dark:text-pink-400">
                        {format(result.conceptionDate, 'MMM dd, yyyy')}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                        {format(result.conceptionDate, 'EEEE')}
                      </p>
                    </div>
                    
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 text-center">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Last Menstrual Period</h4>
                      <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                        {format(result.lmpDate, 'MMM dd, yyyy')}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                        First day of last period
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 bg-white dark:bg-gray-800 rounded-lg p-6">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-4 text-center">Fertile Window</h4>
                    <p className="text-center text-gray-600 dark:text-gray-400 mb-2">
                      Conception most likely occurred between:
                    </p>
                    <p className="text-lg font-bold text-center text-accent-500">
                      {format(result.fertileWindow.start, 'MMM dd')} - {format(result.fertileWindow.end, 'MMM dd, yyyy')}
                    </p>
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-6">
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center">
                      <h5 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Gestational Age</h5>
                      <p className="text-xl font-bold text-blue-600 dark:text-blue-400">{result.gestationalAge} weeks</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">From LMP</p>
                    </div>
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center">
                      <h5 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Fetal Age</h5>
                      <p className="text-xl font-bold text-green-600 dark:text-green-400">{result.fetalAge} weeks</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">From conception</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Recommendations */}
              {result.recommendations && (
                <Card>
                  <CardContent className="p-6">
                    <h4 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">Important Notes</h4>
                    <ul className="space-y-2">
                      {result.recommendations.map((rec: string, index: number) => (
                        <li key={index} className="flex items-start">
                          <span className="text-blue-500 mr-2 mt-1">•</span>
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
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Understanding Conception Timing</h2>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">The Conception Process</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Conception is a complex process that occurs when a sperm successfully fertilizes an egg. This typically happens:
                    </p>
                    <ul className="text-gray-600 dark:text-gray-400 space-y-2">
                      <li>• In the fallopian tube, usually within 24 hours of ovulation</li>
                      <li>• During a woman's fertile window (5-6 days per cycle)</li>
                      <li>• When sperm and egg meet under optimal conditions</li>
                      <li>• About 14 days before the next expected period</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Factors Affecting Conception Dating</h3>
                    <ul className="text-gray-600 dark:text-gray-400 space-y-2">
                      <li>• <strong>Irregular cycles:</strong> Make dating less precise</li>
                      <li>• <strong>Cycle length variations:</strong> Affect ovulation timing</li>
                      <li>• <strong>Sperm survival:</strong> Can live up to 5 days in reproductive tract</li>
                      <li>• <strong>Multiple ovulations:</strong> Rare but possible</li>
                      <li>• <strong>Implantation timing:</strong> Occurs 6-12 days after conception</li>
                    </ul>
                  </div>
                </div>
                
                <div className="mt-8">
                  <div className="bg-yellow-50 dark:bg-yellow-900 border border-yellow-200 dark:border-yellow-700 rounded-lg p-6">
                    <h4 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">Important Disclaimer</h4>
                    <p className="text-yellow-800 dark:text-yellow-200 text-sm">
                      Conception date estimates are approximations based on average cycle patterns. The exact date of conception is difficult to determine without assisted reproductive technology records. For the most accurate pregnancy dating, consult your healthcare provider and consider early ultrasound dating.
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
