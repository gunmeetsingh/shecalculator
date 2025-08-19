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

const tdeeSchema = z.object({
  height: z.number().min(100).max(250),
  weight: z.number().min(30).max(300),
  age: z.number().min(15).max(100),
  activityLevel: z.enum(["sedentary", "lightly-active", "moderately-active", "very-active", "super-active"]),
  goal: z.enum(["maintain", "lose-slow", "lose-moderate", "lose-fast", "gain-slow", "gain-moderate"]),
});

type TDEEFormData = z.infer<typeof tdeeSchema>;

interface TDEEResult {
  bmr: number;
  tdee: number;
  goalCalories: number;
  weeklyWeightChange: number;
  recommendations: string[];
  macros: {
    protein: { grams: number; calories: number };
    carbs: { grams: number; calories: number };
    fats: { grams: number; calories: number };
  };
}

const activityMultipliers = {
  "sedentary": { value: 1.2, label: "Sedentary (little/no exercise)" },
  "lightly-active": { value: 1.375, label: "Lightly active (light exercise 1-3 days/week)" },
  "moderately-active": { value: 1.55, label: "Moderately active (moderate exercise 3-5 days/week)" },
  "very-active": { value: 1.725, label: "Very active (hard exercise 6-7 days/week)" },
  "super-active": { value: 1.9, label: "Super active (very hard exercise & physical job)" },
};

const goalSettings = {
  "maintain": { deficit: 0, label: "Maintain current weight", weeklyChange: 0 },
  "lose-slow": { deficit: -250, label: "Lose weight slowly", weeklyChange: -0.25 },
  "lose-moderate": { deficit: -500, label: "Lose weight moderately", weeklyChange: -0.5 },
  "lose-fast": { deficit: -750, label: "Lose weight quickly", weeklyChange: -0.75 },
  "gain-slow": { deficit: 250, label: "Gain weight slowly", weeklyChange: 0.25 },
  "gain-moderate": { deficit: 500, label: "Gain weight moderately", weeklyChange: 0.5 },
};

