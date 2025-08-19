import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { TrendingDown, AlertTriangle, CheckCircle } from "lucide-react";
import { Helmet } from "react-helmet";
import AdSenseSlot from "@/components/AdSenseSlot";
import { calculateTDEE } from "@/lib/calculatorUtils";

export default function TDEECalculator() {
  const [formData, setFormData] = useState({
    height: "",
    weight: "",
    age: "",
    activityLevel: "sedentary",
    heightUnit: "cm",
    weightUnit: "kg"
  });
  const [result, setResult] = useState<any>(null);
  const [errors, setErrors] = useState<string[]>([]);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: string[] = [];

    if (!formData.height) newErrors.push("Height is required");
    if (!formData.weight) newErrors.push("Weight is required");
    if (!formData.age) newErrors.push("Age is required");
    if (parseFloat(formData.height) <= 0) newErrors.push("Height must be greater than 0");
    if (parseFloat(formData.weight) <= 0) newErrors.push("Weight must be greater than 0");
    if (parseInt(formData.age) <= 0) newErrors.push("Age must be greater than 0");

    setErrors(newErrors);

    if (newErrors.length === 0) {
      const tdeeResult = calculateTDEE(
        parseFloat(formData.height),
        parseFloat(formData.weight),
        parseInt(formData.age),
        formData.activityLevel,
        formData.heightUnit,
        formData.weightUnit
      );
      setResult(tdeeResult);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const activityLevels = [
    { value: "sedentary", label: "Sedentary", description: "Little/no exercise" },
    { value: "light", label: "Lightly Active", description: "Light exercise 1-3 days/week" },
    { value: "moderate", label: "Moderately Active", description: "Moderate exercise 3-5 days/week" },
    { value: "active", label: "Very Active", description: "Hard exercise 6-7 days/week" },
    { value: "extra", label: "Super Active", description: "Very hard exercise, twice/day" }
  ];

  return (
    <>
      <Helmet>
        <title>TDEE Calculator for Women - Total Daily Energy Expenditure | SheCalculator</title>
        <meta name="description" content="Calculate your TDEE (Total Daily Energy Expenditure) with our women-specific calculator. Get accurate daily calorie needs based on your activity level." />
        <meta name="keywords" content="TDEE calculator women, total daily energy expenditure, daily calorie needs women, metabolism calculator" />
      </Helmet>

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 dark:bg-purple-900 rounded-full mb-4">
              <TrendingDown className="h-8 w-8 text-purple-500" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              TDEE Calculator for Women
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Calculate your Total Daily Energy Expenditure to understand your complete calorie needs
            </p>
          </div>

          {/* Calculator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-center">Calculate Your TDEE</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleCalculate} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="height">Height *</Label>
                    <div className="flex space-x-2">
                      <Input
                        id="height"
                        type="number"
                        step="0.1"
                        placeholder="Enter height"
                        value={formData.height}
                        onChange={(e) => handleInputChange("height", e.target.value)}
                        className="flex-1"
                      />
                      <Select value={formData.heightUnit} onValueChange={(value) => handleInputChange("heightUnit", value)}>
                        <SelectTrigger className="w-20">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="cm">cm</SelectItem>
                          <SelectItem value="ft">ft</SelectItem>
                          <SelectItem value="m">m</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="weight">Weight *</Label>
                    <div className="flex space-x-2">
                      <Input
                        id="weight"
                        type="number"
                        step="0.1"
                        placeholder="Enter weight"
                        value={formData.weight}
                        onChange={(e) => handleInputChange("weight", e.target.value)}
                        className="flex-1"
                      />
                      <Select value={formData.weightUnit} onValueChange={(value) => handleInputChange("weightUnit", value)}>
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

                <div>
                  <Label htmlFor="age">Age *</Label>
                  <Input
                    id="age"
                    type="number"
                    placeholder="Enter age"
                    value={formData.age}
                    onChange={(e) => handleInputChange("age", e.target.value)}
                    className="max-w-xs"
                  />
                </div>

                <div>
                  <Label htmlFor="activityLevel">Activity Level *</Label>
                  <Select value={formData.activityLevel} onValueChange={(value) => handleInputChange("activityLevel", value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {activityLevels.map((level) => (
                        <SelectItem key={level.value} value={level.value}>
                          <div className="flex flex-col">
                            <span className="font-medium">{level.label}</span>
                            <span className="text-sm text-gray-500">{level.description}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {errors.length > 0 && (
                  <Alert variant="destructive">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription>
                      <ul className="list-disc list-inside">
                        {errors.map((error, index) => (
                          <li key={index}>{error}</li>
                        ))}
                      </ul>
                    </AlertDescription>
                  </Alert>
                )}

                <Button type="submit" className="w-full bg-primary hover:bg-primary-600 text-white py-3">
                  Calculate TDEE
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Adsense Results Area */}
          {result && <AdSenseSlot slot="results" className="mb-8" />}

          {/* Results */}
          {result && (
            <Card className="mb-8 border-l-4 border-l-purple-500">
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-500 text-white rounded-full mb-4">
                    <CheckCircle className="h-8 w-8" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                    Your TDEE: <span className="text-purple-600">{result.tdee} calories/day</span>
                  </h3>
                  <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
                    Total daily energy expenditure based on your activity level
                  </p>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">Your Breakdown:</h4>
                      <div className="space-y-3 text-sm">
                        <div className="flex justify-between">
                          <span>BMR (Base Metabolism):</span>
                          <span className="font-bold">{result.bmr} calories</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Activity Factor:</span>
                          <span className="font-bold">{result.activityFactor}x</span>
                        </div>
                        <div className="flex justify-between border-t pt-2">
                          <span className="font-semibold">Total TDEE:</span>
                          <span className="font-bold text-purple-600">{result.tdee} calories</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">Weight Management:</h4>
                      <div className="space-y-3 text-sm">
                        <div className="flex justify-between">
                          <span>Weight Loss (-500 cal):</span>
                          <span className="font-bold text-green-600">{result.weightLoss} calories</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Maintain Weight:</span>
                          <span className="font-bold text-blue-600">{result.tdee} calories</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Weight Gain (+500 cal):</span>
                          <span className="font-bold text-orange-600">{result.weightGain} calories</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-lg p-6">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">Weekly Weight Change Estimates:</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div className="text-center">
                        <p className="font-medium">Moderate Weight Loss</p>
                        <p className="text-green-600 font-bold">-1 lb per week</p>
                        <p className="text-gray-500">({result.weightLoss} cal/day)</p>
                      </div>
                      <div className="text-center">
                        <p className="font-medium">Maintenance</p>
                        <p className="text-blue-600 font-bold">0 lb per week</p>
                        <p className="text-gray-500">({result.tdee} cal/day)</p>
                      </div>
                      <div className="text-center">
                        <p className="font-medium">Moderate Weight Gain</p>
                        <p className="text-orange-600 font-bold">+1 lb per week</p>
                        <p className="text-gray-500">({result.weightGain} cal/day)</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Educational Content */}
          <div className="prose prose-lg max-w-none dark:prose-invert">
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Understanding TDEE for Women</h2>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">What is TDEE?</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Total Daily Energy Expenditure (TDEE) is the total number of calories you burn in a day, including your basal metabolic rate (BMR) plus calories burned through physical activity and digestion.
                    </p>
                    
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">TDEE Components</h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400 mb-4">
                      <li><strong>BMR (60-75%):</strong> Basic body functions at rest</li>
                      <li><strong>NEAT (15-30%):</strong> Non-exercise activity thermogenesis</li>
                      <li><strong>TEF (8-15%):</strong> Thermic effect of food</li>
                      <li><strong>EAT (15-30%):</strong> Exercise activity thermogenesis</li>
                    </ul>

                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Why TDEE Matters for Women</h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      Women's TDEE can fluctuate throughout the menstrual cycle, with metabolism typically being 5-10% higher during the luteal phase. Understanding your TDEE helps with accurate nutrition planning.
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Activity Level Guidelines</h3>
                    <div className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                      <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded">
                        <p className="font-medium">Sedentary:</p>
                        <p>Desk job, minimal exercise, mostly sitting</p>
                      </div>
                      <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded">
                        <p className="font-medium">Lightly Active:</p>
                        <p>Light exercise 1-3 days/week, some walking</p>
                      </div>
                      <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded">
                        <p className="font-medium">Moderately Active:</p>
                        <p>Moderate exercise 3-5 days/week</p>
                      </div>
                      <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded">
                        <p className="font-medium">Very Active:</p>
                        <p>Hard exercise 6-7 days/week</p>
                      </div>
                      <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded">
                        <p className="font-medium">Super Active:</p>
                        <p>Very hard exercise, training twice/day</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Using Your TDEE Effectively</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-2">For Weight Loss:</h4>
                      <ul className="list-disc list-inside space-y-1 text-gray-600 dark:text-gray-400 text-sm">
                        <li>Create a deficit of 300-500 calories per day</li>
                        <li>Don't go below 1200 calories per day</li>
                        <li>Combine diet and exercise for best results</li>
                        <li>Monitor progress and adjust as needed</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-2">For Muscle Gain:</h4>
                      <ul className="list-disc list-inside space-y-1 text-gray-600 dark:text-gray-400 text-sm">
                        <li>Add 200-500 calories above TDEE</li>
                        <li>Focus on protein intake (0.8-1g per lb)</li>
                        <li>Include strength training regularly</li>
                        <li>Be patient with gradual progress</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="mt-8 p-6 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700 rounded-lg">
                  <div className="flex">
                    <AlertTriangle className="h-6 w-6 text-yellow-600 dark:text-yellow-400 mr-3 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">Important Considerations</h4>
                      <p className="text-yellow-700 dark:text-yellow-300 text-sm">
                        TDEE calculations are estimates based on population averages. Individual metabolism can vary by 10-15%. Track your actual results over 2-4 weeks and adjust your calorie intake accordingly. Factors like hormones, sleep, stress, and medical conditions can affect your actual TDEE.
                      </p>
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
