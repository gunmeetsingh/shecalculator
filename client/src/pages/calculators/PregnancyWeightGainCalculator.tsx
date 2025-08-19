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
import { Scale, TrendingUp, CheckCircle, AlertTriangle } from "lucide-react";
import AdSenseSlot from "@/components/AdSenseSlot";

const pregnancyWeightSchema = z.object({
  prePregnancyWeight: z.number().min(35).max(200),
  currentWeight: z.number().min(35).max(250),
  height: z.number().min(140).max(200),
  gestationalWeek: z.number().min(1).max(42),
  pregnancyType: z.enum(["single", "twins", "triplets"]),
  age: z.number().min(15).max(50),
});

type PregnancyWeightFormData = z.infer<typeof pregnancyWeightSchema>;

interface PregnancyWeightResult {
  prePregnancyBMI: number;
  bmiCategory: string;
  recommendedGain: { min: number; max: number };
  currentGain: number;
  weeklyGainNeeded: number;
  status: "under" | "normal" | "over";
  projectedTotalGain: number;
  recommendations: string[];
  trimesterTargets: {
    first: number;
    second: number;
    third: number;
  };
}

export default function PregnancyWeightGainCalculator() {
  const [result, setResult] = useState<PregnancyWeightResult | null>(null);

  const form = useForm<PregnancyWeightFormData>({
    resolver: zodResolver(pregnancyWeightSchema),
    defaultValues: {
      pregnancyType: "single",
    },
  });

  const calculatePregnancyWeight = (data: PregnancyWeightFormData) => {
    const heightInM = data.height / 100;
    const prePregnancyBMI = data.prePregnancyWeight / (heightInM * heightInM);
    
    // Determine BMI category
    let bmiCategory = "";
    let recommendedGain = { min: 0, max: 0 };
    
    // IOM guidelines for weight gain during pregnancy
    if (data.pregnancyType === "single") {
      if (prePregnancyBMI < 18.5) {
        bmiCategory = "Underweight";
        recommendedGain = { min: 12.5, max: 18 };
      } else if (prePregnancyBMI < 25) {
        bmiCategory = "Normal Weight";
        recommendedGain = { min: 11.5, max: 16 };
      } else if (prePregnancyBMI < 30) {
        bmiCategory = "Overweight";
        recommendedGain = { min: 7, max: 11.5 };
      } else {
        bmiCategory = "Obese";
        recommendedGain = { min: 5, max: 9 };
      }
    } else if (data.pregnancyType === "twins") {
      // Twin pregnancy guidelines
      if (prePregnancyBMI < 25) {
        bmiCategory = "Normal Weight (Twins)";
        recommendedGain = { min: 17, max: 25 };
      } else if (prePregnancyBMI < 30) {
        bmiCategory = "Overweight (Twins)";
        recommendedGain = { min: 14, max: 23 };
      } else {
        bmiCategory = "Obese (Twins)";
        recommendedGain = { min: 11, max: 19 };
      }
    } else {
      // Triplets - limited guidelines
      bmiCategory = "Multiple Pregnancy";
      recommendedGain = { min: 22, max: 28 };
    }
    
    const currentGain = data.currentWeight - data.prePregnancyWeight;
    
    // Calculate expected gain for current week
    const totalWeeks = 40;
    const expectedGainAtWeek = (recommendedGain.min + recommendedGain.max) / 2 * (data.gestationalWeek / totalWeeks);
    
    // Determine status
    let status: "under" | "normal" | "over" = "normal";
    if (currentGain < expectedGainAtWeek - 2) status = "under";
    else if (currentGain > expectedGainAtWeek + 2) status = "over";
    
    // Calculate weekly gain needed for remaining weeks
    const remainingWeeks = Math.max(1, totalWeeks - data.gestationalWeek);
    const targetTotalGain = (recommendedGain.min + recommendedGain.max) / 2;
    const remainingGainNeeded = Math.max(0, targetTotalGain - currentGain);
    const weeklyGainNeeded = remainingGainNeeded / remainingWeeks;
    
    // Project total gain
    const projectedTotalGain = currentGain + (weeklyGainNeeded * remainingWeeks);
    
    // Trimester targets (approximate distribution)
    const trimesterTargets = {
      first: targetTotalGain * 0.1, // ~10% in first trimester
      second: targetTotalGain * 0.4, // ~40% in second trimester  
      third: targetTotalGain * 0.5, // ~50% in third trimester
    };
    
    const recommendations = [];
    
    if (status === "under") {
      recommendations.push(
        "You may be gaining weight too slowly - consult your healthcare provider",
        "Focus on nutrient-dense, calorie-rich foods",
        "Add healthy snacks between meals",
        "Consider protein shakes or smoothies",
        "Monitor for any underlying issues affecting appetite"
      );
    } else if (status === "over") {
      recommendations.push(
        "You may be gaining weight too quickly - discuss with your doctor",
        "Focus on nutrient-dense, lower-calorie foods",
        "Increase physical activity as approved by your healthcare provider",
        "Limit empty calories from sweets and processed foods",
        "Monitor portion sizes and eat slowly"
      );
    } else {
      recommendations.push(
        "Your weight gain is within the recommended range",
        "Continue your current healthy eating patterns",
        "Maintain regular, moderate physical activity",
        "Focus on balanced nutrition with variety",
        "Keep monitoring your weight gain weekly"
      );
    }
    
    recommendations.push(
      "Take prenatal vitamins as recommended",
      "Stay hydrated with plenty of water",
      "Regular prenatal checkups are essential"
    );
    
    return {
      prePregnancyBMI: Math.round(prePregnancyBMI * 10) / 10,
      bmiCategory,
      recommendedGain,
      currentGain: Math.round(currentGain * 10) / 10,
      weeklyGainNeeded: Math.round(weeklyGainNeeded * 100) / 100,
      status,
      projectedTotalGain: Math.round(projectedTotalGain * 10) / 10,
      recommendations: recommendations.slice(0, 7),
      trimesterTargets
    };
  };

  const onSubmit = (data: PregnancyWeightFormData) => {
    const result = calculatePregnancyWeight(data);
    setResult(result);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "under": return "text-blue-600 dark:text-blue-400";
      case "normal": return "text-green-600 dark:text-green-400";
      case "over": return "text-orange-600 dark:text-orange-400";
      default: return "text-gray-600 dark:text-gray-400";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "under": return <TrendingUp className="h-8 w-8 text-blue-500 rotate-180" />;
      case "normal": return <CheckCircle className="h-8 w-8 text-green-500" />;
      case "over": return <AlertTriangle className="h-8 w-8 text-orange-500" />;
      default: return <Scale className="h-8 w-8 text-gray-500" />;
    }
  };

  return (
    <>
      <SEO
        title="Pregnancy Weight Gain Calculator - Track Healthy Weight Gain"
        description="Monitor your pregnancy weight gain with our calculator. Get personalized recommendations based on your BMI and gestational week for a healthy pregnancy."
        keywords="pregnancy weight gain calculator, healthy pregnancy weight, gestational weight gain, pregnancy BMI calculator"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <Scale className="h-12 w-12 text-primary mr-4" />
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100">
                Pregnancy Weight Gain Calculator
              </h1>
            </div>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Track your pregnancy weight gain and ensure you're on track for a healthy pregnancy
            </p>
          </div>

          {/* Calculator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Calculate Your Pregnancy Weight Gain</CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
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
                              placeholder="165"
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
                      name="prePregnancyWeight"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Pre-pregnancy Weight (kg)</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              placeholder="60"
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
                      name="currentWeight"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Current Weight (kg)</FormLabel>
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
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <FormField
                      control={form.control}
                      name="gestationalWeek"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Gestational Week</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              placeholder="20"
                              {...field}
                              onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="pregnancyType"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Pregnancy Type</FormLabel>
                          <FormControl>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="single">Single Baby</SelectItem>
                                <SelectItem value="twins">Twins</SelectItem>
                                <SelectItem value="triplets">Triplets</SelectItem>
                              </SelectContent>
                            </Select>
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
                              placeholder="28"
                              {...field}
                              onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <Button type="submit" className="w-full" size="lg">
                    Analyze Weight Gain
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
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-full mb-6">
                    {getStatusIcon(result.status)}
                  </div>
                  <h3 className={`text-3xl font-bold mb-2 ${getStatusColor(result.status)}`}>
                    {result.currentGain >= 0 ? '+' : ''}{result.currentGain} kg
                  </h3>
                  <p className="text-xl text-gray-600 dark:text-gray-400 mb-6">
                    Current weight gain at {form.getValues("gestationalWeek")} weeks
                  </p>
                  
                  <div className="bg-white dark:bg-gray-800 rounded-lg p-4 max-w-lg mx-auto">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-gray-500 dark:text-gray-400">Pre-pregnancy BMI</p>
                        <p className="font-semibold text-gray-900 dark:text-gray-100">{result.prePregnancyBMI}</p>
                        <p className="text-xs text-gray-400">{result.bmiCategory}</p>
                      </div>
                      <div>
                        <p className="text-gray-500 dark:text-gray-400">Recommended Total</p>
                        <p className="font-semibold text-gray-900 dark:text-gray-100">
                          {result.recommendedGain.min} - {result.recommendedGain.max} kg
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Weight Gain Progress */}
              <Card>
                <CardHeader>
                  <CardTitle>Weight Gain Analysis</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-blue-50 dark:bg-blue-900 p-6 rounded-lg text-center">
                      <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">Weekly Target</h4>
                      <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                        {result.weeklyGainNeeded} kg
                      </p>
                      <p className="text-sm text-blue-700 dark:text-blue-300">For remaining weeks</p>
                    </div>

                    <div className="bg-green-50 dark:bg-green-900 p-6 rounded-lg text-center">
                      <h4 className="font-semibold text-green-800 dark:text-green-200 mb-2">Projected Total</h4>
                      <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                        {result.projectedTotalGain} kg
                      </p>
                      <p className="text-sm text-green-700 dark:text-green-300">By delivery</p>
                    </div>

                    <div className={`p-6 rounded-lg text-center ${
                      result.status === 'normal' ? 'bg-green-50 dark:bg-green-900' :
                      result.status === 'under' ? 'bg-blue-50 dark:bg-blue-900' :
                      'bg-orange-50 dark:bg-orange-900'
                    }`}>
                      <h4 className={`font-semibold mb-2 ${
                        result.status === 'normal' ? 'text-green-800 dark:text-green-200' :
                        result.status === 'under' ? 'text-blue-800 dark:text-blue-200' :
                        'text-orange-800 dark:text-orange-200'
                      }`}>Status</h4>
                      <p className={`text-lg font-bold ${
                        result.status === 'normal' ? 'text-green-600 dark:text-green-400' :
                        result.status === 'under' ? 'text-blue-600 dark:text-blue-400' :
                        'text-orange-600 dark:text-orange-400'
                      }`}>
                        {result.status === 'normal' ? 'On Track' :
                         result.status === 'under' ? 'Below Target' : 'Above Target'}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Trimester Breakdown */}
              <Card>
                <CardHeader>
                  <CardTitle>Trimester Weight Gain Targets</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">First Trimester</h4>
                      <p className="text-lg font-bold text-primary">{result.trimesterTargets.first.toFixed(1)} kg</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Weeks 1-13</p>
                    </div>
                    <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Second Trimester</h4>
                      <p className="text-lg font-bold text-primary">{result.trimesterTargets.second.toFixed(1)} kg</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Weeks 14-27</p>
                    </div>
                    <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Third Trimester</h4>
                      <p className="text-lg font-bold text-primary">{result.trimesterTargets.third.toFixed(1)} kg</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Weeks 28-40</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Recommendations */}
              <Card>
                <CardHeader>
                  <CardTitle>Personalized Recommendations</CardTitle>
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
                <CardTitle>Weight Gain Guidelines</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <h4>IOM Recommendations by Pre-pregnancy BMI:</h4>
                <ul>
                  <li><strong>Underweight (BMI {'<'} 18.5):</strong> 12.5-18 kg</li>
                  <li><strong>Normal Weight (BMI 18.5-24.9):</strong> 11.5-16 kg</li>
                  <li><strong>Overweight (BMI 25-29.9):</strong> 7-11.5 kg</li>
                  <li><strong>Obese (BMI ≥ 30):</strong> 5-9 kg</li>
                </ul>
                <p className="text-gray-600 dark:text-gray-400 mt-4">
                  Twin pregnancies require higher weight gain: 17-25 kg for normal weight women.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Healthy Weight Gain Tips</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <h4>For Optimal Pregnancy Health:</h4>
                <ul>
                  <li>Focus on nutrient-dense foods</li>
                  <li>Eat regular, balanced meals</li>
                  <li>Stay active with approved exercises</li>
                  <li>Monitor weight gain weekly</li>
                  <li>Avoid "eating for two" - you only need 300-500 extra calories</li>
                  <li>Stay hydrated and get adequate rest</li>
                </ul>
                <div className="bg-yellow-50 dark:bg-yellow-900 border border-yellow-200 dark:border-yellow-700 rounded-lg p-4 mt-4">
                  <p className="text-sm text-yellow-800 dark:text-yellow-200 m-0">
                    <strong>Important:</strong> Always consult your healthcare provider about weight gain concerns during pregnancy.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
