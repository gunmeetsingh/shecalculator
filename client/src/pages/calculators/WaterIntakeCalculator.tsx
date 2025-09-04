import { useState } from "react";
import SEO from "@/components/SEO";
import CalculatorForm from "@/components/CalculatorForm";
import CalculatorResultDisplay from "@/components/CalculatorResult";
import { Card, CardContent } from "@/components/ui/card";
import { calculateWaterIntake } from "@/lib/calculations";
import { FormField } from "@/types/calculator";

const fields: FormField[] = [
  {
    name: "weight",
    label: "Current Weight",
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
    name: "activityLevel",
    label: "Activity Level",
    type: "select",
    options: [
      { value: "sedentary", label: "Sedentary (little to no exercise)" },
      { value: "light", label: "Lightly Active (light exercise 1-3 days/week)" },
      { value: "moderate", label: "Moderately Active (moderate exercise 3-5 days/week)" },
      { value: "intense", label: "Very Active (intense exercise 6-7 days/week)" },
    ],
    required: true
  },
  {
    name: "climate",
    label: "Climate/Environment",
    type: "select",
    options: [
      { value: "cool", label: "Cool Climate (< 20°C / 68°F)" },
      { value: "moderate", label: "Moderate Climate (20-25°C / 68-77°F)" },
      { value: "hot", label: "Hot Climate (> 25°C / 77°F)" },
    ],
    required: true
  },
  {
    name: "pregnancy",
    label: "Pregnancy/Breastfeeding Status",
    type: "select",
    options: [
      { value: "none", label: "Not pregnant or breastfeeding" },
      { value: "pregnant", label: "Pregnant" },
      { value: "breastfeeding", label: "Breastfeeding" },
      { value: "both", label: "Pregnant and planning to breastfeed" },
    ],
    required: true,
    description: "Pregnancy and breastfeeding increase hydration needs"
  }
];

const calculateEnhancedWaterIntake = (
  weight: number, 
  activityLevel: string, 
  climate: string, 
  weightUnit: string,
  pregnancy: string
) => {
  const baseResult = calculateWaterIntake(weight, activityLevel, climate, weightUnit);
  
  // Additional adjustments for pregnancy/breastfeeding
  let additionalIntake = 0;
  let specialNotes: string[] = [];
  
  if (pregnancy === 'pregnant') {
    additionalIntake = 300; // Additional 300ml for pregnancy
    specialNotes.push('Pregnancy increases fluid needs for increased blood volume');
    specialNotes.push('Extra hydration helps prevent urinary tract infections');
  } else if (pregnancy === 'breastfeeding') {
    additionalIntake = 700; // Additional 700ml for breastfeeding
    specialNotes.push('Breastfeeding significantly increases fluid needs');
    specialNotes.push('Dehydration can affect milk production');
  } else if (pregnancy === 'both') {
    additionalIntake = 500; // Moderate increase for pregnancy + future breastfeeding
    specialNotes.push('Prepare for increased hydration needs during breastfeeding');
  }

  const totalWithPregnancy = baseResult.totalIntakeML + additionalIntake;
  
  return {
    ...baseResult,
    totalIntakeML: Math.round(totalWithPregnancy),
    totalIntakeCups: Math.round(totalWithPregnancy / 240),
    totalIntakeLiters: parseFloat((totalWithPregnancy / 1000).toFixed(1)),
    additionalIntake: additionalIntake,
    specialNotes,
    hourlyIntake: Math.round(totalWithPregnancy / 16), // Assuming 16 waking hours
    recommendations: [
      ...baseResult.recommendations,
      ...specialNotes,
      'Start your day with a glass of water',
      'Keep a water bottle with you throughout the day',
      'Set reminders to drink water regularly',
      'Flavor water with lemon, cucumber, or mint if needed'
    ]
  };
};

