import { useState } from "react";
import SEO from "@/components/SEO";
import CalculatorForm from "@/components/CalculatorForm";
import { Card, CardContent } from "@/components/ui/card";
import { calculateMacros } from "@/lib/calculations";
import { FormField } from "@/types/calculator";

const fields: FormField[] = [
  {
    name: "calories",
    label: "Daily Calorie Target",
    type: "number",
    placeholder: "Enter your daily calorie target",
    min: 800,
    max: 5000,
    required: true,
    description: "Your daily calorie goal (use our BMR/TDEE calculator if unsure)"
  },
  {
    name: "goal",
    label: "Primary Goal",
    type: "select",
    options: [
      { value: "weight-loss", label: "Weight Loss" },
      { value: "maintenance", label: "Weight Maintenance" },
      { value: "muscle-gain", label: "Muscle Gain" },
    ],
    required: true,
    description: "Select your primary fitness goal to optimize macro distribution"
  },
  {
    name: "activityLevel",
    label: "Activity Level",
    type: "select",
    options: [
      { value: "sedentary", label: "Sedentary (little/no exercise)" },
      { value: "light", label: "Lightly Active (light exercise 1-3 days/week)" },
      { value: "moderate", label: "Moderately Active (moderate exercise 3-5 days/week)" },
      { value: "high", label: "Very Active (hard exercise 6-7 days/week)" },
    ],
    required: true
  },
  {
    name: "dietaryPreference",
    label: "Dietary Preference",
    type: "select",
    options: [
      { value: "standard", label: "Standard Diet" },
      { value: "high-protein", label: "High Protein" },
      { value: "low-carb", label: "Low Carb" },
      { value: "balanced", label: "Balanced Macros" },
    ],
    required: false,
    description: "Optional: Adjust macros based on dietary preferences"
  }
];

