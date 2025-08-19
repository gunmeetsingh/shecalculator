import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Flame, AlertTriangle, CheckCircle } from "lucide-react";
import { Helmet } from "react-helmet";
import AdSenseSlot from "@/components/AdSenseSlot";
import { calculateBMR } from "@/lib/calculatorUtils";

export default function BMRCalculator() {
  const [formData, setFormData] = useState({
    height: "",
    weight: "",
    age: "",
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
      const bmrResult = calculateBMR(
        parseFloat(formData.height),
        parseFloat(formData.weight),
        parseInt(formData.age),
        formData.heightUnit,
        formData.weightUnit
      );
      setResult(bmrResult);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <>
      <Helmet>
        <title>BMR Calculator for Women - Basal Metabolic Rate Calculator | SheCalculator</title>
        <meta name="description" content="Calculate your BMR (Basal Metabolic Rate) with our women-specific calculator using the Mifflin-St Jeor equation. Get accurate daily calorie needs." />
        <meta name="keywords" content="BMR calculator women, basal metabolic rate, female BMR, metabolism calculator, daily calories women" />
      </Helmet>

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 dark:bg-orange-900 rounded-full mb-4">
              <Flame className="h-8 w-8 text-orange-500" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              BMR Calculator for Women
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Calculate your Basal Metabolic Rate - the number of calories your body burns at rest
            </p>
          </div>

          {/* Calculator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-center">Calculate Your BMR</CardTitle>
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
                  Calculate BMR
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Adsense Results Area */}
          {result && <AdSenseSlot slot="results" className="mb-8" />}

          {/* Results */}
          {result && (
            <Card className="mb-8 border-l-4 border-l-orange-500">
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-500 text-white rounded-full mb-4">
                    <CheckCircle className="h-8 w-8" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                    Your BMR: <span className="text-orange-600">{result.bmr} calories/day</span>
                  </h3>
                  <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
                    This is the number of calories your body burns at complete rest
                  </p>
                  
                  <div className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-2xl mx-auto">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">Daily Calorie Needs by Activity Level:</h4>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded">
                        <span className="font-medium">Sedentary (little/no exercise):</span>
                        <span className="text-orange-600 font-bold">{Math.round(result.bmr * 1.2)} calories</span>
                      </div>
                      <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded">
                        <span className="font-medium">Light activity (1-3 days/week):</span>
                        <span className="text-orange-600 font-bold">{Math.round(result.bmr * 1.375)} calories</span>
                      </div>
                      <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded">
                        <span className="font-medium">Moderate activity (3-5 days/week):</span>
                        <span className="text-orange-600 font-bold">{Math.round(result.bmr * 1.55)} calories</span>
                      </div>
                      <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded">
                        <span className="font-medium">High activity (6-7 days/week):</span>
                        <span className="text-orange-600 font-bold">{Math.round(result.bmr * 1.725)} calories</span>
                      </div>
                      <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded">
                        <span className="font-medium">Very high activity (twice/day):</span>
                        <span className="text-orange-600 font-bold">{Math.round(result.bmr * 1.9)} calories</span>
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
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Understanding BMR for Women</h2>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">What is BMR?</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Basal Metabolic Rate (BMR) is the number of calories your body needs to maintain basic physiological functions while at rest. This includes breathing, circulation, cell production, and brain function.
                    </p>
                    
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Why BMR is Important for Women</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Women generally have a lower BMR than men due to differences in body composition, hormone levels, and muscle mass. Understanding your BMR helps with weight management, nutrition planning, and fitness goals.
                    </p>

                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Factors Affecting BMR</h3>
                    <ul className="list-disc list-inside space-y-1 text-gray-600 dark:text-gray-400">
                      <li>Age (decreases with age)</li>
                      <li>Body composition (more muscle = higher BMR)</li>
                      <li>Genetics</li>
                      <li>Hormonal changes (menstrual cycle, menopause)</li>
                      <li>Thyroid function</li>
                      <li>Environmental temperature</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">How to Use Your BMR</h3>
                    <ol className="list-decimal list-inside space-y-2 text-gray-600 dark:text-gray-400 mb-6">
                      <li>Multiply BMR by activity level to get daily calorie needs</li>
                      <li>Use for weight management planning</li>
                      <li>Adjust calorie intake based on your goals</li>
                      <li>Monitor changes over time</li>
                    </ol>
                    
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Tips to Boost Your BMR</h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400">
                      <li>Build lean muscle through strength training</li>
                      <li>Stay hydrated</li>
                      <li>Get adequate sleep</li>
                      <li>Eat protein-rich foods</li>
                      <li>Don't severely restrict calories</li>
                      <li>Include cardio exercise regularly</li>
                    </ul>
                  </div>
                </div>

                <div className="mt-8 p-6 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700 rounded-lg">
                  <div className="flex">
                    <AlertTriangle className="h-6 w-6 text-yellow-600 dark:text-yellow-400 mr-3 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">Important Note</h4>
                      <p className="text-yellow-700 dark:text-yellow-300 text-sm">
                        This calculator uses the Mifflin-St Jeor equation, which is considered one of the most accurate for women. However, individual metabolic rates can vary significantly. For precise metabolic testing, consult with a healthcare professional or registered dietitian.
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
