import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import SEO from "@/components/SEO";
import AdSenseSlot from "@/components/AdSenseSlot";
import { Zap, TrendingUp, TrendingDown, Minus } from "lucide-react";

interface TDEEResult {
  bmr: number;
  tdee: number;
  activityLevel: string;
  goals: {
    maintain: number;
    mildLoss: number;
    moderateLoss: number;
    aggressiveLoss: number;
    mildGain: number;
    moderateGain: number;
  };
}

export default function TDEECalculator() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [age, setAge] = useState("");
  const [heightUnit, setHeightUnit] = useState("cm");
  const [weightUnit, setWeightUnit] = useState("kg");
  const [activityLevel, setActivityLevel] = useState("sedentary");
  const [result, setResult] = useState<TDEEResult | null>(null);

  const activityMultipliers = {
    sedentary: { value: 1.2, label: "Sedentary (little to no exercise)" },
    light: { value: 1.375, label: "Light (light exercise 1-3 days/week)" },
    moderate: { value: 1.55, label: "Moderate (moderate exercise 3-5 days/week)" },
    very: { value: 1.725, label: "Very Active (hard exercise 6-7 days/week)" },
    extra: { value: 1.9, label: "Extra Active (very hard exercise/physical job)" }
  };

  const calculateTDEE = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!height || !weight || !age) return;

    // Convert to metric
    let heightInCm = parseFloat(height);
    let weightInKg = parseFloat(weight);
    const ageInYears = parseFloat(age);

    if (heightUnit === "ft") {
      heightInCm = heightInCm * 30.48;
    }
    if (weightUnit === "lbs") {
      weightInKg = weightInKg * 0.453592;
    }

    // Mifflin-St Jeor Equation for women
    const bmr = (10 * weightInKg) + (6.25 * heightInCm) - (5 * ageInYears) - 161;
    const tdee = bmr * activityMultipliers[activityLevel as keyof typeof activityMultipliers].value;

    const goals = {
      maintain: Math.round(tdee),
      mildLoss: Math.round(tdee - 250),      // 0.25kg/week loss
      moderateLoss: Math.round(tdee - 500),  // 0.5kg/week loss
      aggressiveLoss: Math.round(tdee - 750), // 0.75kg/week loss
      mildGain: Math.round(tdee + 250),      // 0.25kg/week gain
      moderateGain: Math.round(tdee + 500)   // 0.5kg/week gain
    };

    setResult({
      bmr: Math.round(bmr),
      tdee: Math.round(tdee),
      activityLevel: activityMultipliers[activityLevel as keyof typeof activityMultipliers].label,
      goals
    });
  };

  return (
    <>
      <SEO
        title="TDEE Calculator for Women - Total Daily Energy Expenditure"
        description="Calculate your Total Daily Energy Expenditure (TDEE) with our comprehensive calculator designed for women. Get personalized calorie goals for weight loss, maintenance, or gain."
        keywords="TDEE calculator women, total daily energy expenditure, calorie calculator, weight loss calories, maintenance calories"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <Zap className="h-16 w-16 text-yellow-500 mx-auto mb-4" />
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              TDEE Calculator for Women
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Calculate your Total Daily Energy Expenditure and get personalized calorie goals for your health and fitness objectives
            </p>
          </div>

          {/* Calculator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-center">Calculate Your TDEE</CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <form onSubmit={calculateTDEE} className="space-y-6">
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

                {/* Activity Level */}
                <div>
                  <Label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Activity Level *
                  </Label>
                  <Select value={activityLevel} onValueChange={setActivityLevel}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sedentary">Sedentary (little to no exercise)</SelectItem>
                      <SelectItem value="light">Light (light exercise 1-3 days/week)</SelectItem>
                      <SelectItem value="moderate">Moderate (moderate exercise 3-5 days/week)</SelectItem>
                      <SelectItem value="very">Very Active (hard exercise 6-7 days/week)</SelectItem>
                      <SelectItem value="extra">Extra Active (very hard exercise/physical job)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-primary-500 hover:bg-primary-600 text-white py-3 rounded-lg font-semibold"
                >
                  Calculate TDEE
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
              {/* Main Results */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-l-4 border-l-orange-500">
                  <CardContent className="p-6 text-center">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Basal Metabolic Rate (BMR)</h3>
                    <p className="text-3xl font-bold text-orange-600 dark:text-orange-400 mb-2">{result.bmr}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">calories at rest</p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-yellow-500">
                  <CardContent className="p-6 text-center">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Total Daily Energy Expenditure</h3>
                    <p className="text-3xl font-bold text-yellow-600 dark:text-yellow-400 mb-2">{result.tdee}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">calories per day</p>
                  </CardContent>
                </Card>
              </div>

              {/* Calorie Goals */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-center">Personalized Calorie Goals</CardTitle>
                  <p className="text-center text-sm text-gray-600 dark:text-gray-400">
                    Based on your activity level: {result.activityLevel}
                  </p>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {/* Weight Loss Goals */}
                    <div className="space-y-3">
                      <h3 className="font-semibold text-gray-900 dark:text-gray-100 text-center">Weight Loss</h3>
                      
                      <div className="bg-red-50 dark:bg-red-900 rounded-lg p-4 text-center">
                        <div className="flex items-center justify-center mb-2">
                          <TrendingDown className="h-5 w-5 text-red-500 mr-2" />
                          <span className="font-medium text-gray-900 dark:text-gray-100">Aggressive Loss</span>
                        </div>
                        <p className="text-2xl font-bold text-red-600 dark:text-red-400">{result.goals.aggressiveLoss}</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">0.75 kg/week</p>
                      </div>
                      
                      <div className="bg-orange-50 dark:bg-orange-900 rounded-lg p-4 text-center">
                        <div className="flex items-center justify-center mb-2">
                          <TrendingDown className="h-5 w-5 text-orange-500 mr-2" />
                          <span className="font-medium text-gray-900 dark:text-gray-100">Moderate Loss</span>
                        </div>
                        <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">{result.goals.moderateLoss}</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">0.5 kg/week</p>
                      </div>
                      
                      <div className="bg-yellow-50 dark:bg-yellow-900 rounded-lg p-4 text-center">
                        <div className="flex items-center justify-center mb-2">
                          <TrendingDown className="h-5 w-5 text-yellow-500 mr-2" />
                          <span className="font-medium text-gray-900 dark:text-gray-100">Mild Loss</span>
                        </div>
                        <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">{result.goals.mildLoss}</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">0.25 kg/week</p>
                      </div>
                    </div>

                    {/* Maintenance */}
                    <div className="space-y-3">
                      <h3 className="font-semibold text-gray-900 dark:text-gray-100 text-center">Maintenance</h3>
                      
                      <div className="bg-green-50 dark:bg-green-900 rounded-lg p-6 text-center">
                        <div className="flex items-center justify-center mb-2">
                          <Minus className="h-5 w-5 text-green-500 mr-2" />
                          <span className="font-medium text-gray-900 dark:text-gray-100">Maintain Weight</span>
                        </div>
                        <p className="text-3xl font-bold text-green-600 dark:text-green-400">{result.goals.maintain}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Current weight</p>
                      </div>
                    </div>

                    {/* Weight Gain Goals */}
                    <div className="space-y-3">
                      <h3 className="font-semibold text-gray-900 dark:text-gray-100 text-center">Weight Gain</h3>
                      
                      <div className="bg-blue-50 dark:bg-blue-900 rounded-lg p-4 text-center">
                        <div className="flex items-center justify-center mb-2">
                          <TrendingUp className="h-5 w-5 text-blue-500 mr-2" />
                          <span className="font-medium text-gray-900 dark:text-gray-100">Mild Gain</span>
                        </div>
                        <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{result.goals.mildGain}</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">0.25 kg/week</p>
                      </div>
                      
                      <div className="bg-purple-50 dark:bg-purple-900 rounded-lg p-4 text-center">
                        <div className="flex items-center justify-center mb-2">
                          <TrendingUp className="h-5 w-5 text-purple-500 mr-2" />
                          <span className="font-medium text-gray-900 dark:text-gray-100">Moderate Gain</span>
                        </div>
                        <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">{result.goals.moderateGain}</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">0.5 kg/week</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Educational Content */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Understanding TDEE for Women</h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">What is TDEE?</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Total Daily Energy Expenditure (TDEE) is the total number of calories you burn in a day, including your BMR plus calories burned through physical activity.
                  </p>
                  
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Components of TDEE</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400">
                    <li><strong>BMR (60-75%):</strong> Basic body functions</li>
                    <li><strong>TEF (8-15%):</strong> Thermic effect of food</li>
                    <li><strong>NEAT (15-30%):</strong> Non-exercise activity</li>
                    <li><strong>Exercise (15-30%):</strong> Planned physical activity</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Using Your TDEE</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400 mb-4">
                    <li>Use as a starting point for calorie goals</li>
                    <li>Adjust based on your actual results</li>
                    <li>Consider your lifestyle and stress levels</li>
                    <li>Account for hormonal changes</li>
                  </ul>
                  
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">For Women Specifically</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400">
                    <li>Menstrual cycle affects metabolism</li>
                    <li>Lower muscle mass typically means lower TDEE</li>
                    <li>Hormonal changes during menopause</li>
                    <li>Pregnancy and breastfeeding increase needs</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