export default function MacroCalculator() {
  const [result, setResult] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleCalculate = async (values: Record<string, any>) => {
    setIsLoading(true);
    
    try {
      const macroResult = calculateMacros(
        values.calories,
        values.goal,
        values.activityLevel
      );
      
      setResult(macroResult);
    } catch (error) {
      console.error('Error calculating macros:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <SEO
        title="Macro Calculator - Calculate Your Optimal Macronutrient Distribution"
        description="Calculate your ideal protein, carbohydrate, and fat intake based on your goals. Get personalized macro targets for weight loss, maintenance, or muscle gain."
        keywords="macro calculator, macronutrient calculator, protein calculator, carb calculator, fat intake, diet planning, nutrition calculator"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Macro Calculator
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Calculate your optimal macronutrient distribution (protein, carbohydrates, and fats) based on your fitness goals and activity level.
            </p>
          </div>

          <CalculatorForm 
            fields={fields}
            onSubmit={handleCalculate}
            isLoading={isLoading}
          />

          {result && (
            <div className="mt-8 space-y-6">
              {/* Main Results */}
              <Card className="bg-gradient-to-r from-blue-50 to-indigo-100 dark:from-blue-900 dark:to-indigo-800 border-0">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 text-center mb-8">
                    Your Daily Macro Targets
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Protein */}
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 text-center">
                      <div className="w-16 h-16 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-2xl font-bold text-red-600 dark:text-red-400">P</span>
                      </div>
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Protein</h4>
                      <p className="text-2xl font-bold text-red-600 dark:text-red-400">{result.protein.grams}g</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{result.protein.calories} cal ({result.protein.percentage}%)</p>
                    </div>

                    {/* Carbohydrates */}
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 text-center">
                      <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-2xl font-bold text-green-600 dark:text-green-400">C</span>
                      </div>
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Carbs</h4>
                      <p className="text-2xl font-bold text-green-600 dark:text-green-400">{result.carbs.grams}g</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{result.carbs.calories} cal ({result.carbs.percentage}%)</p>
                    </div>

                    {/* Fats */}
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 text-center">
                      <div className="w-16 h-16 bg-yellow-100 dark:bg-yellow-900 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">F</span>
                      </div>
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Fats</h4>
                      <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">{result.fat.grams}g</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{result.fat.calories} cal ({result.fat.percentage}%)</p>
                    </div>
                  </div>

                  {/* Macro Chart */}
                  <div className="mt-8 bg-white dark:bg-gray-800 rounded-lg p-6">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-4 text-center">Macro Distribution</h4>
                    <div className="flex rounded-lg overflow-hidden h-8">
                      <div 
                        className="bg-red-500 flex items-center justify-center text-white text-sm font-medium"
                        style={{ width: `${result.protein.percentage}%` }}
                      >
                        {result.protein.percentage > 15 && `${result.protein.percentage}%`}
                      </div>
                      <div 
                        className="bg-green-500 flex items-center justify-center text-white text-sm font-medium"
                        style={{ width: `${result.carbs.percentage}%` }}
                      >
                        {result.carbs.percentage > 15 && `${result.carbs.percentage}%`}
                      </div>
                      <div 
                        className="bg-yellow-500 flex items-center justify-center text-white text-sm font-medium"
                        style={{ width: `${result.fat.percentage}%` }}
                      >
                        {result.fat.percentage > 15 && `${result.fat.percentage}%`}
                      </div>
                    </div>
                    <div className="flex justify-between mt-2 text-sm">
                      <span className="text-red-600 dark:text-red-400">Protein</span>
                      <span className="text-green-600 dark:text-green-400">Carbs</span>
                      <span className="text-yellow-600 dark:text-yellow-400">Fats</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Food Examples */}
              <Card>
                <CardContent className="p-8">
                  <h4 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-6">Food Sources for Each Macro</h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <h5 className="font-semibold text-red-600 dark:text-red-400 mb-3">Protein Sources</h5>
                      <ul className="text-gray-600 dark:text-gray-400 space-y-1 text-sm">
                        <li>• Lean meats (chicken, turkey, lean beef)</li>
                        <li>• Fish and seafood</li>
                        <li>• Eggs and egg whites</li>
                        <li>• Greek yogurt and cottage cheese</li>
                        <li>• Legumes and beans</li>
                        <li>• Tofu and tempeh</li>
                        <li>• Protein powder</li>
                      </ul>
                    </div>
                    
                    <div>
                      <h5 className="font-semibold text-green-600 dark:text-green-400 mb-3">Carbohydrate Sources</h5>
                      <ul className="text-gray-600 dark:text-gray-400 space-y-1 text-sm">
                        <li>• Oats and quinoa</li>
                        <li>• Brown rice and whole grains</li>
                        <li>• Sweet potatoes</li>
                        <li>• Fruits (berries, apples, bananas)</li>
                        <li>• Vegetables (especially starchy ones)</li>
                        <li>• Legumes and beans</li>
                        <li>• Whole grain bread and pasta</li>
                      </ul>
                    </div>
                    
                    <div>
                      <h5 className="font-semibold text-yellow-600 dark:text-yellow-400 mb-3">Healthy Fat Sources</h5>
                      <ul className="text-gray-600 dark:text-gray-400 space-y-1 text-sm">
                        <li>• Avocados</li>
                        <li>• Nuts and seeds</li>
                        <li>• Olive oil and avocado oil</li>
                        <li>• Fatty fish (salmon, mackerel)</li>
                        <li>• Nut butters</li>
                        <li>• Coconut and coconut oil</li>
                        <li>• Olives</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Recommendations */}
              {result.recommendations && (
                <Card>
                  <CardContent className="p-6">
                    <h4 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">Macro Tracking Tips</h4>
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
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Understanding Macronutrients</h2>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">What Are Macronutrients?</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Macronutrients are the three main components of food that provide energy (calories) and serve essential functions in your body:
                    </p>
                    
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-red-600 dark:text-red-400">Protein (4 calories/gram)</h4>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                          Builds and repairs tissues, supports immune function, helps maintain muscle mass
                        </p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-green-600 dark:text-green-400">Carbohydrates (4 calories/gram)</h4>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                          Primary energy source for brain and muscles, supports high-intensity exercise
                        </p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-yellow-600 dark:text-yellow-400">Fats (9 calories/gram)</h4>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                          Energy storage, hormone production, vitamin absorption, cell membrane health
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Macro Ratios by Goal</h3>
                    
                    <div className="space-y-4">
                      <div className="bg-red-50 dark:bg-red-900 p-4 rounded-lg">
                        <h4 className="font-semibold text-red-800 dark:text-red-200">Weight Loss</h4>
                        <p className="text-sm text-red-700 dark:text-red-300">35% Protein, 30% Carbs, 35% Fat</p>
                        <p className="text-xs text-red-600 dark:text-red-400 mt-1">Higher protein helps preserve muscle during deficit</p>
                      </div>
                      
                      <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                        <h4 className="font-semibold text-gray-800 dark:text-gray-200">Maintenance</h4>
                        <p className="text-sm text-gray-700 dark:text-gray-300">25% Protein, 45% Carbs, 30% Fat</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Balanced approach for general health</p>
                      </div>
                      
                      <div className="bg-green-50 dark:bg-green-900 p-4 rounded-lg">
                        <h4 className="font-semibold text-green-800 dark:text-green-200">Muscle Gain</h4>
                        <p className="text-sm text-green-700 dark:text-green-300">30% Protein, 40% Carbs, 30% Fat</p>
                        <p className="text-xs text-green-600 dark:text-green-400 mt-1">More carbs to fuel workouts and recovery</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="mt-8">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Macro Tracking for Women</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Women have specific considerations when tracking macronutrients:
                  </p>
                  <ul className="text-gray-600 dark:text-gray-400 space-y-2">
                    <li>• <strong>Protein needs:</strong> 1.2-2.2g per kg body weight depending on activity</li>
                    <li>• <strong>Fat requirements:</strong> Minimum 20% of calories for hormone production</li>
                    <li>• <strong>Carb cycling:</strong> May align with menstrual cycle phases</li>
                    <li>• <strong>Pregnancy/breastfeeding:</strong> Increased protein and calorie needs</li>
                    <li>• <strong>Age considerations:</strong> Protein needs increase after 40</li>
                  </ul>
                </div>

                <div className="mt-8">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Getting Started with Macro Tracking</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">Tracking Tools</h4>
                      <ul className="text-gray-600 dark:text-gray-400 space-y-1 text-sm">
                        <li>• Food diary apps (MyFitnessPal, Cronometer)</li>
                        <li>• Kitchen scale for accurate portions</li>
                        <li>• Measuring cups and spoons</li>
                        <li>• Read nutrition labels carefully</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">Success Tips</h4>
                      <ul className="text-gray-600 dark:text-gray-400 space-y-1 text-sm">
                        <li>• Start by tracking one macro at a time</li>
                        <li>• Meal prep to hit macro targets consistently</li>
                        <li>• Allow for 5-10g flexibility in daily targets</li>
                        <li>• Focus on whole, unprocessed foods</li>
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
