import { useState } from "react";
import SEO from "@/components/SEO";
import CalculatorForm from "@/components/CalculatorForm";
import CalculatorResultDisplay from "@/components/CalculatorResult";
import { Card, CardContent } from "@/components/ui/card";
import { calculateBodyFat } from "@/lib/calculations";
import { FormField } from "@/types/calculator";

const fields: FormField[] = [
  {
    name: "gender",
    label: "Gender",
    type: "select",
    options: [
      { value: "female", label: "Female" },
      { value: "male", label: "Male" },
    ],
    required: true
  },
  {
    name: "height",
    label: "Height",
    type: "number",
    placeholder: "Enter your height",
    min: 1,
    step: 0.1,
    required: true
  },
  {
    name: "heightUnit",
    label: "Height Unit",
    type: "select",
    options: [
      { value: "cm", label: "Centimeters (cm)" },
      { value: "in", label: "Inches (in)" },
    ],
    required: true
  },
  {
    name: "waist",
    label: "Waist Circumference",
    type: "number",
    placeholder: "Measure at narrowest point",
    min: 1,
    step: 0.1,
    required: true,
    description: "Measure at the narrowest point of your waist"
  },
  {
    name: "neck",
    label: "Neck Circumference",
    type: "number",
    placeholder: "Measure below Adam's apple",
    min: 1,
    step: 0.1,
    required: true,
    description: "Measure just below the Adam's apple"
  },
  {
    name: "hip",
    label: "Hip Circumference (Women Only)",
    type: "number",
    placeholder: "Measure at widest point",
    min: 1,
    step: 0.1,
    description: "For women: measure at the widest point of hips"
  }
];

export default function BodyFatCalculator() {
  const [result, setResult] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleCalculate = async (values: Record<string, any>) => {
    setIsLoading(true);
    
    try {
      const bodyFatResult = calculateBodyFat(
        values.gender,
        values.waist,
        values.neck,
        values.hip || 0,
        values.height,
        values.heightUnit
      );
      
      setResult({
        value: bodyFatResult.bodyFatPercentage,
        unit: "%",
        category: bodyFatResult.category,
        interpretation: `Your body fat percentage of ${bodyFatResult.bodyFatPercentage}% falls into the ${bodyFatResult.category.toLowerCase()} category.`,
        recommendations: bodyFatResult.recommendations
      });
    } catch (error) {
      console.error('Error calculating body fat:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <SEO
        title="Body Fat Calculator - Estimate Your Body Fat Percentage"
        description="Calculate your body fat percentage using the US Navy method. Get accurate body composition estimates with measurements for men and women."
        keywords="body fat calculator, body composition calculator, body fat percentage, US Navy method, lean body mass"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Body Fat Calculator
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Estimate your body fat percentage using the US Navy circumference method. This calculator provides insights into your body composition.
            </p>
          </div>

          <CalculatorForm 
            fields={fields}
            onSubmit={handleCalculate}
            isLoading={isLoading}
          />

          {result && (
            <div className="mt-8">
              <CalculatorResultDisplay result={result} title="Your Body Fat Percentage" />
            </div>
          )}

          <div className="mt-16 prose prose-lg max-w-none dark:prose-invert">
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Understanding Body Fat Percentage</h2>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Why Body Fat Matters</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Body fat percentage is a better indicator of fitness and health than weight alone. It shows the proportion of your body that's composed of fat versus lean tissue (muscle, bone, organs).
                    </p>
                    
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Women's Body Fat Categories</h3>
                    <ul className="text-gray-600 dark:text-gray-400 space-y-2">
                      <li><strong>Essential Fat:</strong> 10-13% (minimum for basic physiological functions)</li>
                      <li><strong>Athletic:</strong> 14-20% (typical for female athletes)</li>
                      <li><strong>Fitness:</strong> 21-24% (fit, healthy range)</li>
                      <li><strong>Average:</strong> 25-31% (typical for average population)</li>
                      <li><strong>Obese:</strong> 32%+ (associated with health risks)</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Measurement Tips</h3>
                    <ul className="text-gray-600 dark:text-gray-400 space-y-2 mb-4">
                      <li>• Measure on bare skin for accuracy</li>
                      <li>• Use a flexible measuring tape</li>
                      <li>• Measure in the same conditions each time</li>
                      <li>• Take measurements at the same time of day</li>
                      <li>• Don't pull the tape too tight</li>
                    </ul>
                    
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">About the US Navy Method</h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      This calculator uses the US Navy circumference method, which is widely used and reasonably accurate. It estimates body fat based on the relationship between body circumferences and body density.
                    </p>
                  </div>
                </div>
                
                <div className="mt-8">
                  <div className="bg-yellow-50 dark:bg-yellow-900 border border-yellow-200 dark:border-yellow-700 rounded-lg p-4">
                    <p className="text-sm text-yellow-800 dark:text-yellow-200">
                      <strong>Note:</strong> This method provides an estimate. For the most accurate body composition analysis, consider DEXA scans, hydrostatic weighing, or other professional methods.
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
