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
  },
  {
    name: "activityLevel",
    label: "Activity Level",
    type: "select",
    options: [
      { value: "sedentary", label: "Sedentary (little/no exercise)" },
      { value: "lightlyActive", label: "Lightly Active (light exercise 1-3 days/week)" },
      { value: "moderatelyActive", label: "Moderately Active (moderate exercise 3-5 days/week)" },
      { value: "veryActive", label: "Very Active (hard exercise 6-7 days/week)" },
      { value: "extraActive", label: "Extra Active (very hard exercise, physical job)" },
    ],
    required: true,
    description: "Select your typical weekly activity level"
  }
];

export default function TDEECalculator() {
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
      
      const selectedTDEE = bmrResult.tdeeValues[values.activityLevel as keyof typeof bmrResult.tdeeValues];
      
      setResult({
        bmr: bmrResult.bmr,
        tdee: selectedTDEE,
        activityLevel: values.activityLevel,
        allTDEEValues: bmrResult.tdeeValues,
        weightLossCalories: {
          mild: selectedTDEE - 250,
          moderate: selectedTDEE - 500,
          aggressive: selectedTDEE - 750
        },
        weightGainCalories: {
          mild: selectedTDEE + 250,
          moderate: selectedTDEE + 500
        },
        recommendations: [
          'TDEE represents your total daily calorie needs including activity',
          'For weight loss, create a moderate deficit of 500 calories per day',
          'For weight gain, add 300-500 calories above your TDEE',
          'Monitor your progress and adjust calories as needed',
          'Include strength training to preserve muscle mass during weight changes'
        ]
      });
    } catch (error) {
      console.error('Error calculating TDEE:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getActivityDescription = (level: string) => {
    const descriptions = {
      sedentary: "Desk job, minimal exercise",
      lightlyActive: "Light exercise 1-3 times per week",
      moderatelyActive: "Moderate exercise 3-5 times per week",
      veryActive: "Heavy exercise 6-7 times per week",
      extraActive: "Very heavy physical work or exercise"
    };
    return descriptions[level as keyof typeof descriptions] || "";
  };

  return (
    <>
      <SEO
        title="TDEE Calculator - Total Daily Energy Expenditure Calculator"
        description="Calculate your TDEE (Total Daily Energy Expenditure) to determine daily calorie needs for weight loss, maintenance, or gain. Accurate calorie calculator for women."
        keywords="TDEE calculator, total daily energy expenditure, calorie needs calculator, daily calorie requirements, weight loss calories"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              TDEE Calculator
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Calculate your Total Daily Energy Expenditure (TDEE) to determine how many calories you need per day based on your activity level and goals.
            </p>
          </div>

          <CalculatorForm 
            fields={fields}
            onSubmit={handleCalculate}
            isLoading={isLoading}
          />

          {result && (
            <div className="mt-8 space-y-6">
              {/* Main TDEE Result */}
              <Card className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900 dark:to-blue-800 border-0">
                <CardContent className="p-8 text-center">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                    Your TDEE: <span className="text-blue-600 dark:text-blue-400">{result.tdee} calories/day</span>
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-2">
                    Activity Level: {getActivityDescription(result.activityLevel)}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    BMR: {result.bmr} calories/day (calories burned at rest)
                  </p>
                </CardContent>
              </Card>

              {/* All Activity Levels */}
              <Card>
                <CardContent className="p-8">
                  <h4 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-6">TDEE by Activity Level</h4>
                  <div className="space-y-3">
                    {Object.entries(result.allTDEEValues).map(([level, calories]) => (
                      <div 
                        key={level} 
                        className={`flex justify-between p-4 rounded-lg transition-colors ${
                          level === result.activityLevel 
                            ? 'bg-blue-100 dark:bg-blue-900 border border-blue-200 dark:border-blue-700' 
                            : 'bg-gray-50 dark:bg-gray-800'
                        }`}
                      >
                        <div>
                          <span className="font-semibold text-gray-900 dark:text-gray-100 capitalize">
                            {level.replace(/([A-Z])/g, ' $1').trim()}
                          </span>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {getActivityDescription(level)}
                          </p>
                        </div>
                        <span className="font-bold text-gray-900 dark:text-gray-100">{calories} cal</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Weight Goals */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardContent className="p-6">
                    <h4 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4 text-center">Weight Loss Goals</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between p-3 bg-red-50 dark:bg-red-900 rounded-lg">
                        <span className="text-gray-600 dark:text-gray-400">Mild Loss (0.25 kg/week):</span>
                        <span className="font-semibold text-gray-900 dark:text-gray-100">{result.weightLossCalories.mild} cal</span>
                      </div>
                      <div className="flex justify-between p-3 bg-red-100 dark:bg-red-800 rounded-lg">
                        <span className="text-gray-600 dark:text-gray-400">Moderate Loss (0.5 kg/week):</span>
                        <span className="font-semibold text-gray-900 dark:text-gray-100">{result.weightLossCalories.moderate} cal</span>
                      </div>
                      <div className="flex justify-between p-3 bg-red-200 dark:bg-red-700 rounded-lg">
                        <span className="text-gray-600 dark:text-gray-400">Aggressive Loss (0.75 kg/week):</span>
                        <span className="font-semibold text-gray-900 dark:text-gray-100">{result.weightLossCalories.aggressive} cal</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h4 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4 text-center">Weight Gain Goals</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <span className="text-gray-600 dark:text-gray-400">Maintenance:</span>
                        <span className="font-semibold text-gray-900 dark:text-gray-100">{result.tdee} cal</span>
                      </div>
                      <div className="flex justify-between p-3 bg-green-50 dark:bg-green-900 rounded-lg">
                        <span className="text-gray-600 dark:text-gray-400">Mild Gain (0.25 kg/week):</span>
                        <span className="font-semibold text-gray-900 dark:text-gray-100">{result.weightGainCalories.mild} cal</span>
                      </div>
                      <div className="flex justify-between p-3 bg-green-100 dark:bg-green-800 rounded-lg">
                        <span className="text-gray-600 dark:text-gray-400">Moderate Gain (0.5 kg/week):</span>
                        <span className="font-semibold text-gray-900 dark:text-gray-100">{result.weightGainCalories.moderate} cal</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Recommendations */}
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
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Understanding TDEE</h2>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">What is TDEE?</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Total Daily Energy Expenditure (TDEE) is the total number of calories you burn in a day, including:
                    </p>
                    <ul className="text-gray-600 dark:text-gray-400 space-y-2">
                      <li>• <strong>BMR:</strong> Calories burned at rest (60-70% of TDEE)</li>
                      <li>• <strong>TEF:</strong> Thermic effect of food (8-15% of TDEE)</li>
                      <li>• <strong>NEAT:</strong> Non-exercise activity (15-30% of TDEE)</li>
                      <li>• <strong>Exercise:</strong> Planned physical activity (15-30% of TDEE)</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Activity Level Guidelines</h3>
                    <ul className="text-gray-600 dark:text-gray-400 space-y-2">
                      <li>• <strong>Sedentary:</strong> Desk job, no exercise</li>
                      <li>• <strong>Lightly Active:</strong> Light exercise 1-3 days/week</li>
                      <li>• <strong>Moderately Active:</strong> Moderate exercise 3-5 days/week</li>
                      <li>• <strong>Very Active:</strong> Hard exercise 6-7 days/week</li>
                      <li>• <strong>Extra Active:</strong> Very hard exercise + physical job</li>
                    </ul>
                  </div>
                </div>
                
                <div className="mt-8">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Using Your TDEE</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-red-50 dark:bg-red-900 p-4 rounded-lg">
                      <h4 className="font-semibold text-red-800 dark:text-red-200 mb-2">Weight Loss</h4>
                      <p className="text-sm text-red-700 dark:text-red-300">Eat 250-750 calories below TDEE for 0.25-0.75 kg loss per week</p>
                    </div>
                    <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                      <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Maintenance</h4>
                      <p className="text-sm text-gray-700 dark:text-gray-300">Eat at your TDEE to maintain current weight</p>
                    </div>
                    <div className="bg-green-50 dark:bg-green-900 p-4 rounded-lg">
                      <h4 className="font-semibold text-green-800 dark:text-green-200 mb-2">Weight Gain</h4>
                      <p className="text-sm text-green-700 dark:text-green-300">Eat 250-500 calories above TDEE for healthy weight gain</p>
                    </div>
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