export default function TDEECalculator() {
  const [result, setResult] = useState<TDEEResult | null>(null);

  const form = useForm<TDEEFormData>({
    resolver: zodResolver(tdeeSchema),
    defaultValues: {
      activityLevel: "moderately-active",
      goal: "maintain",
    },
  });

  const calculateTDEE = (data: TDEEFormData) => {
    // Calculate BMR using Mifflin-St Jeor equation for women
    const bmr = 10 * data.weight + 6.25 * data.height - 5 * data.age - 161;
    
    // Calculate TDEE
    const activityMultiplier = activityMultipliers[data.activityLevel].value;
    const tdee = bmr * activityMultiplier;
    
    // Calculate goal calories
    const goalCalories = tdee + goalSettings[data.goal].deficit;
    
    // Calculate macronutrients (using 40% carbs, 30% protein, 30% fat for women)
    const protein = {
      calories: Math.round(goalCalories * 0.30),
      grams: Math.round((goalCalories * 0.30) / 4)
    };
    const carbs = {
      calories: Math.round(goalCalories * 0.40),
      grams: Math.round((goalCalories * 0.40) / 4)
    };
    const fats = {
      calories: Math.round(goalCalories * 0.30),
      grams: Math.round((goalCalories * 0.30) / 9)
    };

    const recommendations = [];
    
    if (data.goal.includes("lose")) {
      recommendations.push(
        "Focus on creating a sustainable calorie deficit",
        "Prioritize protein to preserve muscle mass during weight loss",
        "Include strength training to maintain metabolism",
        "Stay hydrated and get adequate sleep for optimal results"
      );
      if (data.goal === "lose-fast") {
        recommendations.push("Monitor energy levels - adjust if feeling fatigued or weak");
      }
    } else if (data.goal.includes("gain")) {
      recommendations.push(
        "Focus on nutrient-dense foods to support healthy weight gain",
        "Include resistance training to build lean muscle mass",
        "Eat regular meals and snacks throughout the day",
        "Monitor gains to ensure you're gaining muscle, not just fat"
      );
    } else {
      recommendations.push(
        "Focus on maintaining current healthy habits",
        "Continue regular exercise and balanced nutrition",
        "Monitor weight weekly and adjust calories if needed"
      );
    }

    recommendations.push(
      "Your TDEE can vary by 10-15% based on daily activity and metabolism",
      "Track your progress and adjust calories based on real-world results",
      "Consider your menstrual cycle - metabolism can vary throughout the month"
    );

    return {
      bmr: Math.round(bmr),
      tdee: Math.round(tdee),
      goalCalories: Math.round(goalCalories),
      weeklyWeightChange: goalSettings[data.goal].weeklyChange,
      recommendations: recommendations.slice(0, 7),
      macros: { protein, carbs, fats }
    };
  };

  const onSubmit = (data: TDEEFormData) => {
    const result = calculateTDEE(data);
    setResult(result);
  };

  return (
    <>
      <SEO
        title="TDEE Calculator for Women - Total Daily Energy Expenditure"
        description="Calculate your TDEE and daily calorie needs for weight loss, maintenance, or gain. Get personalized macro recommendations for women."
        keywords="TDEE calculator women, total daily energy expenditure, calorie needs calculator, weight loss calculator women"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <Target className="h-12 w-12 text-primary mr-4" />
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100">
                TDEE Calculator
              </h1>
            </div>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Calculate your Total Daily Energy Expenditure and calorie goals
            </p>
          </div>

          {/* Calculator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Calculate Your TDEE</CardTitle>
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
                              {Object.entries(activityMultipliers).map(([key, { label }]) => (
                                <SelectItem key={key} value={key}>{label}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="goal"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Goal</FormLabel>
                        <FormControl>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {Object.entries(goalSettings).map(([key, { label }]) => (
                                <SelectItem key={key} value={key}>{label}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button type="submit" className="w-full" size="lg">
                    Calculate TDEE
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
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardContent className="p-8 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-400 rounded-full mb-4">
                      <Target className="h-8 w-8" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                      TDEE: {result.tdee} cal/day
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      Your maintenance calories
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-8 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-400 rounded-full mb-4">
                      <TrendingUp className="h-8 w-8" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                      Goal: {result.goalCalories} cal/day
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      {result.weeklyWeightChange !== 0 ? 
                        `${Math.abs(result.weeklyWeightChange)} kg/week ${result.weeklyWeightChange > 0 ? 'gain' : 'loss'}` :
                        'Maintain current weight'
                      }
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* BMR */}
              <Card>
                <CardContent className="p-6">
                  <div className="flex justify-between items-center">
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100">Basal Metabolic Rate (BMR)</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Calories needed at rest</p>
                    </div>
                    <span className="text-xl font-bold text-gray-900 dark:text-gray-100">{result.bmr} cal</span>
                  </div>
                </CardContent>
              </Card>

              {/* Macronutrients */}
              <Card>
                <CardHeader>
                  <CardTitle>Daily Macronutrient Goals</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-red-50 dark:bg-red-900 p-4 rounded-lg text-center">
                      <h4 className="font-semibold text-red-800 dark:text-red-200 mb-2">Protein (30%)</h4>
                      <p className="text-2xl font-bold text-red-600 dark:text-red-400">{result.macros.protein.grams}g</p>
                      <p className="text-sm text-red-700 dark:text-red-300">{result.macros.protein.calories} calories</p>
                    </div>

                    <div className="bg-blue-50 dark:bg-blue-900 p-4 rounded-lg text-center">
                      <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">Carbs (40%)</h4>
                      <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{result.macros.carbs.grams}g</p>
                      <p className="text-sm text-blue-700 dark:text-blue-300">{result.macros.carbs.calories} calories</p>
                    </div>

                    <div className="bg-yellow-50 dark:bg-yellow-900 p-4 rounded-lg text-center">
                      <h4 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">Fats (30%)</h4>
                      <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">{result.macros.fats.grams}g</p>
                      <p className="text-sm text-yellow-700 dark:text-yellow-300">{result.macros.fats.calories} calories</p>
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
                <CardTitle>What is TDEE?</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Total Daily Energy Expenditure (TDEE) is the total number of calories you burn in a day, including:
                </p>
                <ul>
                  <li><strong>BMR:</strong> Basic bodily functions (60-75%)</li>
                  <li><strong>Exercise:</strong> Planned physical activity (15-30%)</li>
                  <li><strong>NEAT:</strong> Non-exercise activity (15-30%)</li>
                  <li><strong>TEF:</strong> Thermic effect of food (8-12%)</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Using Your TDEE</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <h4>For Weight Management:</h4>
                <ul>
                  <li><strong>Weight Loss:</strong> Eat 300-750 calories below TDEE</li>
                  <li><strong>Maintenance:</strong> Eat at your TDEE level</li>
                  <li><strong>Weight Gain:</strong> Eat 250-500 calories above TDEE</li>
                </ul>
                <p className="text-gray-600 dark:text-gray-400 mt-4">
                  Remember: These are starting points. Adjust based on your results and how you feel.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
