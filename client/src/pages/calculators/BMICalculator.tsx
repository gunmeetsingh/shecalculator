import { useState } from "react";
import SEO from "@/components/SEO";
import CalculatorForm from "@/components/CalculatorForm";
import CalculatorResultDisplay from "@/components/CalculatorResult";
import { Card, CardContent } from "@/components/ui/card";
import { calculateBMI } from "@/lib/calculations";
import { FormField } from "@/types/calculator";

const fields: FormField[] = [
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
      { value: "ft", label: "Feet (ft)" },
    ],
    required: true
  },
  {
    name: "weight",
    label: "Weight",
    type: "number",
    placeholder: "Enter your weight",
    min: 1,
    step: 0.1,
    required: true
  },
  {
    name: "weightUnit",
    label: "Weight Unit",
    type: "select",
    options: [
      { value: "kg", label: "Kilograms (kg)" },
      { value: "lbs", label: "Pounds (lbs)" },
    ],
    required: true
  },
  {
    name: "age",
    label: "Age (Optional)",
    type: "number",
    placeholder: "Enter your age",
    min: 1,
    max: 120
  }
];

export default function BMICalculator() {
  const [result, setResult] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleCalculate = async (values: Record<string, any>) => {
    setIsLoading(true);
    
    try {
      const bmiResult = calculateBMI(
        values.weight,
        values.height,
        values.weightUnit,
        values.heightUnit
      );
      
      setResult({
        value: bmiResult.bmi,
        unit: "",
        category: bmiResult.category,
        interpretation: `A BMI of ${bmiResult.bmi} indicates ${bmiResult.category.toLowerCase()} weight status.`,
        recommendations: bmiResult.recommendations
      });
    } catch (error) {
      console.error('Error calculating BMI:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <SEO
        title="BMI Calculator for Women - Body Mass Index Calculator"
        description="Calculate your BMI (Body Mass Index) with our women-specific BMI calculator. Get personalized results, healthy weight ranges, and expert recommendations for women's health."
        keywords="BMI calculator women, body mass index calculator, healthy weight women, BMI for women, weight status calculator"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              BMI Calculator for Women
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Calculate your Body Mass Index with insights tailored specifically for women's health and body composition.
            </p>
          </div>

          {/* Calculator */}
          <CalculatorForm 
            fields={fields}
            onSubmit={handleCalculate}
            isLoading={isLoading}
          />

          {/* Results */}
          {result && (
            <div className="mt-8">
              <CalculatorResultDisplay result={result} title="Your BMI" />
            </div>
          )}

          {/* SEO Content */}
          <div className="mt-16 prose prose-lg max-w-none dark:prose-invert">
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Understanding BMI for Women</h2>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">What is BMI?</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Body Mass Index (BMI) is a screening tool that uses your height and weight to estimate if you're in a healthy weight range. While BMI doesn't directly measure body fat, it provides a useful starting point for assessing weight status in most adults.
                    </p>
                    
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">BMI Categories</h3>
                    <ul className="text-gray-600 dark:text-gray-400 space-y-2">
                      <li><strong>Underweight:</strong> BMI less than 18.5</li>
                      <li><strong>Normal weight:</strong> BMI 18.5-24.9</li>
                      <li><strong>Overweight:</strong> BMI 25-29.9</li>
                      <li><strong>Obese:</strong> BMI 30 and above</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">BMI Considerations for Women</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Women's bodies naturally carry more fat than men's, particularly around the hips and thighs. This is healthy and normal. BMI doesn't account for:
                    </p>
                    <ul className="text-gray-600 dark:text-gray-400 space-y-2">
                      <li>• Muscle mass vs. fat mass</li>
                      <li>• Bone density differences</li>
                      <li>• Hormonal fluctuations</li>
                      <li>• Pregnancy and breastfeeding</li>
                      <li>• Age-related changes</li>
                    </ul>
                    
                    <div className="bg-yellow-50 dark:bg-yellow-900 border border-yellow-200 dark:border-yellow-700 rounded-lg p-4 mt-4">
                      <p className="text-sm text-yellow-800 dark:text-yellow-200">
                        <strong>Important:</strong> BMI is just one indicator of health. Always consult healthcare professionals for comprehensive health assessments, especially if you have concerns about your weight or health.
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-8">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Healthy Weight Management for Women</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Maintaining a healthy weight involves more than just the number on the scale. Focus on:
                  </p>
                  <ul className="text-gray-600 dark:text-gray-400 space-y-2">
                    <li>• Eating a balanced diet rich in nutrients</li>
                    <li>• Regular physical activity including strength training</li>
                    <li>• Getting adequate sleep (7-9 hours per night)</li>
                    <li>• Managing stress levels</li>
                    <li>• Staying hydrated</li>
                    <li>• Regular health check-ups</li>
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
