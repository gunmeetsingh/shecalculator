import { useState } from "react";
import SEO from "@/components/SEO";
import CalculatorForm from "@/components/CalculatorForm";
import { Card, CardContent } from "@/components/ui/card";
import { FormField } from "@/types/calculator";

const fields: FormField[] = [
  {
    name: "prePregnancyWeight",
    label: "Pre-Pregnancy Weight",
    type: "number",
    placeholder: "Enter your pre-pregnancy weight",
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
    name: "currentWeight",
    label: "Current Weight",
    type: "number",
    placeholder: "Enter your current weight",
    min: 1,
    step: 0.1,
    required: true
  },
  {
    name: "gestationalWeeks",
    label: "Current Pregnancy Week",
    type: "number",
    placeholder: "Enter current week of pregnancy",
    min: 1,
    max: 42,
    required: true,
    description: "How many weeks pregnant are you currently?"
  },
  {
    name: "pregnancyType",
    label: "Pregnancy Type",
    type: "select",
    options: [
      { value: "singleton", label: "Single Baby" },
      { value: "twins", label: "Twins" },
      { value: "triplets", label: "Triplets+" },
    ],
    required: true
  }
];

const calculatePregnancyWeightGain = (
  prePregnancyWeight: number, 
  height: number, 
  currentWeight: number,
  gestationalWeeks: number,
  pregnancyType: string,
  weightUnit: string,
  heightUnit: string
) => {
  // Convert to metric
  let weightKg = prePregnancyWeight;
  let currentWeightKg = currentWeight;
  let heightM = height;

  if (weightUnit === 'lbs') {
    weightKg = prePregnancyWeight * 0.453592;
    currentWeightKg = currentWeight * 0.453592;
  }
  
  if (heightUnit === 'ft') {
    heightM = height * 0.3048;
  } else if (heightUnit === 'cm') {
    heightM = height / 100;
  }

  // Calculate pre-pregnancy BMI
  const prePregnancyBMI = weightKg / (heightM * heightM);

  // Determine BMI category
  let bmiCategory = '';
  let recommendedGain = { min: 0, max: 0 };

  if (pregnancyType === 'singleton') {
    if (prePregnancyBMI < 18.5) {
      bmiCategory = 'Underweight';
      recommendedGain = { min: 12.5, max: 18 };
    } else if (prePregnancyBMI < 25) {
      bmiCategory = 'Normal Weight';
      recommendedGain = { min: 11.5, max: 16 };
    } else if (prePregnancyBMI < 30) {
      bmiCategory = 'Overweight';
      recommendedGain = { min: 7, max: 11.5 };
    } else {
      bmiCategory = 'Obese';
      recommendedGain = { min: 5, max: 9 };
    }
  } else if (pregnancyType === 'twins') {
    if (prePregnancyBMI < 25) {
      recommendedGain = { min: 17, max: 25 };
    } else if (prePregnancyBMI < 30) {
      recommendedGain = { min: 14, max: 23 };
    } else {
      recommendedGain = { min: 11, max: 19 };
    }
  }

  const currentGain = currentWeightKg - weightKg;
  const targetGainByWeek = {
    trimester1: 0.5, // kg in first trimester
    trimester2and3: (recommendedGain.min + recommendedGain.max) / 2 / 27 // kg per week in 2nd/3rd trimester
  };

  // Expected weight gain by current week
  let expectedGain = 0;
  if (gestationalWeeks <= 13) {
    expectedGain = targetGainByWeek.trimester1 * (gestationalWeeks / 13);
  } else {
    expectedGain = targetGainByWeek.trimester1 + (targetGainByWeek.trimester2and3 * (gestationalWeeks - 13));
  }

  const status = currentGain < recommendedGain.min ? 'below' : 
                 currentGain > recommendedGain.max ? 'above' : 'optimal';

  return {
    prePregnancyBMI: parseFloat(prePregnancyBMI.toFixed(1)),
    bmiCategory,
    currentGain: parseFloat(currentGain.toFixed(1)),
    expectedGain: parseFloat(expectedGain.toFixed(1)),
    recommendedGain,
    status,
    remainingWeeks: 40 - gestationalWeeks,
    recommendedWeeklyGain: parseFloat(targetGainByWeek.trimester2and3.toFixed(2)),
    recommendations: [
      'Weight gain recommendations are based on pre-pregnancy BMI',
      'Gradual, steady weight gain is healthier than rapid fluctuations',
      'Focus on nutrient-dense foods rather than "eating for two"',
      'Regular prenatal check-ups monitor healthy weight gain',
      'Discuss any concerns about weight gain with your healthcare provider'
    ]
  };
};

