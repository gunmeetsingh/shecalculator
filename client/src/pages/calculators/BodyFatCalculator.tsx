import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import SEO from "@/components/SEO";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Target, TrendingUp, CheckCircle } from "lucide-react";
import AdSenseSlot from "@/components/AdSenseSlot";

const bodyFatSchema = z.object({
  method: z.enum(["navy", "army", "ymca"]),
  height: z.number().min(100).max(250),
  weight: z.number().min(30).max(300),
  age: z.number().min(15).max(100),
  waist: z.number().min(50).max(150),
  neck: z.number().min(20).max(50),
  hip: z.number().min(50).max(150).optional(),
  wrist: z.number().min(10).max(25).optional(),
});

type BodyFatFormData = z.infer<typeof bodyFatSchema>;

interface BodyFatResult {
  bodyFatPercentage: number;
  category: string;
  leanBodyMass: number;
  fatMass: number;
  recommendations: string[];
  healthyRange: { min: number; max: number };
}

export default function BodyFatCalculator() {
  const [result, setResult] = useState<BodyFatResult | null>(null);

  const form = useForm<BodyFatFormData>({
    resolver: zodResolver(bodyFatSchema),
    defaultValues: {
      method: "navy",
    },
  });

  const watchedMethod = form.watch("method");

  const calculateBodyFat = (data: BodyFatFormData) => {
    let bodyFatPercentage = 0;

    if (data.method === "navy") {
      // US Navy method for women
      const log10 = Math.log10;
      bodyFatPercentage = 495 / (1.29579 - 0.35004 * log10(data.waist + (data.hip || 0) - data.neck) + 0.22100 * log10(data.height)) - 450;
    } else if (data.method === "army") {
      // US Army method for women
      const log10 = Math.log10;
      bodyFatPercentage = 495 / (1.29579 - 0.35004 * log10(data.waist + (data.hip || 0) - data.neck) + 0.22100 * log10(data.height)) - 450;
    } else if (data.method === "ymca") {
      // YMCA method (simplified for women)
      const waistToHeight = data.waist / data.height;
      bodyFatPercentage = 163.205 * waistToHeight + 0.262 * data.weight + 0.103 * data.age - 43.273;
    }

    // Ensure reasonable bounds
    bodyFatPercentage = Math.max(5, Math.min(50, bodyFatPercentage));

    // Determine category for women
    let category = "";
    let healthyRange = { min: 16, max: 24 };

    if (data.age < 30) {
      healthyRange = { min: 16, max: 24 };
      if (bodyFatPercentage < 16) category = "Very Low";
      else if (bodyFatPercentage <= 24) category = "Healthy";
      else if (bodyFatPercentage <= 30) category = "Above Average";
      else category = "High";
    } else if (data.age < 40) {
      healthyRange = { min: 17, max: 25 };
      if (bodyFatPercentage < 17) category = "Very Low";
      else if (bodyFatPercentage <= 25) category = "Healthy";
      else if (bodyFatPercentage <= 31) category = "Above Average";
      else category = "High";
    } else if (data.age < 50) {
      healthyRange = { min: 18, max: 28 };
      if (bodyFatPercentage < 18) category = "Very Low";
      else if (bodyFatPercentage <= 28) category = "Healthy";
      else if (bodyFatPercentage <= 34) category = "Above Average";
      else category = "High";
    } else {
      healthyRange = { min: 19, max: 30 };
      if (bodyFatPercentage < 19) category = "Very Low";
      else if (bodyFatPercentage <= 30) category = "Healthy";
      else if (bodyFatPercentage <= 36) category = "Above Average";
      else category = "High";
    }

    const fatMass = (data.weight * bodyFatPercentage) / 100;
    const leanBodyMass = data.weight - fatMass;

    const recommendations = [];

    if (category === "Very Low") {
      recommendations.push(
        "Consider increasing healthy fats in your diet",
        "Monitor for signs of hormonal imbalances",
        "Ensure adequate calorie intake for your activity level",
        "Consult with a healthcare provider about your body composition"
      );
    } else if (category === "Healthy") {
      recommendations.push(
        "Maintain your current healthy lifestyle",
        "Continue regular exercise and balanced nutrition",
        "Focus on strength training to preserve muscle mass"
      );
    } else if (category === "Above Average") {
      recommendations.push(
        "Create a moderate calorie deficit through diet and exercise",
        "Increase cardiovascular exercise frequency",
        "Focus on strength training to build lean muscle",
        "Monitor portion sizes and food quality"
      );
    } else {
      recommendations.push(
        "Consult with a healthcare provider for personalized advice",
        "Consider working with a registered dietitian",
        "Gradually increase physical activity",
        "Focus on sustainable lifestyle changes rather than quick fixes"
      );
    }

    recommendations.push(
      "Remember that body fat measurements are estimates",
      "Track progress through multiple methods (measurements, photos, how you feel)",
      "Prioritize overall health over specific numbers"
    );

    return {
      bodyFatPercentage: Math.round(bodyFatPercentage * 10) / 10,
      category,
      leanBodyMass: Math.round(leanBodyMass * 10) / 10,
      fatMass: Math.round(fatMass * 10) / 10,
      recommendations: recommendations.slice(0, 6),
      healthyRange,
    };
  };

  const onSubmit = (data: BodyFatFormData) => {
    const result = calculateBodyFat(data);
    setResult(result);
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Very Low": return "text-blue-600 dark:text-blue-400";
      case "Healthy": return "text-green-600 dark:text-green-400";
      case "Above Average": return "text-orange-600 dark:text-orange-400";
      case "High": return "text-red-600 dark:text-red-400";
      default: return "text-gray-600 dark:text-gray-400";
    }
  };

  return (
    <>
      <SEO
        title="Body Fat Calculator for Women - Estimate Body Fat Percentage"
        description="Calculate your body fat percentage using Navy, Army, or YMCA methods. Get personalized recommendations for women's body composition and health."
        keywords="body fat calculator women, body fat percentage calculator, body composition calculator, lean body mass calculator"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <Target className="h-12 w-12 text-primary mr-4" />
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100">
                Body Fat Calculator
              </h1>
            </div>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Estimate your body fat percentage and body composition using proven measurement methods
            </p>
          </div>

          {/* Calculator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Calculate Your Body Fat Percentage</CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="method"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Calculation Method</FormLabel>
                        <FormControl>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="navy">US Navy Method (most accurate)</SelectItem>
                              <SelectItem value="army">US Army Method</SelectItem>
                              <SelectItem value="ymca">YMCA Method (simplified)</SelectItem>
                            </SelectContent>
                          </Select>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <FormField
                      control={form.control}
                      name="height"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Height (cm)</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              placeholder="170"
                              {...field}
                              onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="weight"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Weight (kg)</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              placeholder="65"
                              {...field}
                              onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="age"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Age</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              placeholder="30"
                              {...field}
                              onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  {watchedMethod !== "ymca" && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <FormField
                        control={form.control}
                        name="waist"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Waist (cm)</FormLabel>
                            <FormControl>
                              <Input
                                type="number"
                                step="0.1"
                                placeholder="75"
                                {...field}
                                onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="neck"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Neck (cm)</FormLabel>
                            <FormControl>
                              <Input
                                type="number"
                                step="0.1"
                                placeholder="35"
                                {...field}
                                onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="hip"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Hip (cm)</FormLabel>
                            <FormControl>
                              <Input
                                type="number"
                                step="0.1"
                                placeholder="95"
                                {...field}
                                onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  )}

                  {watchedMethod === "ymca" && (
                    <FormField
                      control={form.control}
                      name="waist"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Waist (cm)</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              step="0.1"
                              placeholder="75"
                              {...field}
                              onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  )}

                  <Button type="submit" className="w-full" size="lg">
                    Calculate Body Fat Percentage
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          {/* Ad Space */}
          <AdSenseSlot slot="results" />

          {/* Results */}
          {result && (
            <div className="space-y-6">
              {/* Main Result */}
              <Card>
                <CardContent className="p-8 text-center">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-primary-100 dark:bg-primary-900 text-primary rounded-full mb-6">
                    <Target className="h-10 w-10" />
                  </div>
                  <h3 className={`text-3xl font-bold mb-2 ${getCategoryColor(result.category)}`}>
                    {result.bodyFatPercentage}%
                  </h3>
                  <p className="text-xl text-gray-600 dark:text-gray-400 mb-4">
                    {result.category}
                  </p>
                  <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 max-w-md mx-auto">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Healthy Range for Your Age:</p>
                    <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                      {result.healthyRange.min}% - {result.healthyRange.max}%
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Body Composition */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-center">
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-gray-100">Lean Body Mass</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Muscle, bones, organs</p>
                      </div>
                      <span className="text-xl font-bold text-green-600 dark:text-green-400">{result.leanBodyMass} kg</span>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-center">
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-gray-100">Fat Mass</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Essential + stored fat</p>
                      </div>
                      <span className="text-xl font-bold text-orange-600 dark:text-orange-400">{result.fatMass} kg</span>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Body Fat Categories */}
              <Card>
                <CardHeader>
                  <CardTitle>Body Fat Categories for Women</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className={`flex justify-between items-center p-3 rounded-lg ${result.category === "Very Low" ? "bg-blue-50 dark:bg-blue-900" : "bg-gray-50 dark:bg-gray-800"}`}>
                      <span className="text-gray-700 dark:text-gray-300">Very Low</span>
                      <span className="font-semibold text-blue-600 dark:text-blue-400">10-15%</span>
                    </div>
                    <div className={`flex justify-between items-center p-3 rounded-lg ${result.category === "Healthy" ? "bg-green-50 dark:bg-green-900" : "bg-gray-50 dark:bg-gray-800"}`}>
                      <span className="text-gray-700 dark:text-gray-300">Healthy</span>
                      <span className="font-semibold text-green-600 dark:text-green-400">16-24%</span>
                    </div>
                    <div className={`flex justify-between items-center p-3 rounded-lg ${result.category === "Above Average" ? "bg-orange-50 dark:bg-orange-900" : "bg-gray-50 dark:bg-gray-800"}`}>
                      <span className="text-gray-700 dark:text-gray-300">Above Average</span>
                      <span className="font-semibold text-orange-600 dark:text-orange-400">25-31%</span>
                    </div>
                    <div className={`flex justify-between items-center p-3 rounded-lg ${result.category === "High" ? "bg-red-50 dark:bg-red-900" : "bg-gray-50 dark:bg-gray-800"}`}>
                      <span className="text-gray-700 dark:text-gray-300">High</span>
                      <span className="font-semibold text-red-600 dark:text-red-400">32%+</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Recommendations */}
              <Card>
                <CardHeader>
                  <CardTitle>Recommendations</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {result.recommendations.map((recommendation, index) => (
                      <li key={index} className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-600 dark:text-gray-400">{recommendation}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Information */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
            <Card>
              <CardHeader>
                <CardTitle>Understanding Body Fat</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <h4>Essential vs. Storage Fat:</h4>
                <ul>
                  <li><strong>Essential Fat:</strong> Necessary for normal physiological function (10-13% for women)</li>
                  <li><strong>Storage Fat:</strong> Adipose tissue that stores energy and provides insulation</li>
                </ul>
                <h4>Why Women Have Higher Body Fat:</h4>
                <ul>
                  <li>Essential fat requirements are higher due to reproductive functions</li>
                  <li>Hormones like estrogen promote fat storage</li>
                  <li>Fat distribution differs from men (hips/thighs vs. abdomen)</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Measurement Methods</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <h4>Method Accuracy:</h4>
                <ul>
                  <li><strong>US Navy:</strong> Most accurate of the three methods</li>
                  <li><strong>US Army:</strong> Similar to Navy method</li>
                  <li><strong>YMCA:</strong> Simplified but less precise</li>
                </ul>
                <h4>Measurement Tips:</h4>
                <ul>
                  <li>Measure at the same time of day</li>
                  <li>Use consistent measurement techniques</li>
                  <li>Take measurements when not bloated</li>
                  <li>Consider multiple methods for comparison</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
