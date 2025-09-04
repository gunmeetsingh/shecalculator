import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Heart, AlertTriangle, CheckCircle } from "lucide-react";
import { Helmet } from "react-helmet";
import AdSenseSlot from "@/components/AdSenseSlot";
import { calculateIdealWeight } from "@/lib/calculatorUtils";

export default function IdealWeightCalculator() {
  const [formData, setFormData] = useState({
    height: "",
    age: "",
    frame: "medium",
    heightUnit: "cm"
  });
  const [result, setResult] = useState<any>(null);
  const [errors, setErrors] = useState<string[]>([]);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: string[] = [];

    if (!formData.height) newErrors.push("Height is required");
    if (!formData.age) newErrors.push("Age is required");
    if (parseFloat(formData.height) <= 0) newErrors.push("Height must be greater than 0");
    if (parseInt(formData.age) <= 0) newErrors.push("Age must be greater than 0");

    setErrors(newErrors);

    if (newErrors.length === 0) {
      const idealWeightResult = calculateIdealWeight(
        parseFloat(formData.height),
        parseInt(formData.age),
        formData.frame,
        formData.heightUnit
      );
      setResult(idealWeightResult);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <>
      <Helmet>
        <title>Ideal Weight Calculator for Women - Healthy Weight Range | SheCalculator</title>
        <meta name="description" content="Calculate your ideal weight range using multiple formulas designed for women. Get personalized healthy weight recommendations based on height, age, and body frame." />
        <meta name="keywords" content="ideal weight calculator women, healthy weight range women, target weight women, optimal weight calculator" />
      </Helmet>

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 dark:bg-red-900 rounded-full mb-4">
              <Heart className="h-8 w-8 text-red-500" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              Ideal Weight Calculator for Women
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Discover your healthy weight range using scientifically-backed formulas designed for women
            </p>
          </div>

          {/* Calculator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-center">Calculate Your Ideal Weight</CardTitle>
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
                    <Label htmlFor="age">Age *</Label>
                    <Input
                      id="age"
                      type="number"
                      placeholder="Enter age"
                      value={formData.age}
                      onChange={(e) => handleInputChange("age", e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="frame">Body Frame</Label>
                  <Select value={formData.frame} onValueChange={(value) => handleInputChange("frame", value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="small">Small Frame</SelectItem>
                      <SelectItem value="medium">Medium Frame</SelectItem>
                      <SelectItem value="large">Large Frame</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-sm text-gray-500 mt-1">
                    Small: Wrist circumference &lt; 6 inches | Medium: 6-6.25 inches | Large: &gt; 6.25 inches
                  </p>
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
                  Calculate Ideal Weight
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Adsense Results Area */}
          {result && <AdSenseSlot slot="results" className="mb-8" />}

          {/* Results */}
          {result && (
            <Card className="mb-8 border-l-4 border-l-red-500">
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-red-500 text-white rounded-full mb-4">
                    <CheckCircle className="h-8 w-8" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                    Your Ideal Weight Range
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Robinson Formula</h4>
                      <p className="text-2xl font-bold text-red-600">{result.robinson} kg</p>
                      <p className="text-sm text-gray-500">({(result.robinson * 2.20462).toFixed(1)} lbs)</p>
                    </div>
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Miller Formula</h4>
                      <p className="text-2xl font-bold text-red-600">{result.miller} kg</p>
                      <p className="text-sm text-gray-500">({(result.miller * 2.20462).toFixed(1)} lbs)</p>
                    </div>
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Devine Formula</h4>
                      <p className="text-2xl font-bold text-red-600">{result.devine} kg</p>
                      <p className="text-sm text-gray-500">({(result.devine * 2.20462).toFixed(1)} lbs)</p>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-red-50 to-pink-50 dark:from-red-900/20 dark:to-pink-900/20 rounded-lg p-6">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">Recommended Weight Range</h4>
                    <p className="text-3xl font-bold text-red-600 mb-2">
                      {result.minWeight} - {result.maxWeight} kg
                    </p>
                    <p className="text-lg text-gray-700 dark:text-gray-300">
                      ({(result.minWeight * 2.20462).toFixed(1)} - {(result.maxWeight * 2.20462).toFixed(1)} lbs)
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                      Based on healthy BMI range (18.5-24.9) and body frame adjustments
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Educational Content */}
          <div className="prose prose-lg max-w-none dark:prose-invert">
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Understanding Ideal Weight for Women</h2>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Multiple Formula Approach</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Our calculator uses several established formulas to provide a comprehensive ideal weight range. Each formula has different strengths and may be more appropriate for different body types.
                    </p>
                    
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Formula Explanations</h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400 mb-4">
                      <li><strong>Robinson Formula:</strong> Updated version of Devine formula, often considered more accurate</li>
                      <li><strong>Miller Formula:</strong> Another modification that works well for shorter heights</li>
                      <li><strong>Devine Formula:</strong> Original formula, widely used in medical settings</li>
                    </ul>

                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Body Frame Considerations</h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      Body frame size affects your ideal weight. Women with larger frames can healthily weigh more than those with smaller frames at the same height.
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">What Affects Ideal Weight</h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400 mb-6">
                      <li>Height and bone structure</li>
                      <li>Muscle mass and body composition</li>
                      <li>Age and hormonal changes</li>
                      <li>Genetics and ethnicity</li>
                      <li>Overall health status</li>
                      <li>Fitness level and activity</li>
                    </ul>
                    
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Healthy Weight Goals</h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400">
                      <li>Focus on health, not just numbers</li>
                      <li>Aim for gradual, sustainable changes</li>
                      <li>Consider body composition over weight alone</li>
                      <li>Maintain energy levels and mood</li>
                      <li>Preserve muscle mass during weight loss</li>
                      <li>Consult healthcare providers for guidance</li>
                    </ul>
                  </div>
                </div>

                <div className="mt-8 p-6 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700 rounded-lg">
                  <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">Remember</h4>
                  <p className="text-blue-700 dark:text-blue-300 text-sm">
                    Ideal weight calculators provide estimates based on population averages. Your personal ideal weight may vary based on your individual health, fitness goals, and body composition. The most important factor is maintaining a weight where you feel healthy, energetic, and confident.
                  </p>
                </div>

                <div className="mt-6 p-6 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700 rounded-lg">
                  <div className="flex">
                    <AlertTriangle className="h-6 w-6 text-yellow-600 dark:text-yellow-400 mr-3 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">Medical Advice</h4>
                      <p className="text-yellow-700 dark:text-yellow-300 text-sm">
                        These calculations are for general guidance only. For personalized weight management advice, especially if you have health conditions or are planning significant weight changes, consult with a healthcare professional or registered dietitian.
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
