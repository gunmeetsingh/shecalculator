import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import SEO from "@/components/SEO";
import AdSenseSlot from "@/components/AdSenseSlot";
import { Scale, AlertTriangle, CheckCircle, Info } from "lucide-react";

interface BMIResult {
  bmi: number;
  category: string;
  description: string;
  color: string;
  icon: any;
}

export default function BMICalculator() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [heightUnit, setHeightUnit] = useState("cm");
  const [weightUnit, setWeightUnit] = useState("kg");
  const [age, setAge] = useState("");
  const [result, setResult] = useState<BMIResult | null>(null);

  const calculateBMI = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!height || !weight) return;

    // Convert to metric
    let heightInM = parseFloat(height);
    let weightInKg = parseFloat(weight);

    if (heightUnit === "ft") {
      heightInM = heightInM * 0.3048; // feet to meters
    } else {
      heightInM = heightInM / 100; // cm to meters
    }

    if (weightUnit === "lbs") {
      weightInKg = weightInKg * 0.453592; // pounds to kg
    }

    const bmi = weightInKg / (heightInM * heightInM);
    
    let category, description, color, icon;
    
    if (bmi < 18.5) {
      category = "Underweight";
      description = "You may need to gain weight. Consult with a healthcare provider for personalized advice.";
      color = "text-blue-600 dark:text-blue-400";
      icon = Info;
    } else if (bmi >= 18.5 && bmi < 25) {
      category = "Normal Weight";
      description = "You're in a healthy weight range! Maintain your current lifestyle.";
      color = "text-green-600 dark:text-green-400";
      icon = CheckCircle;
    } else if (bmi >= 25 && bmi < 30) {
      category = "Overweight";
      description = "Consider lifestyle changes to reach a healthier weight range.";
      color = "text-orange-600 dark:text-orange-400";
      icon = AlertTriangle;
    } else {
      category = "Obese";
      description = "Consult with a healthcare provider for a personalized weight management plan.";
      color = "text-red-600 dark:text-red-400";
      icon = AlertTriangle;
    }

    setResult({
      bmi: Math.round(bmi * 10) / 10,
      category,
      description,
      color,
      icon
    });
  };

  return (
    <>
      <SEO
        title="BMI Calculator for Women - Body Mass Index Calculator"
        description="Free BMI calculator designed specifically for women. Calculate your Body Mass Index with accurate results and health recommendations tailored for women's health."
        keywords="BMI calculator women, body mass index, women health, weight calculator, healthy weight"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <Scale className="h-16 w-16 text-primary-500 mx-auto mb-4" />
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              BMI Calculator for Women
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Calculate your Body Mass Index with considerations specifically designed for women's health and body composition
            </p>
          </div>

          {/* Calculator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-center">Calculate Your BMI</CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <form onSubmit={calculateBMI} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Height Input */}
                  <div>
                    <Label htmlFor="height" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Height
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
                      Weight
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
                    Age (Optional)
                  </Label>
                  <Input
                    type="number"
                    id="age"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    placeholder="Enter your age"
                    className="max-w-xs"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-primary-500 hover:bg-primary-600 text-white py-3 rounded-lg font-semibold"
                >
                  Calculate BMI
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
            <Card className="mb-8 border-l-4 border-l-primary-500">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <result.icon className={`h-16 w-16 mx-auto mb-4 ${result.color}`} />
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                    Your BMI: <span className={result.color}>{result.bmi}</span>
                  </h2>
                  <p className={`text-xl font-semibold mb-4 ${result.color}`}>{result.category}</p>
                  <p className="text-gray-600 dark:text-gray-400">{result.description}</p>
                </div>

                {/* BMI Categories Reference */}
                <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 max-w-md mx-auto">
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4 text-center">BMI Categories</h3>
                  <div className="space-y-2 text-sm">
                    <div className={`flex justify-between p-2 rounded ${result.bmi < 18.5 ? 'bg-blue-100 dark:bg-blue-900' : ''}`}>
                      <span>Underweight</span>
                      <span className="text-blue-600 dark:text-blue-400">Below 18.5</span>
                    </div>
                    <div className={`flex justify-between p-2 rounded ${result.bmi >= 18.5 && result.bmi < 25 ? 'bg-green-100 dark:bg-green-900' : ''}`}>
                      <span>Normal Weight</span>
                      <span className="text-green-600 dark:text-green-400">18.5 - 24.9</span>
                    </div>
                    <div className={`flex justify-between p-2 rounded ${result.bmi >= 25 && result.bmi < 30 ? 'bg-orange-100 dark:bg-orange-900' : ''}`}>
                      <span>Overweight</span>
                      <span className="text-orange-600 dark:text-orange-400">25.0 - 29.9</span>
                    </div>
                    <div className={`flex justify-between p-2 rounded ${result.bmi >= 30 ? 'bg-red-100 dark:bg-red-900' : ''}`}>
                      <span>Obese</span>
                      <span className="text-red-600 dark:text-red-400">30.0 and above</span>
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
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Understanding BMI for Women</h2>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">What is BMI?</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Body Mass Index (BMI) is a measure of body fat based on height and weight. For women, BMI calculations use the same formula as men, but the interpretation may differ due to body composition differences.
                    </p>
                    
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Why BMI Matters for Women</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Women's bodies naturally carry more fat than men's, particularly around the hips and thighs. Understanding your BMI helps assess health risks and track fitness progress while considering these natural differences.
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">BMI Limitations</h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400 mb-4">
                      <li>Doesn't distinguish between muscle and fat mass</li>
                      <li>May not be accurate for very muscular individuals</li>
                      <li>Doesn't account for bone density</li>
                      <li>Age and ethnicity can affect interpretation</li>
                    </ul>
                    
                    <div className="bg-yellow-50 dark:bg-yellow-900 border border-yellow-200 dark:border-yellow-700 rounded-lg p-4">
                      <p className="text-sm text-yellow-800 dark:text-yellow-200">
                        <AlertTriangle className="h-4 w-4 inline mr-2" />
                        <strong>Disclaimer:</strong> BMI is a screening tool and not a diagnostic measure. Consult with healthcare professionals for comprehensive health assessments.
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
