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
import { Heart, Target, CheckCircle } from "lucide-react";
import AdSenseSlot from "@/components/AdSenseSlot";

const idealWeightSchema = z.object({
  height: z.number().min(100).max(250),
  age: z.number().min(15).max(100),
  frameSize: z.enum(["small", "medium", "large"]),
  activityLevel: z.enum(["sedentary", "light", "moderate", "active", "very-active"]),
});

type IdealWeightFormData = z.infer<typeof idealWeightSchema>;

interface IdealWeightResult {
  hamwi: number;
  robinson: number;
  miller: number;
  devine: number;
  recommendedRange: { min: number; max: number };
  currentStatus: string;
  recommendations: string[];
}

export default function IdealWeightCalculator() {
  const [result, setResult] = useState<IdealWeightResult | null>(null);

  const form = useForm<IdealWeightFormData>({
    resolver: zodResolver(idealWeightSchema),
    defaultValues: {
      frameSize: "medium",
      activityLevel: "moderate",
    },
  });

  const calculateIdealWeight = (data: IdealWeightFormData) => {
    const heightInInches = data.height / 2.54; // Convert cm to inches
    const heightOver5Feet = heightInInches - 60; // Height over 5 feet (60 inches)

    // Hamwi Formula for women: 100 + (5 * inches over 5 feet)
    const hamwi = 100 + (5 * Math.max(0, heightOver5Feet));

    // Robinson Formula for women: 108.9 + (3.5 * inches over 5 feet)
    const robinson = 108.9 + (3.5 * Math.max(0, heightOver5Feet));

    // Miller Formula for women: 117 + (3.2 * inches over 5 feet)
    const miller = 117 + (3.2 * Math.max(0, heightOver5Feet));

    // Devine Formula for women: 110 + (5 * inches over 5 feet)
    const devine = 110 + (5 * Math.max(0, heightOver5Feet));

    // Convert pounds to kg
    const hamwiKg = hamwi * 0.453592;
    const robinsonKg = robinson * 0.453592;
    const millerKg = miller * 0.453592;
    const devineKg = devine * 0.453592;

    // Calculate recommended range based on frame size and activity level
    const baseWeight = (hamwiKg + robinsonKg + millerKg + devineKg) / 4;
    
    let frameAdjustment = 0;
    if (data.frameSize === "small") frameAdjustment = -0.1;
    else if (data.frameSize === "large") frameAdjustment = 0.1;

    let activityAdjustment = 0;
    if (data.activityLevel === "very-active") activityAdjustment = 0.05;
    else if (data.activityLevel === "active") activityAdjustment = 0.03;

    const adjustedWeight = baseWeight * (1 + frameAdjustment + activityAdjustment);
    const recommendedRange = {
      min: Math.round((adjustedWeight * 0.9) * 10) / 10,
      max: Math.round((adjustedWeight * 1.1) * 10) / 10,
    };

    const recommendations = [
      "Focus on maintaining a healthy lifestyle rather than just reaching a number",
      "Include both cardiovascular exercise and strength training",
      "Eat a balanced diet with plenty of fruits and vegetables",
      "Stay hydrated and get adequate sleep",
      "Consider body composition, not just weight",
      "Consult with healthcare professionals for personalized advice",
      "Remember that muscle weighs more than fat"
    ];

    if (data.age >= 50) {
      recommendations.unshift("Focus on maintaining muscle mass as you age");
    }

    if (data.frameSize === "small") {
      recommendations.push("Small frame individuals may be healthy at lower weights");
    } else if (data.frameSize === "large") {
      recommendations.push("Large frame individuals may be healthy at higher weights");
    }

    return {
      hamwi: Math.round(hamwiKg * 10) / 10,
      robinson: Math.round(robinsonKg * 10) / 10,
      miller: Math.round(millerKg * 10) / 10,
      devine: Math.round(devineKg * 10) / 10,
      recommendedRange,
      currentStatus: "Use this range as a general guideline for your health journey",
      recommendations: recommendations.slice(0, 6),
    };
  };

  const onSubmit = (data: IdealWeightFormData) => {
    const result = calculateIdealWeight(data);
    setResult(result);
  };

  return (
    <>
      <SEO
        title="Ideal Weight Calculator for Women - Healthy Weight Range Calculator"
        description="Calculate your ideal weight range using multiple proven formulas. Get personalized recommendations for healthy weight goals based on height, age, and body frame."
        keywords="ideal weight calculator women, healthy weight calculator, target weight calculator, optimal weight range"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <Heart className="h-12 w-12 text-primary mr-4" />
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100">
                Ideal Weight Calculator
              </h1>
            </div>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Calculate your ideal weight range using multiple proven formulas and get personalized health recommendations
            </p>
          </div>

          {/* Calculator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Calculate Your Ideal Weight Range</CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="frameSize"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Body Frame Size</FormLabel>
                          <FormControl>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="small">Small Frame</SelectItem>
                                <SelectItem value="medium">Medium Frame</SelectItem>
                                <SelectItem value="large">Large Frame</SelectItem>
                              </SelectContent>
                            </Select>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="activityLevel"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Activity Level</FormLabel>
                          <FormControl>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="sedentary">Sedentary (little exercise)</SelectItem>
                                <SelectItem value="light">Light (light exercise 1-3 days/week)</SelectItem>
                                <SelectItem value="moderate">Moderate (moderate exercise 3-5 days/week)</SelectItem>
                                <SelectItem value="active">Active (hard exercise 6-7 days/week)</SelectItem>
                                <SelectItem value="very-active">Very Active (very hard exercise & physical job)</SelectItem>
                              </SelectContent>
                            </Select>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <Button type="submit" className="w-full" size="lg">
                    Calculate Ideal Weight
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
                    <Heart className="h-10 w-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                    Recommended Weight Range
                  </h3>
                  <p className="text-3xl font-bold text-primary mb-4">
                    {result.recommendedRange.min} - {result.recommendedRange.max} kg
                  </p>
                  <p className="text-gray-600 dark:text-gray-400">
                    {result.currentStatus}
                  </p>
                </CardContent>
              </Card>

              {/* Formula Results */}
              <Card>
                <CardHeader>
                  <CardTitle>Results by Formula</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-blue-50 dark:bg-blue-900 p-4 rounded-lg text-center">
                      <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">Hamwi Formula</h4>
                      <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{result.hamwi} kg</p>
                      <p className="text-sm text-blue-700 dark:text-blue-300">Most commonly used</p>
                    </div>

                    <div className="bg-green-50 dark:bg-green-900 p-4 rounded-lg text-center">
                      <h4 className="font-semibold text-green-800 dark:text-green-200 mb-2">Robinson Formula</h4>
                      <p className="text-2xl font-bold text-green-600 dark:text-green-400">{result.robinson} kg</p>
                      <p className="text-sm text-green-700 dark:text-green-300">Modern adaptation</p>
                    </div>

                    <div className="bg-purple-50 dark:bg-purple-900 p-4 rounded-lg text-center">
                      <h4 className="font-semibold text-purple-800 dark:text-purple-200 mb-2">Miller Formula</h4>
                      <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">{result.miller} kg</p>
                      <p className="text-sm text-purple-700 dark:text-purple-300">Alternative method</p>
                    </div>

                    <div className="bg-orange-50 dark:bg-orange-900 p-4 rounded-lg text-center">
                      <h4 className="font-semibold text-orange-800 dark:text-orange-200 mb-2">Devine Formula</h4>
                      <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">{result.devine} kg</p>
                      <p className="text-sm text-orange-700 dark:text-orange-300">Medical dosing reference</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Recommendations */}
              <Card>
                <CardHeader>
                  <CardTitle>Health Recommendations</CardTitle>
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
                <CardTitle>Understanding Ideal Weight</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <h4>What is Ideal Weight?</h4>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Ideal weight is an estimated weight range that is considered optimal for your height and body frame, promoting overall health and longevity.
                </p>
                <h4>Important Considerations:</h4>
                <ul>
                  <li>These formulas provide estimates, not absolute targets</li>
                  <li>Individual body composition varies significantly</li>
                  <li>Muscle mass affects weight more than fat</li>
                  <li>Age and activity level influence optimal weight</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Beyond the Numbers</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <h4>Focus on Health, Not Just Weight:</h4>
                <ul>
                  <li><strong>Body Composition:</strong> Muscle vs. fat ratio is more important than weight</li>
                  <li><strong>Fitness Level:</strong> Cardiovascular and strength fitness matter</li>
                  <li><strong>Energy Levels:</strong> How you feel daily is crucial</li>
                  <li><strong>Health Markers:</strong> Blood pressure, cholesterol, blood sugar levels</li>
                </ul>
                <p className="text-gray-600 dark:text-gray-400 mt-4">
                  Remember: A healthy lifestyle with balanced nutrition and regular exercise is more important than reaching a specific number on the scale.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
