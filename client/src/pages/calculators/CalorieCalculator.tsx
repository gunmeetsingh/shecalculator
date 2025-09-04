import { useState } from "react";
import SEO from "@/components/SEO";
import CalculatorForm from "@/components/CalculatorForm";
import { Card, CardContent } from "@/components/ui/card";
import { calculateBMR } from "@/lib/calculations";
import { FormField } from "@/types/calculator";

const fields: FormField[] = [
  {
    name: "weight",
    label: "Current Weight",
    type: "number",
    placeholder: "Enter your current weight",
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
    name: "activityLevel",
    label: "Activity Level",
    type: "select",
    options: [
      { value: "sedentary", label: "Sedentary (desk job, no exercise)" },
      { value: "lightlyActive", label: "Lightly Active (light exercise 1-3 days/week)" },
      { value: "moderatelyActive", label: "Moderately Active (moderate exercise 3-5 days/week)" },
      { value: "veryActive", label: "Very Active (hard exercise 6-7 days/week)" },
      { value: "extraActive", label: "Extra Active (very hard exercise + physical job)" },
    ],
    required: true
  },
  {
    name: "goal",
    label: "Weight Goal",
    type: "select",
    options: [
      { value: "lose-2", label: "Lose 1 kg per week (aggressive)" },
      { value: "lose-1", label: "Lose 0.5 kg per week (moderate)" },
      { value: "lose-0.5", label: "Lose 0.25 kg per week (conservative)" },
      { value: "maintain", label: "Maintain current weight" },
      { value: "gain-0.5", label: "Gain 0.25 kg per week (lean gain)" },
      { value: "gain-1", label: "Gain 0.5 kg per week (moderate gain)" },
    ],
    required: true
  }
];

