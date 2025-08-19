import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import SEO from "@/components/SEO";
import AdSenseSlot from "@/components/AdSenseSlot";
import { Flame, Info } from "lucide-react";

interface BMRResult {
  bmr: number;
  description: string;
  activityLevels: {
    sedentary: number;
    light: number;
    moderate: number;
    very: number;
    extra: number;
  };
}

export default function BMRCalculator() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [age, setAge] = useState("");
  const [heightUnit, setHeightUnit] = useState("cm");
  const [weightUnit, setWeightUnit] = useState("kg");
  const [result, setResult] = useState<BMRResult | null>(null);

  const calculateBMR = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!height || !weight || !age) return;

    // Convert to metric
    let heightInCm = parseFloat(height);
    let weightInKg = parseFloat(weight);
    const ageInYears = parseFloat(age);

    if (heightUnit === "ft") {
      heightInCm = heightInCm * 30.48; // feet to cm
    }

    if (weightUnit === "lbs") {
      weightInKg = weightInKg * 0.453592; // pounds to kg
    }

    // Mifflin-St Jeor Equation for women
    const bmr = (10 * weightInKg) + (6.25 * heightInCm) - (5 * ageInYears) - 161;

    const activityLevels = {
      sedentary: Math.round(bmr * 1.2),
      light: Math.round(bmr * 1.375),
      moderate: Math.round(bmr * 1.55),
      very: Math.round(bmr * 1.725),
      extra: Math.round(bmr * 1.9)
    };

    setResult({
      bmr: Math.round(bmr),
      description: "Your Basal Metabolic Rate represents the minimum calories your body needs to function at rest.",
      activityLevels
    });
  };

  return (
    <>
      <SEO
        title="BMR Calculator for Women - Basal Metabolic Rate Calculator"
        description="Calculate your Basal Metabolic Rate (BMR) with our women-specific calculator. Get accurate daily calorie needs based on your activity level."
        keywords="BMR calculator women, basal metabolic rate, metabolism calculator, daily calories, women's health"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <Flame className="h-16 w-16 text-orange-500 mx-auto mb-4" />
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              BMR Calculator for Women
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Calculate your Basal Metabolic Rate to understand your daily calorie needs and optimize your nutrition plan
            </p>
          </div>

          {/* Calculator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-center">Calculate Your BMR</CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <form onSubmit={calculateBMR} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Height Input */}
                  <div>
                    <Label htmlFor="height" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Height *
                    </Label>
                    <div className="flex space-x-2">
                      <Input
                        type="number"
                        id="height"
                        value={height}
                        onChange={(e) => setHeight(e.target.value)}
                        placeholder={heightUnit === "cm" ? "Enter height in cm" : "Enter height in feet"}
                        step="0.1"
                        required
                        className="flex-1"
                      />
                      <Select value={heightUnit} onValueChange={setHeightUnit}>
                        <SelectTrigger className="w-20">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="cm">cm</SelectItem>
                          <SelectItem value="ft">ft</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Weight Input */}
                  <div>
                    <Label htmlFor="weight" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Weight *
                    </Label>
                    <div className="flex space-x-2">
                      <Input
                        type="number"
                        id="weight"
                        value={weight}
                        onChange={(e) => setWeight(e.target.value)}
                        placeholder={weightUnit === "kg" ? "Enter weight in kg" : "Enter weight in lbs"}
                        step="0.1"
                        required
                        className="flex-1"
                      />
                      <Select value={weightUnit} onValueChange={setWeightUnit}>
                        <SelectTrigger className="w-20">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="kg">kg</SelectItem>
                          <SelectItem value="lbs">lbs</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                {/* Age Input */}
                <div>
                  <Label htmlFor="age" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Age *
                  </Label>
                  <Input
                    type="number"
                    id="age"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    placeholder="Enter your age"
                    required
                    className="max-w-xs"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-primary-500 hover:bg-primary-600 text-white py-3 rounded-lg font-semibold"
                >
                  Calculate BMR
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Adsense Results Area */}
          <div className="mb-8">
            <AdSenseSlot slot="results" className="flex justify-center" />
          </div>

          {/* Results */}
          {result && (
            <div className="space-y-6 mb-8">
              {/* BMR Result */}
              <Card className="border-l-4 border-l-orange-500">
                <CardContent className="p-8">
                  <div className="text-center mb-6">
                    <Flame className="h-16 w-16 text-orange-500 mx-auto mb-4" />
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                      Your BMR: <span className="text-orange-600 dark:text-orange-400">{result.bmr}</span> calories/day
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400">{result.description}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Activity Levels */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-center">Daily Calorie Needs by Activity Level</CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center">
                      <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Sedentary</h3>
                      <p className="text-2xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                        {result.activityLevels.sedentary}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Little to no exercise</p>
                    </div>
                    
                    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center">
                      <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Light Activity</h3>
                      <p className="text-2xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                        {result.activityLevels.light}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Light exercise 1-3 days/week</p>
                    </div>
                    
                    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center">
                      <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Moderate Activity</h3>
                      <p className="text-2xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                        {result.activityLevels.moderate}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Moderate exercise 3-5 days/week</p>
                    </div>
                    
                    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center">
                      <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Very Active</h3>
                      <p className="text-2xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                        {result.activityLevels.very}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Hard exercise 6-7 days/week</p>
                    </div>
                    
                    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center md:col-span-2 lg:col-span-1">
                      <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Extra Active</h3>
                      <p className="text-2xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                        {result.activityLevels.extra}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Very hard exercise/physical job</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Educational Content */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Understanding BMR for Women</h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">What is BMR?</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Basal Metabolic Rate (BMR) is the number of calories your body needs to maintain basic physiological functions like breathing, circulation, and cell production while at rest.
                  </p>
                  
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Factors Affecting BMR</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400">
                    <li>Age - BMR decreases with age</li>
                    <li>Body composition - More muscle = higher BMR</li>
                    <li>Genetics</li>
                    <li>Hormones (especially thyroid)</li>
                    <li>Climate and temperature</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">How to Use Your BMR</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400 mb-4">
                    <li>Weight loss: Eat below your TDEE</li>
                    <li>Weight gain: Eat above your TDEE</li>
                    <li>Maintenance: Eat at your TDEE level</li>
                    <li>Never eat below your BMR long-term</li>
                  </ul>
                  
                  <div className="bg-blue-50 dark:bg-blue-900 border border-blue-200 dark:border-blue-700 rounded-lg p-4">
                    <p className="text-sm text-blue-800 dark:text-blue-200">
                      <Info className="h-4 w-4 inline mr-2" />
                      <strong>Note:</strong> This calculator uses the Mifflin-St Jeor equation, which is considered one of the most accurate for women.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
