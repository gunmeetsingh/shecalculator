import { useState } from "react";
import SEO from "@/components/SEO";
import CalculatorForm from "@/components/CalculatorForm";
import { Card, CardContent } from "@/components/ui/card";
import { calculateBMR } from "@/lib/calculations";
import { FormField } from "@/types/calculator";

const fields: FormField[] = [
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
    name: "age",
    label: "Age",
    type: "number",
    placeholder: "Enter your age",
    min: 1,
    max: 120,
    required: true
  },
  {
    name: "gender",
    label: "Gender",
    type: "select",
    options: [
      { value: "female", label: "Female" },
      { value: "male", label: "Male" },
    ],
    required: true
  }
];

export default function BMRCalculator() {
  const [result, setResult] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleCalculate = async (values: Record<string, any>) => {
    setIsLoading(true);
    
    try {
      const bmrResult = calculateBMR(
        values.weight,
        values.height,
        values.age,
        values.gender,
        values.weightUnit,
        values.heightUnit
      );
      
      setResult(bmrResult);
    } catch (error) {
      console.error('Error calculating BMR:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <SEO
        title="BMR Calculator for Women - Basal Metabolic Rate Calculator"
        description="Calculate your BMR (Basal Metabolic Rate) and TDEE with our specialized calculator for women. Determine your daily calorie needs for weight management and health goals."
        keywords="BMR calculator women, basal metabolic rate, metabolism calculator, TDEE calculator, calorie needs women"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              BMR Calculator for Women
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Calculate your Basal Metabolic Rate and Total Daily Energy Expenditure to understand your calorie needs.
            </p>
          </div>

          <CalculatorForm 
            fields={fields}
            onSubmit={handleCalculate}
            isLoading={isLoading}
          />

          {result && (
            <div className="mt-8 space-y-6">
              <Card className="bg-gradient-to-r from-orange-50 to-orange-100 dark:from-orange-900 dark:to-orange-800 border-0">
                <CardContent className="p-8 text-center">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                    Your BMR: <span className="text-orange-600 dark:text-orange-400">{result.bmr} calories/day</span>
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    This is the number of calories your body burns at rest
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-8">
                  <h4 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                    Total Daily Energy Expenditure (TDEE)
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <span className="text-gray-600 dark:text-gray-400">Sedentary:</span>
                        <span className="font-semibold text-gray-900 dark:text-gray-100">{result.tdeeValues.sedentary} cal</span>
                      </div>
                      <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <span className="text-gray-600 dark:text-gray-400">Lightly Active:</span>
                        <span className="font-semibold text-gray-900 dark:text-gray-100">{result.tdeeValues.lightlyActive} cal</span>
                      </div>
                      <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <span className="text-gray-600 dark:text-gray-400">Moderately Active:</span>
                        <span className="font-semibold text-gray-900 dark:text-gray-100">{result.tdeeValues.moderatelyActive} cal</span>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <span className="text-gray-600 dark:text-gray-400">Very Active:</span>
                        <span className="font-semibold text-gray-900 dark:text-gray-100">{result.tdeeValues.veryActive} cal</span>
                      </div>
                      <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <span className="text-gray-600 dark:text-gray-400">Extra Active:</span>
                        <span className="font-semibold text-gray-900 dark:text-gray-100">{result.tdeeValues.extraActive} cal</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {result.recommendations && (
                <Card>
                  <CardContent className="p-6">
                    <h4 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">Recommendations</h4>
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
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Understanding BMR and TDEE for Women</h2>
                
                <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">What is Basal Metabolic Rate (BMR)?</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  BMR represents the minimum number of calories your body needs to maintain basic physiological functions like breathing, circulation, and cell production while at complete rest. For women, BMR typically accounts for 60-70% of total daily calorie expenditure.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Factors Affecting Women's BMR</h3>
                <ul className="text-gray-600 dark:text-gray-400 space-y-2 mb-6">
                  <li>• <strong>Age:</strong> BMR decreases by about 2-3% per decade after age 30</li>
                  <li>• <strong>Muscle mass:</strong> More muscle tissue burns more calories at rest</li>
                  <li>• <strong>Hormones:</strong> Thyroid hormones, estrogen, and progesterone affect metabolism</li>
                  <li>• <strong>Menstrual cycle:</strong> BMR can fluctuate throughout the cycle</li>
                  <li>• <strong>Pregnancy and breastfeeding:</strong> Significantly increase calorie needs</li>
                  <li>• <strong>Genetics:</strong> Some women naturally have faster or slower metabolisms</li>
                </ul>

                <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">How to Use Your TDEE</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Total Daily Energy Expenditure (TDEE) includes your BMR plus calories burned through activity:
                </p>
                <ul className="text-gray-600 dark:text-gray-400 space-y-2">
                  <li>• <strong>For weight maintenance:</strong> Eat roughly your TDEE in calories</li>
                  <li>• <strong>For weight loss:</strong> Create a deficit of 500-750 calories per day</li>
                  <li>• <strong>For weight gain:</strong> Add 300-500 calories per day to your TDEE</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
