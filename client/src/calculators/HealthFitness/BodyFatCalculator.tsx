import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Eye, AlertTriangle, CheckCircle } from "lucide-react";
import { Helmet } from "react-helmet";
import AdSenseSlot from "@/components/AdSenseSlot";
import { calculateBodyFat, getBodyFatCategory } from "@/lib/calculatorUtils";

export default function BodyFatCalculator() {
  const [formData, setFormData] = useState({
    height: "",
    weight: "",
    age: "",
    neck: "",
    waist: "",
    hip: "",
    heightUnit: "cm",
    weightUnit: "kg",
    measurementUnit: "cm"
  });
  const [result, setResult] = useState<any>(null);
  const [errors, setErrors] = useState<string[]>([]);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: string[] = [];

    if (!formData.height) newErrors.push("Height is required");
    if (!formData.weight) newErrors.push("Weight is required");
    if (!formData.age) newErrors.push("Age is required");
    if (!formData.neck) newErrors.push("Neck circumference is required");
    if (!formData.waist) newErrors.push("Waist circumference is required");
    if (!formData.hip) newErrors.push("Hip circumference is required");

    setErrors(newErrors);

    if (newErrors.length === 0) {
      const bodyFatResult = calculateBodyFat(
        parseFloat(formData.height),
        parseFloat(formData.weight),
        parseInt(formData.age),
        parseFloat(formData.neck),
        parseFloat(formData.waist),
        parseFloat(formData.hip),
        formData.heightUnit,
        formData.weightUnit,
        formData.measurementUnit
      );
      setResult(bodyFatResult);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <>
      <Helmet>
        <title>Body Fat Calculator for Women - Female Body Fat Percentage | SheCalculator</title>
        <meta name="description" content="Calculate your body fat percentage with our women-specific calculator using the US Navy method. Get accurate body composition analysis." />
        <meta name="keywords" content="body fat calculator women, female body fat percentage, body composition women, navy method body fat" />
      </Helmet>

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-pink-100 dark:bg-pink-900 rounded-full mb-4">
              <Eye className="h-8 w-8 text-pink-500" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              Body Fat Calculator for Women
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Calculate your body fat percentage using the US Navy method designed specifically for women
            </p>
          </div>

          {/* Calculator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-center">Calculate Your Body Fat Percentage</CardTitle>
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

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="age">Age *</Label>
                    <Input
                      id="age"
                      type="number"
                      placeholder="Enter age"
                      value={formData.age}
                      onChange={(e) => handleInputChange("age", e.target.value)}
                    />
                  </div>

                  <div>
                    <Label>Measurement Unit</Label>
                    <Select value={formData.measurementUnit} onValueChange={(value) => handleInputChange("measurementUnit", value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cm">Centimeters</SelectItem>
                        <SelectItem value="in">Inches</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Body Measurements *</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <Label htmlFor="neck">Neck Circumference</Label>
                      <Input
                        id="neck"
                        type="number"
                        step="0.1"
                        placeholder={`Enter neck (${formData.measurementUnit})`}
                        value={formData.neck}
                        onChange={(e) => handleInputChange("neck", e.target.value)}
                      />
                      <p className="text-xs text-gray-500 mt-1">Measure just below the Adam's apple</p>
                    </div>

                    <div>
                      <Label htmlFor="waist">Waist Circumference</Label>
                      <Input
                        id="waist"
                        type="number"
                        step="0.1"
                        placeholder={`Enter waist (${formData.measurementUnit})`}
                        value={formData.waist}
                        onChange={(e) => handleInputChange("waist", e.target.value)}
                      />
                      <p className="text-xs text-gray-500 mt-1">Measure at the narrowest point</p>
                    </div>

                    <div>
                      <Label htmlFor="hip">Hip Circumference</Label>
                      <Input
                        id="hip"
                        type="number"
                        step="0.1"
                        placeholder={`Enter hip (${formData.measurementUnit})`}
                        value={formData.hip}
                        onChange={(e) => handleInputChange("hip", e.target.value)}
                      />
                      <p className="text-xs text-gray-500 mt-1">Measure at the widest point</p>
                    </div>
                  </div>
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
                  Calculate Body Fat Percentage
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Adsense Results Area */}
          {result && <AdSenseSlot slot="results" className="mb-8" />}

          {/* Results */}
          {result && (
            <Card className="mb-8 border-l-4 border-l-pink-500">
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-pink-500 text-white rounded-full mb-4">
                    <CheckCircle className="h-8 w-8" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                    Your Body Fat: <span className="text-pink-600">{result.bodyFat}%</span>
                  </h3>
                  <p className="text-xl text-gray-700 dark:text-gray-300 mb-6">
                    Category: {result.category}
                  </p>
                  
                  <div className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-2xl mx-auto">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">Body Fat Categories for Women:</h4>
                    <div className="space-y-2 text-sm">
                      <div className={`flex justify-between p-2 rounded ${result.category === 'Essential Fat' ? 'bg-blue-100 dark:bg-blue-900' : ''}`}>
                        <span>Essential Fat:</span>
                        <span className="font-medium">10-13%</span>
                      </div>
                      <div className={`flex justify-between p-2 rounded ${result.category === 'Athletes' ? 'bg-green-100 dark:bg-green-900' : ''}`}>
                        <span>Athletes:</span>
                        <span className="font-medium">14-20%</span>
                      </div>
                      <div className={`flex justify-between p-2 rounded ${result.category === 'Fitness' ? 'bg-green-100 dark:bg-green-900' : ''}`}>
                        <span>Fitness:</span>
                        <span className="font-medium">21-24%</span>
                      </div>
                      <div className={`flex justify-between p-2 rounded ${result.category === 'Average' ? 'bg-yellow-100 dark:bg-yellow-900' : ''}`}>
                        <span>Average:</span>
                        <span className="font-medium">25-31%</span>
                      </div>
                      <div className={`flex justify-between p-2 rounded ${result.category === 'Obese' ? 'bg-red-100 dark:bg-red-900' : ''}`}>
                        <span>Obese:</span>
                        <span className="font-medium">32%+</span>
                      </div>
                    </div>
                  </div>

                  {result.leanBodyMass && (
                    <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                        <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Lean Body Mass</h4>
                        <p className="text-2xl font-bold text-blue-600">{result.leanBodyMass} kg</p>
                      </div>
                      <div className="p-4 bg-pink-50 dark:bg-pink-900/20 rounded-lg">
                        <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Fat Mass</h4>
                        <p className="text-2xl font-bold text-pink-600">{result.fatMass} kg</p>
                      </div>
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
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Understanding Body Fat Percentage for Women</h2>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Why Body Fat Matters</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Body fat percentage is often more informative than weight alone. Women naturally have higher essential fat levels than men for reproductive health and hormone production.
                    </p>
                    
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">The US Navy Method</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      This calculator uses the US Navy circumference method, which is considered one of the most accurate field methods for estimating body fat percentage without specialized equipment.
                    </p>

                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Measuring Tips</h3>
                    <ul className="list-disc list-inside space-y-1 text-gray-600 dark:text-gray-400">
                      <li>Use a flexible measuring tape</li>
                      <li>Measure on bare skin when possible</li>
                      <li>Keep the tape parallel to the ground</li>
                      <li>Don't pull the tape too tight</li>
                      <li>Take measurements at the same time of day</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Healthy Body Fat Goals</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      The ideal body fat percentage varies by age and fitness level. Focus on being within the healthy range rather than achieving the lowest possible percentage.
                    </p>
                    
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Factors Affecting Body Fat</h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400 mb-6">
                      <li>Age (tends to increase with age)</li>
                      <li>Genetics</li>
                      <li>Diet and nutrition</li>
                      <li>Exercise habits</li>
                      <li>Hormonal changes</li>
                      <li>Stress levels</li>
                    </ul>
                    
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Improving Body Composition</h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400">
                      <li>Combine cardio and strength training</li>
                      <li>Eat adequate protein</li>
                      <li>Maintain a balanced diet</li>
                      <li>Stay hydrated</li>
                      <li>Get enough sleep</li>
                    </ul>
                  </div>
                </div>

                <div className="mt-8 p-6 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700 rounded-lg">
                  <div className="flex">
                    <AlertTriangle className="h-6 w-6 text-yellow-600 dark:text-yellow-400 mr-3 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">Important Considerations</h4>
                      <p className="text-yellow-700 dark:text-yellow-300 text-sm">
                        This calculator provides estimates based on circumference measurements. For the most accurate body composition analysis, consider DEXA scans, hydrostatic weighing, or bioelectrical impedance analysis. Very low body fat levels can negatively impact hormone production and overall health in women.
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