export default function WaterIntakeCalculator() {
  const [result, setResult] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleCalculate = async (values: Record<string, any>) => {
    setIsLoading(true);
    
    try {
      const waterResult = calculateEnhancedWaterIntake(
        values.weight,
        values.activityLevel,
        values.climate,
        values.weightUnit,
        values.pregnancy
      );
      
      setResult(waterResult);
    } catch (error) {
      console.error('Error calculating water intake:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <SEO
        title="Water Intake Calculator - Daily Hydration Needs Calculator"
        description="Calculate your optimal daily water intake based on weight, activity, climate, and pregnancy status. Get personalized hydration recommendations for women."
        keywords="water intake calculator, daily water needs, hydration calculator, water requirement, pregnancy hydration, daily fluid intake"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Water Intake Calculator
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Calculate your optimal daily water intake based on your weight, activity level, climate, and special circumstances like pregnancy or breastfeeding.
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
              <Card className="bg-gradient-to-r from-cyan-50 to-blue-100 dark:from-cyan-900 dark:to-blue-800 border-0">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 text-center mb-8">
                    Your Daily Water Intake Goal
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Liters</h4>
                      <p className="text-3xl font-bold text-cyan-600 dark:text-cyan-400">{result.totalIntakeLiters}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">liters per day</p>
                    </div>
                    
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Cups</h4>
                      <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{result.totalIntakeCups}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">8 oz cups per day</p>
                    </div>
                    
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Milliliters</h4>
                      <p className="text-3xl font-bold text-teal-600 dark:text-teal-400">{result.totalIntakeML}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">mL per day</p>
                    </div>
                  </div>

                  {result.additionalIntake > 0 && (
                    <div className="mt-6 bg-pink-50 dark:bg-pink-900 rounded-lg p-4 text-center">
                      <p className="text-pink-800 dark:text-pink-200">
                        <strong>Additional Intake:</strong> +{result.additionalIntake}mL for pregnancy/breastfeeding
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Hydration Schedule */}
              <Card>
                <CardContent className="p-8">
                  <h4 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-6">Suggested Hydration Schedule</h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <h5 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">Hourly Target</h5>
                      <div className="bg-cyan-50 dark:bg-cyan-900 rounded-lg p-6 text-center">
                        <p className="text-2xl font-bold text-cyan-600 dark:text-cyan-400">{result.hourlyIntake} mL</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">every hour (16 waking hours)</p>
                      </div>
                    </div>
                    
                    <div>
                      <h5 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">Daily Distribution</h5>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded">
                          <span className="text-gray-600 dark:text-gray-400">Wake up:</span>
                          <span className="text-gray-900 dark:text-gray-100">1-2 glasses</span>
                        </div>
                        <div className="flex justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded">
                          <span className="text-gray-600 dark:text-gray-400">Before meals:</span>
                          <span className="text-gray-900 dark:text-gray-100">1 glass each</span>
                        </div>
                        <div className="flex justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded">
                          <span className="text-gray-600 dark:text-gray-400">During exercise:</span>
                          <span className="text-gray-900 dark:text-gray-100">Extra 500-750mL</span>
                        </div>
                        <div className="flex justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded">
                          <span className="text-gray-600 dark:text-gray-400">Between meals:</span>
                          <span className="text-gray-900 dark:text-gray-100">Sip regularly</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Hydration Tips */}
              <Card>
                <CardContent className="p-8">
                  <h4 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-6">Signs of Proper Hydration</h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <h5 className="font-semibold text-green-600 dark:text-green-400 mb-3">Well Hydrated</h5>
                      <ul className="text-gray-600 dark:text-gray-400 space-y-2">
                        <li>• Pale yellow urine</li>
                        <li>• Urinating every 2-4 hours</li>
                        <li>• Moist lips and mouth</li>
                        <li>• Good energy levels</li>
                        <li>• Elastic skin (quick skin tent recovery)</li>
                      </ul>
                    </div>
                    
                    <div>
                      <h5 className="font-semibold text-red-600 dark:text-red-400 mb-3">Dehydration Signs</h5>
                      <ul className="text-gray-600 dark:text-gray-400 space-y-2">
                        <li>• Dark yellow urine</li>
                        <li>• Infrequent urination</li>
                        <li>• Dry mouth and lips</li>
                        <li>• Fatigue and dizziness</li>
                        <li>• Headaches</li>
                        <li>• Slow skin tent recovery</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Recommendations */}
              {result.recommendations && (
                <Card>
                  <CardContent className="p-6">
                    <h4 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">Hydration Tips</h4>
                    <ul className="space-y-2">
                      {result.recommendations.map((rec: string, index: number) => (
                        <li key={index} className="flex items-start">
                          <span className="text-cyan-500 mr-2 mt-1">•</span>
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
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Understanding Hydration for Women</h2>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Why Women Need Adequate Hydration</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Women have specific hydration needs that vary throughout life:
                    </p>
                    <ul className="text-gray-600 dark:text-gray-400 space-y-2">
                      <li>• <strong>Hormonal fluctuations:</strong> Affect fluid retention and needs</li>
                      <li>• <strong>Menstruation:</strong> Increased needs during menstrual flow</li>
                      <li>• <strong>Pregnancy:</strong> Support increased blood volume</li>
                      <li>• <strong>Breastfeeding:</strong> Milk production requires extra fluids</li>
                      <li>• <strong>Skin health:</strong> Hydration affects skin elasticity and appearance</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Factors Affecting Water Needs</h3>
                    <ul className="text-gray-600 dark:text-gray-400 space-y-2">
                      <li>• <strong>Body weight:</strong> Larger bodies need more fluids</li>
                      <li>• <strong>Physical activity:</strong> Sweating increases fluid loss</li>
                      <li>• <strong>Climate:</strong> Hot, humid, or dry conditions increase needs</li>
                      <li>• <strong>Diet:</strong> High-sodium or caffeinated foods increase needs</li>
                      <li>• <strong>Health conditions:</strong> Fever, vomiting, or diarrhea</li>
                      <li>• <strong>Medications:</strong> Some medications affect hydration</li>
                    </ul>
                  </div>
                </div>
                
                <div className="mt-8">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Hydration Throughout the Menstrual Cycle</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">Follicular Phase (Days 1-14)</h4>
                      <ul className="text-gray-600 dark:text-gray-400 space-y-1 text-sm">
                        <li>• Increased water needs during menstruation</li>
                        <li>• Replace fluids lost through menstrual flow</li>
                        <li>• May need extra electrolytes</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">Luteal Phase (Days 15-28)</h4>
                      <ul className="text-gray-600 dark:text-gray-400 space-y-1 text-sm">
                        <li>• Progesterone may cause water retention</li>
                        <li>• Continue consistent hydration</li>
                        <li>• May feel less thirsty but maintain intake</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Beyond Plain Water</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    While plain water is best, other fluids can contribute to hydration:
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-green-600 dark:text-green-400 mb-3">Good Hydration Sources</h4>
                      <ul className="text-gray-600 dark:text-gray-400 space-y-1 text-sm">
                        <li>• Herbal teas (caffeine-free)</li>
                        <li>• Coconut water</li>
                        <li>• Water-rich fruits (watermelon, oranges)</li>
                        <li>• Vegetables (cucumbers, lettuce)</li>
                        <li>• Bone broth</li>
                        <li>• Sparkling water (unsweetened)</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-orange-600 dark:text-orange-400 mb-3">Limit These</h4>
                      <ul className="text-gray-600 dark:text-gray-400 space-y-1 text-sm">
                        <li>• Caffeinated beverages (diuretic effect)</li>
                        <li>• Alcohol (dehydrating)</li>
                        <li>• Sugary drinks (empty calories)</li>
                        <li>• Energy drinks (high caffeine/sodium)</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="mt-8 bg-blue-50 dark:bg-blue-900 border border-blue-200 dark:border-blue-700 rounded-lg p-6">
                  <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">Special Situations</h4>
                  <ul className="text-blue-800 dark:text-blue-200 space-y-2">
                    <li>• <strong>During illness:</strong> Increase intake with fever, vomiting, or diarrhea</li>
                    <li>• <strong>High altitude:</strong> May need 1.5-2.5 cups more per day</li>
                    <li>• <strong>Air travel:</strong> Cabin pressure causes dehydration</li>
                    <li>• <strong>Intense exercise:</strong> Drink 16-24 oz for every pound lost through sweat</li>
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
