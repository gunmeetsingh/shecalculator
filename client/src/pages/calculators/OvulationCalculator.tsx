import { useState } from "react";
import SEO from "@/components/SEO";
import CalculatorForm from "@/components/CalculatorForm";
import { Card, CardContent } from "@/components/ui/card";
import { calculateOvulation } from "@/lib/calculations";
import { FormField } from "@/types/calculator";
import { format } from "date-fns";

const fields: FormField[] = [
  {
    name: "lastPeriodDate",
    label: "First Day of Last Period",
    type: "date",
    placeholder: "Select date",
    required: true,
    description: "Select the first day of your most recent menstrual period"
  },
  {
    name: "cycleLength",
    label: "Average Cycle Length",
    type: "number",
    placeholder: "Enter cycle length in days",
    min: 21,
    max: 35,
    required: true,
    description: "Average number of days between the start of one period and the start of the next (typically 28 days)"
  }
];

export default function OvulationCalculator() {
  const [result, setResult] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleCalculate = async (values: Record<string, any>) => {
    setIsLoading(true);
    
    try {
      const lastPeriodDate = new Date(values.lastPeriodDate);
      const ovulationResult = calculateOvulation(lastPeriodDate, values.cycleLength);
      
      setResult(ovulationResult);
    } catch (error) {
      console.error('Error calculating ovulation:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <SEO
        title="Ovulation Calculator - Track Your Fertile Window & Ovulation Date"
        description="Calculate your ovulation date and fertile window with our accurate ovulation calculator. Perfect for trying to conceive or natural family planning."
        keywords="ovulation calculator, fertile window calculator, ovulation predictor, fertility calendar, conception calculator"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Ovulation Calculator
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Track your fertility window and predict ovulation dates to optimize your chances of conception or for natural family planning.
            </p>
          </div>

          <CalculatorForm 
            fields={fields}
            onSubmit={handleCalculate}
            isLoading={isLoading}
          />

          {result && (
            <div className="mt-8 space-y-6">
              <Card className="bg-gradient-to-r from-primary-50 to-primary-100 dark:from-primary-900 dark:to-primary-800 border-0">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6 text-center">Your Fertility Calendar</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Ovulation Date</h4>
                      <p className="text-lg font-bold text-primary">{format(result.ovulationDate, 'MMM dd, yyyy')}</p>
                    </div>
                    
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Fertile Window</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {format(result.fertileWindow.start, 'MMM dd')} - {format(result.fertileWindow.end, 'MMM dd')}
                      </p>
                    </div>
                    
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Next Period</h4>
                      <p className="text-lg font-bold text-accent-500">{format(result.nextPeriodDate, 'MMM dd, yyyy')}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {result.recommendations && (
                <Card>
                  <CardContent className="p-6">
                    <h4 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">Tips for Tracking Ovulation</h4>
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
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Understanding Ovulation and Your Fertile Window</h2>
                
                <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">How Ovulation Works</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Ovulation typically occurs about 14 days before your next period, regardless of cycle length. During ovulation, a mature egg is released from the ovary and travels down the fallopian tube, where it can be fertilized for about 12-24 hours.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Your Fertile Window</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Your fertile window includes the 5 days before ovulation, ovulation day, and the day after. Sperm can live in the female reproductive tract for up to 5 days, which is why the fertile window extends beyond just the ovulation day.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Signs of Ovulation</h3>
                <ul className="text-gray-600 dark:text-gray-400 space-y-2">
                  <li>• Changes in cervical mucus (becomes clear and stretchy)</li>
                  <li>• Slight increase in basal body temperature</li>
                  <li>• Mild pelvic or abdominal pain (mittelschmerz)</li>
                  <li>• Breast tenderness</li>
                  <li>• Increased libido</li>
                  <li>• Light spotting</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
