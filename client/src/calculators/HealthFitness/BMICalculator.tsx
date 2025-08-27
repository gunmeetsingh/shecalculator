import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Weight, AlertTriangle, CheckCircle } from "lucide-react";
import { Helmet } from "react-helmet";
import AdSenseSlot from "@/components/AdSenseSlot";
import { calculateBMI, getBMICategory, getBMICategoryColor } from "@/lib/calculatorUtils";

export default function BMICalculator() {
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
    if (parseFloat(formData.height) <= 0) newErrors.push("Height must be greater than 0");
    if (parseFloat(formData.weight) <= 0) newErrors.push("Weight must be greater than 0");

    setErrors(newErrors);

    if (newErrors.length === 0) {
      const bmiResult = calculateBMI(
        parseFloat(formData.height),
        parseFloat(formData.weight),
        formData.heightUnit,
        formData.weightUnit
      );
      setResult(bmiResult);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <>
      <Helmet>
        <title>BMI Calculator for Women - Body Mass Index Calculator | SheCalculator</title>
        <meta name="description" content="Calculate your BMI (Body Mass Index) with our women-specific calculator. Get accurate results with female-specific BMI ranges and health recommendations." />
        <meta name="keywords" content="BMI calculator women, body mass index, female BMI, women health calculator, BMI ranges women" />
      </Helmet>

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full mb-4">
              <Weight className="h-8 w-8 text-green-500" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              BMI Calculator for Women
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Calculate your Body Mass Index with female-specific ranges and get personalized health insights
            </p>
          </div>

          {/* Calculator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-center">Calculate Your BMI</CardTitle>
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
                  <Label htmlFor="age">Age (Optional)</Label>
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
                  Calculate BMI
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Adsense Results Area */}
          {result && <AdSenseSlot slot="results" className="mb-8" />}

          {/* Results */}
          {result && (
            <Card className={`mb-8 border-l-4 ${getBMICategoryColor(result.category)}`}>
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-green-500 text-white rounded-full mb-4">
                    <CheckCircle className="h-8 w-8" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                    Your BMI: <span className="text-primary">{result.bmi}</span>
                  </h3>
                  <p className="text-xl text-gray-700 dark:text-gray-300 mb-6">
                    Category: {result.category}
                  </p>
                  
                  <div className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-md mx-auto">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">BMI Categories for Women:</h4>
                    <div className="space-y-2 text-sm">
                      <div className={`flex justify-between p-2 rounded ${result.category === 'Underweight' ? 'bg-blue-100 dark:bg-blue-900' : ''}`}>
                        <span>Underweight:</span>
                        <span className="font-medium">&lt; 18.5</span>
                      </div>
                      <div className={`flex justify-between p-2 rounded ${result.category === 'Normal weight' ? 'bg-green-100 dark:bg-green-900' : ''}`}>
                        <span>Normal weight:</span>
                        <span className="font-medium">18.5 - 24.9</span>
                      </div>
                      <div className={`flex justify-between p-2 rounded ${result.category === 'Overweight' ? 'bg-yellow-100 dark:bg-yellow-900' : ''}`}>
                        <span>Overweight:</span>
                        <span className="font-medium">25 - 29.9</span>
                      </div>
                      <div className={`flex justify-between p-2 rounded ${result.category === 'Obese' ? 'bg-red-100 dark:bg-red-900' : ''}`}>
                        <span>Obese:</span>
                        <span className="font-medium">≥ 30</span>
                      </div>
                    </div>
                  </div>

                  {result.recommendations && (
                    <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Recommendations:</h4>
                      <p className="text-gray-700 dark:text-gray-300 text-sm">{result.recommendations}</p>
                    </div>
                  )}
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
                      Body Mass Index (BMI) is a measure that uses your height and weight to work out if your weight is healthy. For women, BMI calculations use the same formula as men, but the interpretation considers women's naturally higher body fat percentage.
                    </p>
                    
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Why BMI Matters for Women</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Women's bodies naturally carry more fat than men's, particularly around the hips and thighs. Understanding your BMI helps assess health risks while considering these natural differences. It's especially important for women during different life stages like pregnancy, menopause, and aging.
                    </p>

                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Limitations for Women</h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      BMI doesn't distinguish between muscle and fat mass, which can be particularly relevant for athletic women. It also doesn't account for bone density differences or body fat distribution patterns that are unique to women.
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">How to Use This Calculator</h3>
                    <ol className="list-decimal list-inside space-y-2 text-gray-600 dark:text-gray-400 mb-6">
                      <li>Enter your height in centimeters, meters, or feet</li>
                      <li>Input your current weight in kilograms or pounds</li>
                      <li>Optionally add your age for additional context</li>
                      <li>Click "Calculate BMI" to get your result</li>
                      <li>Review your category and personalized recommendations</li>
                    </ol>
                    
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Healthy BMI Tips for Women</h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400">
                      <li>Focus on overall health rather than just the number</li>
                      <li>Consider body composition, not just weight</li>
                      <li>Maintain a balanced diet rich in nutrients</li>
                      <li>Include both cardio and strength training</li>
                      <li>Get adequate sleep and manage stress</li>
                    </ul>
                  </div>
                </div>

                <div className="mt-8 p-6 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700 rounded-lg">
                  <div className="flex">
                    <AlertTriangle className="h-6 w-6 text-yellow-600 dark:text-yellow-400 mr-3 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">Medical Disclaimer</h4>
                      <p className="text-yellow-700 dark:text-yellow-300 text-sm">
                        This BMI calculator is for informational purposes only and should not replace professional medical advice. BMI is a screening tool and not a diagnostic measure. Consult with healthcare professionals for comprehensive health assessments, especially if you have concerns about your weight or health.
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