export default function PregnancyWeightGainCalculator() {
  const [result, setResult] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleCalculate = async (values: Record<string, any>) => {
    setIsLoading(true);
    
    try {
      const weightGainResult = calculatePregnancyWeightGain(
        values.prePregnancyWeight,
        values.height,
        values.currentWeight,
        values.gestationalWeeks,
        values.pregnancyType,
        values.weightUnit,
        values.heightUnit
      );
      
      setResult(weightGainResult);
    } catch (error) {
      console.error('Error calculating pregnancy weight gain:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'optimal': return 'from-green-50 to-green-100 dark:from-green-900 dark:to-green-800';
      case 'above': return 'from-orange-50 to-orange-100 dark:from-orange-900 dark:to-orange-800';
      case 'below': return 'from-blue-50 to-blue-100 dark:from-blue-900 dark:to-blue-800';
      default: return 'from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700';
    }
  };

  const getStatusMessage = (status: string) => {
    switch (status) {
      case 'optimal': return 'Your weight gain is within the recommended range';
      case 'above': return 'Your weight gain is above the recommended range';
      case 'below': return 'Your weight gain is below the recommended range';
      default: return 'Continue monitoring your weight gain';
    }
  };

  return (
    <>
      <SEO
        title="Pregnancy Weight Gain Calculator - Track Healthy Weight During Pregnancy"
        description="Calculate healthy weight gain during pregnancy based on your pre-pregnancy BMI. Track your progress and get personalized recommendations for a healthy pregnancy."
        keywords="pregnancy weight gain calculator, healthy weight gain pregnancy, pregnancy BMI, prenatal weight tracking, gestational weight gain"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Pregnancy Weight Gain Calculator
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Track your pregnancy weight gain and ensure you're within healthy ranges based on your pre-pregnancy BMI and pregnancy type.
            </p>
          </div>

          <CalculatorForm 
            fields={fields}
            onSubmit={handleCalculate}
            isLoading={isLoading}
          />

          {result && (
            <div className="mt-8 space-y-6">
              {/* Status Overview */}
              <Card className={`bg-gradient-to-r ${getStatusColor(result.status)} border-0`}>
                <CardContent className="p-8 text-center">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                    Current Weight Gain: <span className="text-primary">{result.currentGain} kg</span>
                  </h3>
                  <p className="text-lg text-gray-700 dark:text-gray-300 mb-2">
                    {getStatusMessage(result.status)}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400">
                    Pre-pregnancy BMI: {result.prePregnancyBMI} ({result.bmiCategory})
                  </p>
                </CardContent>
              </Card>

              {/* Weight Gain Breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardContent className="p-6">
                    <h4 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">Recommended Weight Gain</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <span className="text-gray-600 dark:text-gray-400">Minimum:</span>
                        <span className="font-semibold text-gray-900 dark:text-gray-100">{result.recommendedGain.min} kg</span>
                      </div>
                      <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <span className="text-gray-600 dark:text-gray-400">Maximum:</span>
                        <span className="font-semibold text-gray-900 dark:text-gray-100">{result.recommendedGain.max} kg</span>
                      </div>
                      <div className="flex justify-between p-3 bg-primary-50 dark:bg-primary-900 rounded-lg">
                        <span className="text-gray-600 dark:text-gray-400">Weekly Target:</span>
                        <span className="font-semibold text-gray-900 dark:text-gray-100">{result.recommendedWeeklyGain} kg/week</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h4 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">Progress Tracking</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <span className="text-gray-600 dark:text-gray-400">Current Week:</span>
                        <span className="font-semibold text-gray-900 dark:text-gray-100">{result.gestationalWeeks || 0}</span>
                      </div>
                      <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <span className="text-gray-600 dark:text-gray-400">Expected Gain:</span>
                        <span className="font-semibold text-gray-900 dark:text-gray-100">{result.expectedGain} kg</span>
                      </div>
                      <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <span className="text-gray-600 dark:text-gray-400">Weeks Remaining:</span>
                        <span className="font-semibold text-gray-900 dark:text-gray-100">{result.remainingWeeks}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Visual Progress */}
              <Card>
                <CardContent className="p-6">
                  <h4 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">Weight Gain Progress</h4>
                  <div className="relative">
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-gray-600 dark:text-gray-400">0 kg</span>
                      <span className="text-sm text-gray-600 dark:text-gray-400">{result.recommendedGain.max} kg</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4">
                      {/* Recommended range */}
                      <div 
                        className="bg-green-200 dark:bg-green-800 h-4 rounded-full absolute"
                        style={{ 
                          left: `${(result.recommendedGain.min / result.recommendedGain.max) * 100}%`,
                          width: `${((result.recommendedGain.max - result.recommendedGain.min) / result.recommendedGain.max) * 100}%`
                        }}
                      ></div>
                      {/* Current progress */}
                      <div 
                        className={`h-4 rounded-full transition-all duration-500 ${
                          result.status === 'optimal' ? 'bg-green-500' :
                          result.status === 'above' ? 'bg-orange-500' : 'bg-blue-500'
                        }`}
                        style={{ width: `${Math.min((result.currentGain / result.recommendedGain.max) * 100, 100)}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between mt-2 text-sm">
                      <span className="text-green-600 dark:text-green-400">Recommended Range</span>
                      <span className={`font-semibold ${
                        result.status === 'optimal' ? 'text-green-600 dark:text-green-400' :
                        result.status === 'above' ? 'text-orange-600 dark:text-orange-400' : 'text-blue-600 dark:text-blue-400'
                      }`}>
                        Current: {result.currentGain} kg
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Recommendations */}
              {result.recommendations && (
                <Card>
                  <CardContent className="p-6">
                    <h4 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">Weight Gain Guidelines</h4>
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
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Healthy Pregnancy Weight Gain</h2>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Weight Gain Guidelines by BMI</h3>
                    <div className="space-y-3">
                      <div className="bg-blue-50 dark:bg-blue-900 p-4 rounded-lg">
                        <h4 className="font-semibold text-blue-800 dark:text-blue-200">Underweight (BMI &lt; 18.5)</h4>
                        <p className="text-sm text-blue-700 dark:text-blue-300">Recommended: 12.5-18 kg total</p>
                      </div>
                      <div className="bg-green-50 dark:bg-green-900 p-4 rounded-lg">
                        <h4 className="font-semibold text-green-800 dark:text-green-200">Normal Weight (BMI 18.5-24.9)</h4>
                        <p className="text-sm text-green-700 dark:text-green-300">Recommended: 11.5-16 kg total</p>
                      </div>
                      <div className="bg-orange-50 dark:bg-orange-900 p-4 rounded-lg">
                        <h4 className="font-semibold text-orange-800 dark:text-orange-200">Overweight (BMI 25-29.9)</h4>
                        <p className="text-sm text-orange-700 dark:text-orange-300">Recommended: 7-11.5 kg total</p>
                      </div>
                      <div className="bg-red-50 dark:bg-red-900 p-4 rounded-lg">
                        <h4 className="font-semibold text-red-800 dark:text-red-200">Obese (BMI ≥ 30)</h4>
                        <p className="text-sm text-red-700 dark:text-red-300">Recommended: 5-9 kg total</p>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Where the Weight Goes</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Pregnancy weight gain supports your baby's growth and your body's changes:
                    </p>
                    <ul className="text-gray-600 dark:text-gray-400 space-y-2">
                      <li>• <strong>Baby:</strong> 3-3.5 kg</li>
                      <li>• <strong>Placenta:</strong> 0.5-0.7 kg</li>
                      <li>• <strong>Amniotic fluid:</strong> 0.8-1 kg</li>
                      <li>• <strong>Uterus growth:</strong> 0.9 kg</li>
                      <li>• <strong>Breast tissue:</strong> 0.4-1.4 kg</li>
                      <li>• <strong>Blood volume:</strong> 1.2-1.8 kg</li>
                      <li>• <strong>Fat and protein stores:</strong> 2.7-3.6 kg</li>
                    </ul>
                  </div>
                </div>
                
                <div className="mt-8">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Healthy Weight Gain Tips</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">Nutrition Focus</h4>
                      <ul className="text-gray-600 dark:text-gray-400 space-y-1">
                        <li>• Eat nutrient-dense foods</li>
                        <li>• Include protein at every meal</li>
                        <li>• Choose whole grains over refined</li>
                        <li>• Eat plenty of fruits and vegetables</li>
                        <li>• Stay hydrated with water</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">Activity Guidelines</h4>
                      <ul className="text-gray-600 dark:text-gray-400 space-y-1">
                        <li>• Aim for 150 minutes moderate exercise weekly</li>
                        <li>• Include prenatal yoga or stretching</li>
                        <li>• Walking is excellent low-impact exercise</li>
                        <li>• Avoid high-risk activities</li>
                        <li>• Listen to your body and rest when needed</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="mt-8 bg-yellow-50 dark:bg-yellow-900 border border-yellow-200 dark:border-yellow-700 rounded-lg p-6">
                  <h4 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">Medical Guidance</h4>
                  <p className="text-yellow-800 dark:text-yellow-200 text-sm">
                    These are general guidelines based on BMI categories. Your healthcare provider may recommend different targets based on your individual health status, medical history, and pregnancy complications. Always follow your doctor's specific recommendations for your pregnancy.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
