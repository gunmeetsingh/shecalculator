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
import { Target, PieChart, CheckCircle, TrendingUp } from "lucide-react";
import AdSenseSlot from "@/components/AdSenseSlot";

const macroSchema = z.object({
  height: z.number().min(100).max(250),
  weight: z.number().min(30).max(300),
  age: z.number().min(15).max(100),
  activityLevel: z.enum(["sedentary", "lightly-active", "moderately-active", "very-active", "super-active"]),
  goal: z.enum(["lose-fat", "maintain", "lean-gain", "muscle-gain"]),
  bodyFatPercentage: z.number().min(10).max(50).optional(),
  dietPreference: z.enum(["balanced", "low-carb", "high-protein", "keto", "plant-based"]),
});

type MacroFormData = z.infer<typeof macroSchema>;

interface MacroResult {
  totalCalories: number;
  macros: {
    protein: { grams: number; calories: number; percentage: number };
    carbs: { grams: number; calories: number; percentage: number };
    fats: { grams: number; calories: number; percentage: number };
  };
  mealBreakdown: {
    breakfast: { protein: number; carbs: number; fats: number; calories: number };
    lunch: { protein: number; carbs: number; fats: number; calories: number };
    dinner: { protein: number; carbs: number; fats: number; calories: number };
    snacks: { protein: number; carbs: number; fats: number; calories: number };
  };
  recommendations: string[];
  foodSuggestions: {
    protein: string[];
    carbs: string[];
    fats: string[];
  };
}

const activityMultipliers = {
  "sedentary": { value: 1.2, label: "Sedentary (little/no exercise)" },
  "lightly-active": { value: 1.375, label: "Lightly active (light exercise 1-3 days/week)" },
  "moderately-active": { value: 1.55, label: "Moderately active (moderate exercise 3-5 days/week)" },
  "very-active": { value: 1.725, label: "Very active (hard exercise 6-7 days/week)" },
  "super-active": { value: 1.9, label: "Super active (very hard exercise & physical job)" },
};

const macroPresets = {
  "balanced": { protein: 25, carbs: 45, fats: 30 },
  "low-carb": { protein: 30, carbs: 25, fats: 45 },
  "high-protein": { protein: 35, carbs: 35, fats: 30 },
  "keto": { protein: 25, carbs: 5, fats: 70 },
  "plant-based": { protein: 20, carbs: 55, fats: 25 },
};

