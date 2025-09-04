import { useState } from "react";
import SEO from "@/components/SEO";
import CalculatorForm from "@/components/CalculatorForm";
import { Card, CardContent } from "@/components/ui/card";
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
    name: "age",
    label: "Age",
    type: "number",
    placeholder: "Enter your age",
    min: 1,
    max: 120,
    required: true
  },
  {
    name: "bodyFrame",
    label: "Body Frame",
    type: "select",
    options: [
      { value: "small", label: "Small Frame" },
      { value: "medium", label: "Medium Frame" },
      { value: "large", label: "Large Frame" },
    ],
    required: true,
    description: "Small: wrist circumference < 6.25 inches, Large: > 6.75 inches"
  }
];

const calculateIdealWeight = (height: number, heightUnit: string, gender: string, age: number, bodyFrame: string) => {
  let heightCm = height;
  if (heightUnit === 'ft') {
    heightCm = height * 30.48;
  }

  // Hamwi method
  let idealWeight: number;
  if (gender === 'female') {
    idealWeight = 45.5 + 2.3 * ((heightCm / 2.54) - 60);
  } else {
    idealWeight = 48 + 2.7 * ((heightCm / 2.54) - 60);
  }

  // Adjust for body frame
  const frameAdjustments = {
    small: 0.9,
    medium: 1.0,
    large: 1.1
  };
  
  idealWeight *= frameAdjustments[bodyFrame as keyof typeof frameAdjustments];

  // Calculate healthy weight range (BMI 18.5-24.9)
  const heightM = heightCm / 100;
  const minWeight = 18.5 * heightM * heightM;
  const maxWeight = 24.9 * heightM * heightM;

  // Multiple formulas for comparison
  const robinsonWeight = gender === 'female' 
    ? 49 + 1.7 * ((heightCm / 2.54) - 60)
    : 52 + 1.9 * ((heightCm / 2.54) - 60);

  const millerWeight = gender === 'female'
    ? 53.1 + 1.36 * ((heightCm / 2.54) - 60)
    : 56.2 + 1.41 * ((heightCm / 2.54) - 60);

  return {
    hamwiWeight: Math.round(idealWeight),
    robinsonWeight: Math.round(robinsonWeight),
    millerWeight: Math.round(millerWeight),
    healthyRange: {
      min: Math.round(minWeight),
      max: Math.round(maxWeight)
    },
    recommendations: [
      'Ideal weight varies based on individual factors like muscle mass and bone density',
      'Focus on overall health rather than achieving a specific number',
      'Consult with healthcare professionals for personalized weight goals',
      'Consider body composition alongside weight for better health assessment'
    ]
  };
};

export default function IdealWeightCalculator() {
  const [result, setResult] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleCalculate = async (values: Record<string, any>) => {
    setIsLoading(true);
    
    try {
      const idealWeightResult = calculateIdealWeight(
        values.height,
        values.heightUnit,
        values.gender,
        values.age,
        values.bodyFrame
      );
      
      setResult(idealWeightResult);
    } catch (error) {
      console.error('Error calculating ideal weight:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <SEO
        title="Ideal Weight Calculator - Find Your Healthy Weight Range"
        description="Calculate your ideal weight using multiple scientifically-validated formulas. Find your healthy weight range based on height, age, gender, and body frame."
        keywords="ideal weight calculator, healthy weight range, target weight, Hamwi formula, Robinson formula, Miller formula"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Ideal Weight Calculator
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Calculate your ideal weight using multiple scientific formulas. Find your healthy weight range based on your height, gender, age, and body frame.
            </p>
          </div>

          <CalculatorForm 
            fields={fields}
            onSubmit={handleCalculate}
            isLoading={isLoading}
          />

          {result && (
            <div className="mt-8 space-y-6">
              <Card className="bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900 dark:to-green-800 border-0">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 text-center mb-6">Your Ideal Weight Estimates</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center bg-white dark:bg-gray-800 rounded-lg p-4">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Hamwi Formula</h4>
                      <p className="text-2xl font-bold text-green-600 dark:text-green-400">{result.hamwiWeight} kg</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Adjusted for body frame</p>
                    </div>
                    
                    <div className="text-center bg-white dark:bg-gray-800 rounded-lg p-4">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Robinson Formula</h4>
                      <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{result.robinsonWeight} kg</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Based on height & gender</p>
                    </div>
                    
                    <div className="text-center bg-white dark:bg-gray-800 rounded-lg p-4">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Miller Formula</h4>
                      <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">{result.millerWeight} kg</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Modified calculation</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-8">
                  <h4 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">Healthy Weight Range (BMI 18.5-24.9)</h4>
                  <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 text-center">
                    <p className="text-lg text-gray-600 dark:text-gray-400 mb-2">Based on your height, a healthy weight range is:</p>
                    <p className="text-2xl font-bold text-primary">
                      {result.healthyRange.min} kg - {result.healthyRange.max} kg
                    </p>
                  </div>
                </CardContent>
              </Card>

              {result.recommendations && (
                <Card>
                  <CardContent className="p-6">
                    <h4 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">Important Considerations</h4>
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
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Understanding Ideal Weight</h2>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Multiple Formulas</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Different formulas exist because "ideal" weight varies based on many factors. We use three scientifically-validated formulas:
                    </p>
                    <ul className="text-gray-600 dark:text-gray-400 space-y-2">
                      <li><strong>Hamwi Formula:</strong> Developed for drug dosing, adjusted for body frame</li>
                      <li><strong>Robinson Formula:</strong> Modification of the Devine formula</li>
                      <li><strong>Miller Formula:</strong> Another widely-used variation</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Factors to Consider</h3>
                    <ul className="text-gray-600 dark:text-gray-400 space-y-2">
                      <li>• <strong>Muscle mass:</strong> Athletes may weigh more due to muscle</li>
                      <li>• <strong>Bone density:</strong> Varies between individuals</li>
                      <li>• <strong>Age:</strong> Metabolism and body composition change</li>
                      <li>• <strong>Ethnicity:</strong> Different populations have varying healthy ranges</li>
                      <li>• <strong>Health status:</strong> Medical conditions affect ideal weight</li>
                    </ul>
                  </div>
                </div>
                
                <div className="mt-8">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Body Frame Assessment</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    To determine your body frame size, measure your wrist circumference at the narrowest point:
                  </p>
                  <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-gray-100">Small Frame</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Wrist &lt; 6.25 inches (15.9 cm)</p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-gray-100">Medium Frame</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Wrist 6.25-6.75 inches (15.9-17.1 cm)</p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-gray-100">Large Frame</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Wrist &gt; 6.75 inches (17.1 cm)</p>
                      </div>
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
