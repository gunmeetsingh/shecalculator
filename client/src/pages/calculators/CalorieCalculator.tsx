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
import { Apple, Target, TrendingDown, TrendingUp, CheckCircle } from "lucide-react";
import AdSenseSlot from "@/components/AdSenseSlot";

const calorieSchema = z.object({
  age: z.number().min(15, "Age must be at least 15").max(80, "Age must be less than 80"),
  height: z.number().min(120, "Height must be at least 120 cm").max(220, "Height must be less than 220 cm"),
  weight: z.number().min(35, "Weight must be at least 35 kg").max(200, "Weight must be less than 200 kg"),
  activityLevel: z.string(),
  goal: z.string(),
  timeframe: z.number().optional(),
});

type CalorieFormData = z.infer<typeof calorieSchema>;

interface CalorieResult {
  bmr: number;
  tdee: number;
  maintenanceCalories: number;
  goalCalories: number;
  weightChangePerWeek: number;
  timeToGoal?: number;
  recommendations: string[];
}

export default function CalorieCalculator() {
  const [result, setResult] = useState<CalorieResult | null>(null);

  const form = useForm<CalorieFormData>({
    resolver: zodResolver(calorieSchema),
    defaultValues: {
      activityLevel: "moderate",
      goal: "maintain",
      timeframe: 12,
    },
  });

  const calculateCalories = (data: CalorieFormData) => {
    // Calculate BMR using Mifflin-St Jeor equation for women
    const bmr = (10 * data.weight) + (6.25 * data.height) - (5 * data.age) - 161;

    // Activity multipliers
    const activityMultipliers: Record<string, number> = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
      very_active: 1.9,
    };

    // Calculate TDEE
    const tdee = bmr * activityMultipliers[data.activityLevel];
    const maintenanceCalories = tdee;

    // Calculate goal calories and weight change
    let goalCalories = tdee;
    let weightChangePerWeek = 0;
    let timeToGoal;

    switch (data.goal) {
      case "lose_0.5":
        goalCalories = tdee - 250; // 0.5 lb per week
        weightChangePerWeek = -0.25; // kg
        break;
      case "lose_1":
        goalCalories = tdee - 500; // 1 lb per week
        weightChangePerWeek = -0.5; // kg
        break;
      case "lose_1.5":
        goalCalories = tdee - 750; // 1.5 lbs per week
        weightChangePerWeek = -0.75; // kg
        break;
      case "gain_0.5":
        goalCalories = tdee + 250; // 0.5 lb per week
        weightChangePerWeek = 0.25; // kg
        break;
      case "gain_1":
        goalCalories = tdee + 500; // 1 lb per week
        weightChangePerWeek = 0.5; // kg
        break;
      case "maintain":
      default:
        goalCalories = tdee;
        weightChangePerWeek = 0;
        break;
    }

    // Calculate time to goal if timeframe is provided
    if (data.timeframe && weightChangePerWeek !== 0) {
      const totalWeightChange = data.timeframe * weightChangePerWeek;
      timeToGoal = Math.abs(totalWeightChange);
    }

    // Ensure minimum calories for women (1200)
    goalCalories = Math.max(1200, goalCalories);

    // Generate recommendations
    const recommendations = [];
    
    if (data.goal.includes("lose")) {
      recommendations.push(
        "Focus on nutrient-dense, whole foods to maximize satiety",
        "Include protein with each meal to preserve muscle mass",
        "Stay hydrated and eat plenty of vegetables",
        "Don't go below 1200 calories per day without medical supervision"
      );
      
      if (goalCalories < 1300) {
        recommendations.push("Consider adding more physical activity instead of reducing calories further");
      }
    } else if (data.goal.includes("gain")) {
      recommendations.push(
        "Choose calorie-dense, nutritious foods like nuts and avocados",
        "Eat frequent, smaller meals throughout the day",
        "Include healthy fats and complex carbohydrates",
        "Focus on strength training to build lean muscle mass"
      );
    } else {
      recommendations.push(
        "Maintain consistent eating patterns",
        "Focus on balanced nutrition with all food groups",
        "Stay active with regular physical activity",
        "Monitor your weight regularly for any changes"
      );
    }

    recommendations.push(
      "Track your food intake to ensure you're meeting your calorie goals",
      "Adjust portions based on hunger and energy levels",
      "Be patient - sustainable changes take time"
    );

    return {
      bmr: Math.round(bmr),
      tdee: Math.round(tdee),
      maintenanceCalories: Math.round(maintenanceCalories),
      goalCalories: Math.round(goalCalories),
      weightChangePerWeek,
      timeToGoal,
      recommendations: recommendations.slice(0, 6),
    };
  };

  const onSubmit = (data: CalorieFormData) => {
    const result = calculateCalories(data);
    setResult(result);
  };

  const selectedGoal = form.watch("goal");

  return (
    <>
      <SEO
        title="Calorie Calculator for Women - Daily Calorie Needs Calculator"
        description="Calculate your daily calorie needs for weight loss, weight gain, or maintenance. Get personalized calorie recommendations based on your activity level and goals."
        keywords="calorie calculator women, daily calorie needs, weight loss calories, BMR calculator, TDEE calculator"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <Apple className="h-12 w-12 text-primary mr-4" />
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100">
                Calorie Calculator for Women
              </h1>
            </div>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Calculate your daily calorie needs based on your goals and activity level
            </p>
          </div>

          {/* Calculator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Calculate Your Daily Calorie Needs</CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <FormField
                      control={form.control}
                      name="age"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Age (years)</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              placeholder="25"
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
                      name="height"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Height (cm)</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              placeholder="165"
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
                      name="weight"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Current Weight (kg)</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              placeholder="60"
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
                              <SelectItem value="sedentary">Sedentary (little or no exercise)</SelectItem>
                              <SelectItem value="light">Light Activity (light exercise 1-3 days/week)</SelectItem>
                              <SelectItem value="moderate">Moderate Activity (moderate exercise 3-5 days/week)</SelectItem>
                              <SelectItem value="active">Active (hard exercise 6-7 days/week)</SelectItem>
                              <SelectItem value="very_active">Very Active (very hard exercise, physical job)</SelectItem>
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
                        <FormLabel>Weight Goal</FormLabel>
                        <FormControl>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="lose_1.5">Lose 1.5 lbs per week (aggressive)</SelectItem>
                              <SelectItem value="lose_1">Lose 1 lb per week (recommended)</SelectItem>
                              <SelectItem value="lose_0.5">Lose 0.5 lbs per week (moderate)</SelectItem>
                              <SelectItem value="maintain">Maintain current weight</SelectItem>
                              <SelectItem value="gain_0.5">Gain 0.5 lbs per week (lean gains)</SelectItem>
                              <SelectItem value="gain_1">Gain 1 lb per week (muscle building)</SelectItem>
                            </SelectContent>
                          </Select>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {selectedGoal !== "maintain" && (
                    <FormField
                      control={form.control}
                      name="timeframe"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Timeframe (weeks) - Optional</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              min="1"
                              max="52"
                              placeholder="12"
                              {...field}
                              onChange={(e) => field.onChange(parseInt(e.target.value) || undefined)}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  )}

                  <Button type="submit" className="w-full" size="lg">
                    Calculate My Calorie Needs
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
              {/* Main Results */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                  <CardContent className="p-6 text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 dark:bg-primary-900 text-primary rounded-full mb-3">
                      <Target className="h-6 w-6" />
                    </div>
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Goal Calories</h4>
                    <p className="text-2xl font-bold text-primary">{result.goalCalories}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">per day</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6 text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 dark:bg-blue-900 text-blue-500 rounded-full mb-3">
                      <Target className="h-6 w-6" />
                    </div>
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Maintenance</h4>
                    <p className="text-2xl font-bold text-blue-500">{result.maintenanceCalories}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">per day</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6 text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 dark:bg-green-900 text-green-500 rounded-full mb-3">
                      <Apple className="h-6 w-6" />
                    </div>
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">BMR</h4>
                    <p className="text-2xl font-bold text-green-500">{result.bmr}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">calories at rest</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6 text-center">
                    <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full mb-3 ${
                      result.weightChangePerWeek > 0 
                        ? "bg-orange-100 dark:bg-orange-900 text-orange-500"
                        : result.weightChangePerWeek < 0
                        ? "bg-red-100 dark:bg-red-900 text-red-500"
                        : "bg-gray-100 dark:bg-gray-900 text-gray-500"
                    }`}>
                      {result.weightChangePerWeek > 0 ? (
                        <TrendingUp className="h-6 w-6" />
                      ) : result.weightChangePerWeek < 0 ? (
                        <TrendingDown className="h-6 w-6" />
                      ) : (
                        <Target className="h-6 w-6" />
                      )}
                    </div>
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Weekly Change</h4>
                    <p className={`text-2xl font-bold ${
                      result.weightChangePerWeek > 0 
                        ? "text-orange-500"
                        : result.weightChangePerWeek < 0
                        ? "text-red-500"
                        : "text-gray-500"
                    }`}>
                      {result.weightChangePerWeek > 0 ? "+" : ""}{result.weightChangePerWeek} kg
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">expected</p>
                  </CardContent>
                </Card>
              </div>

              {/* Goal Projection */}
              {result.timeToGoal && (
                <Card>
                  <CardHeader>
                    <CardTitle>Goal Projection</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                        <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Expected Weight Change</h4>
                        <p className="text-xl font-bold text-gray-700 dark:text-gray-300">
                          {result.timeToGoal > 0 ? "+" : ""}{result.timeToGoal.toFixed(1)} kg
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">in {form.getValues("timeframe")} weeks</p>
                      </div>
                      <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                        <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Calorie Deficit/Surplus</h4>
                        <p className="text-xl font-bold text-gray-700 dark:text-gray-300">
                          {result.goalCalories - result.maintenanceCalories > 0 ? "+" : ""}
                          {result.goalCalories - result.maintenanceCalories} calories/day
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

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
                <CardTitle>Understanding Your Calorie Needs</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <h4>Key Metrics Explained</h4>
                <ul>
                  <li><strong>BMR:</strong> Calories needed for basic body functions at rest</li>
                  <li><strong>TDEE:</strong> Total daily energy expenditure including activity</li>
                  <li><strong>Maintenance:</strong> Calories needed to maintain current weight</li>
                  <li><strong>Goal Calories:</strong> Calories needed to reach your weight goal</li>
                </ul>
                <p>
                  These calculations provide a starting point. Monitor your progress and adjust as needed.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Tips for Success</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <h4>Making It Work</h4>
                <ul>
                  <li>Track your food intake accurately</li>
                  <li>Weigh yourself consistently (same time, same conditions)</li>
                  <li>Be patient - sustainable changes take time</li>
                  <li>Focus on nutrient-dense, whole foods</li>
                  <li>Stay hydrated and get adequate sleep</li>
                </ul>
                <div className="bg-yellow-50 dark:bg-yellow-900 border border-yellow-200 dark:border-yellow-700 rounded-lg p-4 mt-4">
                  <p className="text-sm text-yellow-800 dark:text-yellow-200 m-0">
                    <strong>Note:</strong> Individual results may vary. Consult with a healthcare provider before making significant dietary changes.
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
