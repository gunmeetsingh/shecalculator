import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import SEO from "@/components/SEO";
import AdSenseSlot from "@/components/AdSenseSlot";
import { TrendingUp, Scale, Baby, AlertTriangle, CheckCircle } from "lucide-react";

interface WeightGainResult {
  preBMI: number;
  bmiCategory: string;
  recommendedGain: { min: number; max: number };
  currentWeek: number;
  expectedGainToDate: { min: number; max: number };
  actualGain: number;
  status: string;
  statusColor: string;
  statusIcon: any;
  trimesterBreakdown: {
    first: number;
    secondThird: number;
  };
}

export default function PregnancyWeightGainCalculator() {
  const [height, setHeight] = useState("");
  const [preWeight, setPreWeight] = useState("");
  const [currentWeight, setCurrentWeight] = useState("");
  const [weeks, setWeeks] = useState("");
  const [heightUnit, setHeightUnit] = useState("cm");
  const [weightUnit, setWeightUnit] = useState("kg");
  const [pregnancyType, setPregnancyType] = useState("single");
  const [result, setResult] = useState<WeightGainResult | null>(null);

  const calculateWeightGain = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!height || !preWeight || !currentWeight || !weeks) return;

    // Convert to metric
    let heightInM = parseFloat(height);
    let preWeightKg = parseFloat(preWeight);
    let currentWeightKg = parseFloat(currentWeight);
    const currentWeek = parseInt(weeks);

    if (heightUnit === "ft") {
      heightInM = heightInM * 0.3048;
    } else {
      heightInM = heightInM / 100;
    }

    if (weightUnit === "lbs") {
      preWeightKg = preWeightKg * 0.453592;
      currentWeightKg = currentWeightKg * 0.453592;
    }

    // Calculate pre-pregnancy BMI
    const preBMI = preWeightKg / (heightInM * heightInM);

    // Determine BMI category and recommended weight gain (for singleton pregnancy)
    let bmiCategory: string;
    let recommendedGain: { min: number; max: number };
    let trimesterBreakdown: { first: number; secondThird: number };

    if (preBMI < 18.5) {
      bmiCategory = "Underweight";
      recommendedGain = pregnancyType === "twins" ? { min: 23, max: 28 } : { min: 12.5, max: 18 };
      trimesterBreakdown = { first: 2.3, secondThird: 0.5 };
    } else if (preBMI < 25) {
      bmiCategory = "Normal Weight";
      recommendedGain = pregnancyType === "twins" ? { min: 17, max: 25 } : { min: 11.5, max: 16 };
      trimesterBreakdown = { first: 1.6, secondThird: 0.4 };
    } else if (preBMI < 30) {
      bmiCategory = "Overweight";
      recommendedGain = pregnancyType === "twins" ? { min: 14, max: 23 } : { min: 7, max: 11.5 };
      trimesterBreakdown = { first: 0.9, secondThird: 0.3 };
    } else {
      bmiCategory = "Obese";
      recommendedGain = pregnancyType === "twins" ? { min: 11, max: 19 } : { min: 5, max: 9 };
      trimesterBreakdown = { first: 0.9, secondThird: 0.2 };
    }

    // Calculate expected weight gain to date
    let expectedGainToDate: { min: number; max: number };
    
    if (currentWeek <= 12) {
      // First trimester
      const weeklyGain = trimesterBreakdown.first / 12;
      expectedGainToDate = {
        min: weeklyGain * currentWeek,
        max: weeklyGain * currentWeek + 1
      };
    } else {
      // Second/Third trimester
      const firstTrimesterGain = trimesterBreakdown.first;
      const remainingWeeks = currentWeek - 12;
      const weeklyGain = trimesterBreakdown.secondThird;
      
      expectedGainToDate = {
        min: firstTrimesterGain + (weeklyGain * remainingWeeks),
        max: firstTrimesterGain + (weeklyGain * remainingWeeks) + 2
      };
    }

    // Actual weight gain
    const actualGain = currentWeightKg - preWeightKg;

    // Determine status
    let status: string;
    let statusColor: string;
    let statusIcon: any;

    if (actualGain < expectedGainToDate.min - 1) {
      status = "Below recommended range";
      statusColor = "text-blue-600 dark:text-blue-400";
      statusIcon = AlertTriangle;
    } else if (actualGain > expectedGainToDate.max + 1) {
      status = "Above recommended range";
      statusColor = "text-orange-600 dark:text-orange-400";
      statusIcon = AlertTriangle;
    } else {
      status = "Within healthy range";
      statusColor = "text-green-600 dark:text-green-400";
      statusIcon = CheckCircle;
    }

    setResult({
      preBMI: Math.round(preBMI * 10) / 10,
      bmiCategory,
      recommendedGain,
      currentWeek,
      expectedGainToDate: {
        min: Math.round(expectedGainToDate.min * 10) / 10,
        max: Math.round(expectedGainToDate.max * 10) / 10
      },
      actualGain: Math.round(actualGain * 10) / 10,
      status,
      statusColor,
      statusIcon,
      trimesterBreakdown
    });
  };

  return (
    <>
      <SEO
        title="Pregnancy Weight Gain Calculator - Track Healthy Weight Gain"
        description="Calculate healthy pregnancy weight gain based on your pre-pregnancy BMI. Track your weight gain progress and get personalized recommendations."
        keywords="pregnancy weight gain calculator, healthy pregnancy weight, BMI pregnancy, weight gain tracking"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <TrendingUp className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              Pregnancy Weight Gain Calculator
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Track your pregnancy weight gain and ensure it stays within healthy guidelines for you and your baby
            </p>
          </div>

          {/* Calculator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-center">Calculate Your Weight Gain</CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <form onSubmit={calculateWeightGain} className="space-y-6">
                {/* Unit Selection */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Height Unit
                    </Label>
                    <Select value={heightUnit} onValueChange={setHeightUnit}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cm">Centimeters (cm)</SelectItem>
                        <SelectItem value="ft">Feet (ft)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Weight Unit
                    </Label>
                    <Select value={weightUnit} onValueChange={setWeightUnit}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="kg">Kilograms (kg)</SelectItem>
                        <SelectItem value="lbs">Pounds (lbs)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Height */}
                  <div>
                    <Label htmlFor="height" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Height * ({heightUnit})
                    </Label>
                    <Input
                      type="number"
                      id="height"
                      value={height}
                      onChange={(e) => setHeight(e.target.value)}
                      placeholder={heightUnit === "cm" ? "Enter height in cm" : "Enter height in feet"}
                      step="0.1"
                      required
                    />
                  </div>

                  {/* Pregnancy Type */}
                  <div>
                    <Label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Pregnancy Type
                    </Label>
                    <Select value={pregnancyType} onValueChange={setPregnancyType}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="single">Single Baby</SelectItem>
                        <SelectItem value="twins">Twins</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Pre-pregnancy Weight */}
                  <div>
                    <Label htmlFor="preWeight" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Pre-pregnancy Weight * ({weightUnit})
                    </Label>
                    <Input
                      type="number"
                      id="preWeight"
                      value={preWeight}
                      onChange={(e) => setPreWeight(e.target.value)}
                      placeholder="Before pregnancy"
                      step="0.1"
                      required
                    />
                  </div>

                  {/* Current Weight */}
                  <div>
                    <Label htmlFor="currentWeight" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Current Weight * ({weightUnit})
                    </Label>
                    <Input
                      type="number"
                      id="currentWeight"
                      value={currentWeight}
                      onChange={(e) => setCurrentWeight(e.target.value)}
                      placeholder="Current weight"
                      step="0.1"
                      required
                    />
                  </div>

                  {/* Current Week */}
                  <div>
                    <Label htmlFor="weeks" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Current Week *
                    </Label>
                    <Input
                      type="number"
                      id="weeks"
                      value={weeks}
                      onChange={(e) => setWeeks(e.target.value)}
                      placeholder="Pregnancy week"
                      min="1"
                      max="42"
                      required
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-primary-500 hover:bg-primary-600 text-white py-3 rounded-lg font-semibold"
                >
                  Calculate Weight Gain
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
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="border-l-4 border-l-blue-500">
                  <CardContent className="p-6 text-center">
                    <Scale className="h-12 w-12 text-blue-500 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Pre-pregnancy BMI</h3>
                    <p className="text-xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                      {result.preBMI}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{result.bmiCategory}</p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-primary-500">
                  <CardContent className="p-6 text-center">
                    <TrendingUp className="h-12 w-12 text-primary-500 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Actual Gain</h3>
                    <p className="text-xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                      {result.actualGain} {weightUnit === "kg" ? "kg" : "lbs"}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">At week {result.currentWeek}</p>
                  </CardContent>
                </Card>

                <Card className={`border-l-4 ${result.statusColor.includes('green') ? 'border-l-green-500' : result.statusColor.includes('orange') ? 'border-l-orange-500' : 'border-l-blue-500'}`}>
                  <CardContent className="p-6 text-center">
                    <result.statusIcon className={`h-12 w-12 mx-auto mb-4 ${result.statusColor.replace('text-', '')}`} />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Status</h3>
                    <p className={`text-sm font-bold mb-2 ${result.statusColor}`}>
                      {result.status}
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Detailed Breakdown */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-center">Weight Gain Guidelines</CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Current Progress */}
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                        Your Progress (Week {result.currentWeek})
                      </h3>
                      
                      <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 mb-4">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-gray-700 dark:text-gray-300">Expected Range:</span>
                          <span className="font-semibold text-gray-900 dark:text-gray-100">
                            {result.expectedGainToDate.min} - {result.expectedGainToDate.max} {weightUnit === "kg" ? "kg" : "lbs"}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-700 dark:text-gray-300">Your Gain:</span>
                          <span className={`font-semibold ${result.statusColor}`}>
                            {result.actualGain} {weightUnit === "kg" ? "kg" : "lbs"}
                          </span>
                        </div>
                      </div>

                      <div className="bg-blue-50 dark:bg-blue-900 rounded-lg p-4">
                        <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">
                          Total Recommended Gain
                        </h4>
                        <p className="text-blue-700 dark:text-blue-300">
                          {result.recommendedGain.min} - {result.recommendedGain.max} {weightUnit === "kg" ? "kg" : "lbs"}
                        </p>
                        <p className="text-sm text-blue-600 dark:text-blue-400 mt-1">
                          For {result.bmiCategory.toLowerCase()} BMI ({pregnancyType} pregnancy)
                        </p>
                      </div>
                    </div>

                    {/* Guidelines by Trimester */}
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                        Guidelines by Trimester
                      </h3>
                      
                      <div className="space-y-4">
                        <div className="bg-green-50 dark:bg-green-900 rounded-lg p-4">
                          <h4 className="font-semibold text-green-800 dark:text-green-200 mb-2">
                            First Trimester (1-12 weeks)
                          </h4>
                          <p className="text-green-700 dark:text-green-300">
                            Total: {result.trimesterBreakdown.first} {weightUnit === "kg" ? "kg" : "lbs"}
                          </p>
                          <p className="text-sm text-green-600 dark:text-green-400">
                            Most women gain 1-4 lbs total
                          </p>
                        </div>

                        <div className="bg-purple-50 dark:bg-purple-900 rounded-lg p-4">
                          <h4 className="font-semibold text-purple-800 dark:text-purple-200 mb-2">
                            Second & Third Trimester
                          </h4>
                          <p className="text-purple-700 dark:text-purple-300">
                            Weekly: {result.trimesterBreakdown.secondThird} {weightUnit === "kg" ? "kg" : "lbs"}/week
                          </p>
                          <p className="text-sm text-purple-600 dark:text-purple-400">
                            Steady, consistent gain
                          </p>
                        </div>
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
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Understanding Pregnancy Weight Gain</h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Why Weight Gain Guidelines Matter</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Appropriate weight gain during pregnancy is important for your health and your baby's development. Too little or too much weight gain can lead to complications.
                  </p>
                  
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Where the Weight Goes</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400">
                    <li>Baby: 3-4 kg (7-8 lbs)</li>
                    <li>Placenta: 0.5-1 kg (1-2 lbs)</li>
                    <li>Amniotic fluid: 1 kg (2 lbs)</li>
                    <li>Breast tissue: 1 kg (2 lbs)</li>
                    <li>Blood volume: 1-1.5 kg (2-3 lbs)</li>
                    <li>Fat stores: 2-4 kg (4-9 lbs)</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Tips for Healthy Weight Gain</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400 mb-4">
                    <li>Focus on nutrient-dense foods</li>
                    <li>Stay active with doctor approval</li>
                    <li>Monitor weight gain regularly</li>
                    <li>Stay hydrated</li>
                    <li>Get adequate sleep</li>
                  </ul>
                  
                  <div className="bg-yellow-50 dark:bg-yellow-900 border border-yellow-200 dark:border-yellow-700 rounded-lg p-4">
                    <p className="text-sm text-yellow-800 dark:text-yellow-200">
                      <AlertTriangle className="h-4 w-4 inline mr-2" />
                      <strong>Important:</strong> Always discuss your weight gain with your healthcare provider, especially if you have concerns or medical conditions.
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