export default function CalorieCalculator() {
  const [result, setResult] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleCalculate = async (values: Record<string, any>) => {
    setIsLoading(true);
    
    try {
      // Calculate BMR and TDEE
      const bmrResult = calculateBMR(
        values.weight,
        values.height,
        values.age,
        'female', // Assuming female for this women-focused calculator
        values.weightUnit,
        values.heightUnit
      );
      
      const tdee = bmrResult.tdeeValues[values.activityLevel as keyof typeof bmrResult.tdeeValues];
      
      // Calculate calorie target based on goal
      let targetCalories = tdee;
      let weeklyWeightChange = 0;
      
      switch (values.goal) {
        case 'lose-2':
          targetCalories = tdee - 1100; // ~1 kg per week
          weeklyWeightChange = -1;
          break;
        case 'lose-1':
          targetCalories = tdee - 550; // ~0.5 kg per week
          weeklyWeightChange = -0.5;
          break;
        case 'lose-0.5':
          targetCalories = tdee - 275; // ~0.25 kg per week
          weeklyWeightChange = -0.25;
          break;
        case 'maintain':
          targetCalories = tdee;
          weeklyWeightChange = 0;
          break;
        case 'gain-0.5':
          targetCalories = tdee + 275; // ~0.25 kg per week
          weeklyWeightChange = 0.25;
          break;
        case 'gain-1':
          targetCalories = tdee + 550; // ~0.5 kg per week
          weeklyWeightChange = 0.5;
          break;
      }

      setResult({
        bmr: bmrResult.bmr,
        tdee: tdee,
        targetCalories: Math.round(targetCalories),
        weeklyWeightChange,
        goal: values.goal,
        calorieBreakdown: {
          maintenance: tdee,
          mildDeficit: tdee - 250,
          moderateDeficit: tdee - 500,
          aggressiveDeficit: tdee - 750,
          mildSurplus: tdee + 250,
          moderateSurplus: tdee + 500
        },
        recommendations: [
          'Start with conservative calorie changes and adjust based on progress',
          'Focus on nutrient-dense foods to meet your calorie goals',
          'Include protein at every meal to support muscle maintenance',
          'Stay hydrated and get adequate sleep for optimal metabolism',
          'Track your progress with multiple metrics, not just weight',
          'Consult a registered dietitian for personalized nutrition guidance'
        ]
      });
    } catch (error) {
      console.error('Error calculating calories:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getGoalDescription = (goal: string) => {
    const descriptions = {
      'lose-2': 'Aggressive weight loss',
      'lose-1': 'Moderate weight loss',
      'lose-0.5': 'Conservative weight loss',
      'maintain': 'Weight maintenance',
      'gain-0.5': 'Lean muscle gain',
      'gain-1': 'Moderate weight gain'
    };
    return descriptions[goal as keyof typeof descriptions] || '';
  };

  return (
    <>
      <SEO
        title="Calorie Calculator for Women - Daily Calorie Needs Calculator"
        description="Calculate your daily calorie needs based on your goals. Get personalized calorie targets for weight loss, maintenance, or gain designed for women's metabolism."
        keywords="calorie calculator women, daily calorie needs, weight loss calories, calorie deficit calculator, TDEE calculator women"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Calorie Calculator for Women
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Calculate your daily calorie needs based on your individual goals. Get personalized calorie targets for effective and sustainable results.
            </p>
          </div>

          <CalculatorForm 
            fields={fields}
            onSubmit={handleCalculate}
            isLoading={isLoading}
          />

          {result && (
            <div className="mt-8 space-y-6">
              {/* Main Result */}
              <Card className="bg-gradient-to-r from-emerald-50 to-teal-100 dark:from-emerald-900 dark:to-teal-800 border-0">
                <CardContent className="p-8 text-center">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                    Your Daily Calorie Target
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Target Calories</h4>
                      <p className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">{result.targetCalories}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">calories per day</p>
                    </div>
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Expected Change</h4>
                      <p className="text-3xl font-bold text-primary">
                        {result.weeklyWeightChange > 0 ? '+' : ''}{result.weeklyWeightChange}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">kg per week</p>
                    </div>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 mt-4">
                    Goal: {getGoalDescription(result.goal)}
                  </p>
                </CardContent>
              </Card>

              {/* Calorie Breakdown */}
              <Card>
                <CardContent className="p-8">
                  <h4 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-6">Calorie Breakdown</h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h5 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">Your Metabolic Numbers</h5>
                      <div className="space-y-3">
                        <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                          <span className="text-gray-600 dark:text-gray-400">BMR (Basal Metabolic Rate):</span>
                          <span className="font-semibold text-gray-900 dark:text-gray-100">{result.bmr} cal</span>
                        </div>
                        <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                          <span className="text-gray-600 dark:text-gray-400">TDEE (Maintenance):</span>
                          <span className="font-semibold text-gray-900 dark:text-gray-100">{result.tdee} cal</span>
                        </div>
                        <div className="flex justify-between p-3 bg-primary-50 dark:bg-primary-900 rounded-lg">
                          <span className="text-gray-600 dark:text-gray-400">Your Target:</span>
                          <span className="font-semibold text-primary">{result.targetCalories} cal</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h5 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">Other Calorie Options</h5>
                      <div className="space-y-3">
                        <div className="flex justify-between p-3 bg-red-50 dark:bg-red-900 rounded-lg text-sm">
                          <span className="text-gray-600 dark:text-gray-400">Mild deficit (-250):</span>
                          <span className="text-red-700 dark:text-red-300">{Math.round(result.calorieBreakdown.mildDeficit)} cal</span>
                        </div>
                        <div className="flex justify-between p-3 bg-red-100 dark:bg-red-800 rounded-lg text-sm">
                          <span className="text-gray-600 dark:text-gray-400">Moderate deficit (-500):</span>
                          <span className="text-red-700 dark:text-red-300">{Math.round(result.calorieBreakdown.moderateDeficit)} cal</span>
                        </div>
                        <div className="flex justify-between p-3 bg-green-50 dark:bg-green-900 rounded-lg text-sm">
                          <span className="text-gray-600 dark:text-gray-400">Mild surplus (+250):</span>
                          <span className="text-green-700 dark:text-green-300">{Math.round(result.calorieBreakdown.mildSurplus)} cal</span>
                        </div>
                        <div className="flex justify-between p-3 bg-green-100 dark:bg-green-800 rounded-lg text-sm">
                          <span className="text-gray-600 dark:text-gray-400">Moderate surplus (+500):</span>
                          <span className="text-green-700 dark:text-green-300">{Math.round(result.calorieBreakdown.moderateSurplus)} cal</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Recommendations */}
              {result.recommendations && (
                <Card>
                  <CardContent className="p-6">
                    <h4 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">Calorie Management Tips</h4>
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
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Understanding Calorie Needs for Women</h2>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Factors Affecting Calorie Needs</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Women's calorie needs vary based on several factors:
                    </p>
                    <ul className="text-gray-600 dark:text-gray-400 space-y-2">
                      <li>• <strong>Age:</strong> Metabolism slows with age (2-3% per decade)</li>
                      <li>• <strong>Body size:</strong> Larger bodies require more energy</li>
                      <li>• <strong>Muscle mass:</strong> Muscle tissue burns more calories</li>
                      <li>• <strong>Activity level:</strong> Exercise increases daily needs</li>
                      <li>• <strong>Hormones:</strong> Thyroid, estrogen affect metabolism</li>
                      <li>• <strong>Menstrual cycle:</strong> Needs fluctuate throughout cycle</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Special Considerations for Women</h3>
                    <ul className="text-gray-600 dark:text-gray-400 space-y-2">
                      <li>• <strong>Pregnancy:</strong> Add 300-500 calories in 2nd/3rd trimester</li>
                      <li>• <strong>Breastfeeding:</strong> Add 300-700 calories depending on frequency</li>
                      <li>• <strong>Menopause:</strong> Metabolism may slow, requiring calorie adjustment</li>
                      <li>• <strong>PCOS:</strong> May have slower metabolism requiring fewer calories</li>
                      <li>• <strong>Thyroid issues:</strong> Can significantly affect calorie needs</li>
                    </ul>
                  </div>
                </div>
                
                <div className="mt-8">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Safe Weight Loss Guidelines</h3>
                  <div className="bg-blue-50 dark:bg-blue-900 border border-blue-200 dark:border-blue-700 rounded-lg p-6">
                    <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-3">Healthy Weight Loss Rates</h4>
                    <ul className="text-blue-800 dark:text-blue-200 space-y-2">
                      <li>• <strong>Conservative:</strong> 0.25 kg per week (250 calorie deficit)</li>
                      <li>• <strong>Moderate:</strong> 0.5 kg per week (500 calorie deficit)</li>
                      <li>• <strong>Aggressive:</strong> 0.75-1 kg per week (750-1000 calorie deficit)</li>
                    </ul>
                    <p className="text-blue-700 dark:text-blue-300 text-sm mt-4">
                      <strong>Important:</strong> Don't go below 1200 calories per day without medical supervision. Very low-calorie diets can slow metabolism and cause nutrient deficiencies.
                    </p>
                  </div>
                </div>

                <div className="mt-8">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Maximizing Your Calorie Budget</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">High-Volume, Low-Calorie Foods</h4>
                      <ul className="text-gray-600 dark:text-gray-400 space-y-1 text-sm">
                        <li>• Leafy greens and vegetables</li>
                        <li>• Berries and citrus fruits</li>
                        <li>• Lean proteins (chicken breast, fish)</li>
                        <li>• Egg whites</li>
                        <li>• Zucchini noodles, cauliflower rice</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">Calorie-Dense Nutrient Sources</h4>
                      <ul className="text-gray-600 dark:text-gray-400 space-y-1 text-sm">
                        <li>• Nuts, seeds, and nut butters</li>
                        <li>• Avocados and olive oil</li>
                        <li>• Whole grains and quinoa</li>
                        <li>• Fatty fish (salmon, sardines)</li>
                        <li>• Dried fruits (in moderation)</li>
                      </ul>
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