export default function MacroCalculator() {
  const [result, setResult] = useState<MacroResult | null>(null);

  const form = useForm<MacroFormData>({
    resolver: zodResolver(macroSchema),
    defaultValues: {
      activityLevel: "moderately-active",
      goal: "maintain",
      dietPreference: "balanced",
    },
  });

  const calculateMacros = (data: MacroFormData) => {
    // Calculate BMR using Mifflin-St Jeor equation for women
    const bmr = 10 * data.weight + 6.25 * data.height - 5 * data.age - 161;
    
    // Calculate TDEE
    const tdee = bmr * activityMultipliers[data.activityLevel].value;
    
    // Adjust calories based on goal
    let totalCalories = tdee;
    switch (data.goal) {
      case "lose-fat":
        totalCalories = tdee * 0.8; // 20% deficit
        break;
      case "maintain":
        totalCalories = tdee;
        break;
      case "lean-gain":
        totalCalories = tdee * 1.05; // 5% surplus
        break;
      case "muscle-gain":
        totalCalories = tdee * 1.15; // 15% surplus
        break;
    }

    // Get macro percentages based on diet preference and goal
    let macroPercentages = { ...macroPresets[data.dietPreference] };
    
    // Adjust based on goal
    if (data.goal === "lose-fat") {
      macroPercentages.protein += 5; // Higher protein for fat loss
      macroPercentages.carbs -= 5;
    } else if (data.goal === "muscle-gain") {
      macroPercentages.protein += 5; // Higher protein for muscle gain
      macroPercentages.fats -= 5;
    }

    // Calculate macro grams
    const proteinCalories = (totalCalories * macroPercentages.protein) / 100;
    const carbsCalories = (totalCalories * macroPercentages.carbs) / 100;
    const fatsCalories = (totalCalories * macroPercentages.fats) / 100;

    const macros = {
      protein: {
        grams: Math.round(proteinCalories / 4),
        calories: Math.round(proteinCalories),
        percentage: macroPercentages.protein
      },
      carbs: {
        grams: Math.round(carbsCalories / 4),
        calories: Math.round(carbsCalories),
        percentage: macroPercentages.carbs
      },
      fats: {
        grams: Math.round(fatsCalories / 9),
        calories: Math.round(fatsCalories),
        percentage: macroPercentages.fats
      }
    };

    // Calculate meal breakdown (example distribution)
    const mealBreakdown = {
      breakfast: {
        protein: Math.round(macros.protein.grams * 0.25),
        carbs: Math.round(macros.carbs.grams * 0.3),
        fats: Math.round(macros.fats.grams * 0.25),
        calories: Math.round(totalCalories * 0.25)
      },
      lunch: {
        protein: Math.round(macros.protein.grams * 0.3),
        carbs: Math.round(macros.carbs.grams * 0.35),
        fats: Math.round(macros.fats.grams * 0.3),
        calories: Math.round(totalCalories * 0.3)
      },
      dinner: {
        protein: Math.round(macros.protein.grams * 0.35),
        carbs: Math.round(macros.carbs.grams * 0.25),
        fats: Math.round(macros.fats.grams * 0.35),
        calories: Math.round(totalCalories * 0.35)
      },
      snacks: {
        protein: Math.round(macros.protein.grams * 0.1),
        carbs: Math.round(macros.carbs.grams * 0.1),
        fats: Math.round(macros.fats.grams * 0.1),
        calories: Math.round(totalCalories * 0.1)
      }
    };

    // Generate recommendations
    const recommendations = [];
    
    if (data.goal === "lose-fat") {
      recommendations.push(
        "Prioritize protein to preserve muscle mass during fat loss",
        "Time carbohydrates around workouts for better performance",
        "Include fibrous vegetables to help with satiety",
        "Consider intermittent fasting to help with calorie control"
      );
    } else if (data.goal === "muscle-gain") {
      recommendations.push(
        "Eat protein every 3-4 hours to optimize muscle protein synthesis",
        "Don't fear carbohydrates - they fuel your workouts",
        "Include healthy fats for hormone production",
        "Eat in a slight caloric surplus consistently"
      );
    } else {
      recommendations.push(
        "Focus on whole, minimally processed foods",
        "Stay consistent with your macro targets",
        "Adjust portions based on hunger and energy levels",
        "Include a variety of colorful fruits and vegetables"
      );
    }

    recommendations.push(
      "Track your food intake for better accuracy",
      "Adjust macros based on progress and how you feel",
      "Stay hydrated with at least 8 glasses of water daily"
    );

    // Food suggestions
    const foodSuggestions = {
      protein: [
        "Lean chicken breast", "Greek yogurt", "Eggs", "Salmon", "Tofu",
        "Lentils", "Cottage cheese", "Protein powder", "Turkey", "Quinoa"
      ],
      carbs: data.dietPreference === "keto" ? [
        "Leafy greens", "Broccoli", "Cauliflower", "Zucchini", "Asparagus"
      ] : [
        "Oats", "Brown rice", "Sweet potatoes", "Fruits", "Whole grain bread",
        "Quinoa", "Pasta", "Beans", "Vegetables"
      ],
      fats: [
        "Avocado", "Olive oil", "Nuts", "Seeds", "Fatty fish",
        "Coconut oil", "Nut butters", "Dark chocolate", "Olives"
      ]
    };

    return {
      totalCalories: Math.round(totalCalories),
      macros,
      mealBreakdown,
      recommendations: recommendations.slice(0, 6),
      foodSuggestions
    };
  };

  const onSubmit = (data: MacroFormData) => {
    const result = calculateMacros(data);
    setResult(result);
  };

  return (
    <>
      <SEO
        title="Macro Calculator for Women - Macronutrient Calculator"
        description="Calculate your daily macronutrient needs (protein, carbs, fats) based on your goals. Get personalized macro targets for weight loss, muscle gain, or maintenance."
        keywords="macro calculator women, macronutrient calculator, protein carbs fats calculator, nutrition calculator, diet macros"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <Target className="h-12 w-12 text-primary mr-4" />
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100">
                Macro Calculator
              </h1>
            </div>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Calculate your daily macronutrient needs for optimal nutrition and goal achievement
            </p>
          </div>

          {/* Calculator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Calculate Your Macros</CardTitle>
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

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                                <SelectItem value="lose-fat">Lose Fat</SelectItem>
                                <SelectItem value="maintain">Maintain Weight</SelectItem>
                                <SelectItem value="lean-gain">Lean Muscle Gain</SelectItem>
                                <SelectItem value="muscle-gain">Muscle Gain</SelectItem>
                              </SelectContent>
                            </Select>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="dietPreference"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Diet Preference</FormLabel>
                          <FormControl>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="balanced">Balanced Diet</SelectItem>
                                <SelectItem value="low-carb">Low Carb</SelectItem>
                                <SelectItem value="high-protein">High Protein</SelectItem>
                                <SelectItem value="keto">Ketogenic</SelectItem>
                                <SelectItem value="plant-based">Plant Based</SelectItem>
                              </SelectContent>
                            </Select>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="bodyFatPercentage"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Body Fat % (Optional)</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              placeholder="25"
                              {...field}
                              onChange={(e) => field.onChange(parseFloat(e.target.value) || undefined)}
                            />
                          </FormControl>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            For more accurate calculations
                          </p>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <Button type="submit" className="w-full" size="lg">
                    Calculate Macros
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
                    <PieChart className="h-10 w-10" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                    {result.totalCalories} Calories
                  </h3>
                  <p className="text-xl text-gray-600 dark:text-gray-400 mb-6">
                    Your daily calorie target
                  </p>
                </CardContent>
              </Card>

              {/* Macro Breakdown */}
              <Card>
                <CardHeader>
                  <CardTitle>Daily Macronutrient Targets</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-red-50 dark:bg-red-900 p-6 rounded-lg text-center">
                      <h4 className="font-semibold text-red-800 dark:text-red-200 mb-2">
                        Protein ({result.macros.protein.percentage}%)
                      </h4>
                      <p className="text-3xl font-bold text-red-600 dark:text-red-400 mb-2">
                        {result.macros.protein.grams}g
                      </p>
                      <p className="text-sm text-red-700 dark:text-red-300">
                        {result.macros.protein.calories} calories
                      </p>
                    </div>

                    <div className="bg-blue-50 dark:bg-blue-900 p-6 rounded-lg text-center">
                      <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">
                        Carbs ({result.macros.carbs.percentage}%)
                      </h4>
                      <p className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                        {result.macros.carbs.grams}g
                      </p>
                      <p className="text-sm text-blue-700 dark:text-blue-300">
                        {result.macros.carbs.calories} calories
                      </p>
                    </div>

                    <div className="bg-yellow-50 dark:bg-yellow-900 p-6 rounded-lg text-center">
                      <h4 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">
                        Fats ({result.macros.fats.percentage}%)
                      </h4>
                      <p className="text-3xl font-bold text-yellow-600 dark:text-yellow-400 mb-2">
                        {result.macros.fats.grams}g
                      </p>
                      <p className="text-sm text-yellow-700 dark:text-yellow-300">
                        {result.macros.fats.calories} calories
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Meal Breakdown */}
              <Card>
                <CardHeader>
                  <CardTitle>Suggested Meal Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {Object.entries(result.mealBreakdown).map(([meal, macros]) => (
                      <div key={meal} className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                        <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-3 capitalize">
                          {meal}
                        </h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-400">Calories:</span>
                            <span className="font-medium">{macros.calories}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-red-600">Protein:</span>
                            <span className="font-medium">{macros.protein}g</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-blue-600">Carbs:</span>
                            <span className="font-medium">{macros.carbs}g</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-yellow-600">Fats:</span>
                            <span className="font-medium">{macros.fats}g</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Food Suggestions */}
              <Card>
                <CardHeader>
                  <CardTitle>Food Suggestions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <h4 className="font-semibold text-red-800 dark:text-red-200 mb-3">Protein Sources</h4>
                      <div className="flex flex-wrap gap-2">
                        {result.foodSuggestions.protein.map((food, index) => (
                          <span key={index} className="px-2 py-1 bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 rounded-md text-sm">
                            {food}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-3">Carb Sources</h4>
                      <div className="flex flex-wrap gap-2">
                        {result.foodSuggestions.carbs.map((food, index) => (
                          <span key={index} className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-md text-sm">
                            {food}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-3">Fat Sources</h4>
                      <div className="flex flex-wrap gap-2">
                        {result.foodSuggestions.fats.map((food, index) => (
                          <span key={index} className="px-2 py-1 bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 rounded-md text-sm">
                            {food}
                          </span>
                        ))}
                      </div>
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
                <CardTitle>Understanding Macronutrients</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <h4>The Three Macronutrients:</h4>
                <ul>
                  <li><strong>Protein (4 cal/g):</strong> Building and repairing tissues, immune function</li>
                  <li><strong>Carbohydrates (4 cal/g):</strong> Primary energy source, brain fuel</li>
                  <li><strong>Fats (9 cal/g):</strong> Hormone production, vitamin absorption, satiety</li>
                </ul>
                <p className="text-gray-600 dark:text-gray-400 mt-4">
                  Each macronutrient plays a crucial role in optimal health and body composition.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Tracking Tips</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <h4>For Best Results:</h4>
                <ul>
                  <li>Use a food scale for accurate measurements</li>
                  <li>Track everything you eat and drink</li>
                  <li>Be consistent with your macro targets</li>
                  <li>Adjust based on progress and energy levels</li>
                  <li>Focus on whole, nutrient-dense foods</li>
                  <li>Allow for flexibility within your targets</li>
                </ul>
                <div className="bg-blue-50 dark:bg-blue-900 border border-blue-200 dark:border-blue-700 rounded-lg p-4 mt-4">
                  <p className="text-sm text-blue-800 dark:text-blue-200 m-0">
                    <strong>Remember:</strong> These are starting points. Adjust based on your progress, energy levels, and how you feel.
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
