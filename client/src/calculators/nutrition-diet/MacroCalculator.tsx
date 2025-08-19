import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import SEO from "@/components/SEO";
import { calculateBMR, calculateTDEE, calculateMacros } from "@/lib/calculatorUtils";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { PieChart, Target, Info } from "lucide-react";

const macroSchema = z.object({
  weight: z.number().min(30, "Weight must be at least 30").max(500, "Weight must be less than 500"),
  height: z.number().min(100, "Height must be at least 100cm or 3ft").max(250, "Height must be less than 250cm or 8ft"),
  age: z.number().min(10, "Age must be at least 10").max(120, "Age must be less than 120"),
  gender: z.enum(["female", "male"]),
  activityLevel: z.enum(["sedentary", "lightly_active", "moderately_active", "very_active", "extremely_active"]),
  goal: z.enum(["lose", "maintain", "gain"]),
  weightUnit: z.enum(["kg", "lbs"]),
  heightUnit: z.enum(["cm", "ft"]),
});

type MacroForm = z.infer<typeof macroSchema>;

interface MacroResult {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  proteinCalories: number;
  carbCalories: number;
  fatCalories: number;
  proteinPercentage: number;
  carbPercentage: number;
  fatPercentage: number;
}

export default function MacroCalculator() {
  const [result, setResult] = useState<MacroResult | null>(null);
  const [showResult, setShowResult] = useState(false);

  const form = useForm<MacroForm>({
    resolver: zodResolver(macroSchema),
    defaultValues: {
      weight: 0,
      height: 0,
      age: 0,
      gender: "female",
      activityLevel: "moderately_active",
      goal: "maintain",
      weightUnit: "kg",
      heightUnit: "cm",
    },
  });

  const onSubmit = (data: MacroForm) => {
    // Calculate BMR and TDEE
    const bmrResult = calculateBMR(data.weight, data.height, data.age, data.gender, data.weightUnit, data.heightUnit);
    const tdeeResult = calculateTDEE(bmrResult.bmr, data.activityLevel);
    
    // Adjust calories based on goal
    let targetCalories = tdeeResult.tdee;
    if (data.goal === 'lose') {
      targetCalories = tdeeResult.tdee - 500; // 1 lb per week loss
    } else if (data.goal === 'gain') {
      targetCalories = tdeeResult.tdee + 500; // 1 lb per week gain
    }
    
    // Calculate macros
    const macroResult = calculateMacros(targetCalories, data.goal, data.activityLevel);
    
    // Calculate percentages and calories from each macro
    const proteinCalories = macroResult.protein * 4;
    const carbCalories = macroResult.carbs * 4;
    const fatCalories = macroResult.fat * 9;
    
    const proteinPercentage = Math.round((proteinCalories / targetCalories) * 100);
    const carbPercentage = Math.round((carbCalories / targetCalories) * 100);
    const fatPercentage = Math.round((fatCalories / targetCalories) * 100);

    setResult({
      calories: targetCalories,
      protein: macroResult.protein,
      carbs: macroResult.carbs,
      fat: macroResult.fat,
      proteinCalories,
      carbCalories,
      fatCalories,
      proteinPercentage,
      carbPercentage,
      fatPercentage,
    });
    setShowResult(true);
  };

  const getGoalDescription = (goal: string) => {
    const descriptions = {
      lose: "Weight loss with moderate caloric deficit",
      maintain: "Weight maintenance at current level",
      gain: "Weight gain with caloric surplus"
    };
    return descriptions[goal as keyof typeof descriptions];
  };

  const getActivityDescription = (level: string) => {
    const descriptions = {
      sedentary: "Little to no exercise, desk job",
      lightly_active: "Light exercise 1-3 days/week",
      moderately_active: "Moderate exercise 3-5 days/week",
      very_active: "Hard exercise 6-7 days/week",
      extremely_active: "Very hard exercise, physical job"
    };
    return descriptions[level as keyof typeof descriptions];
  };

  return (
    <>
      <SEO
        title="Macro Calculator for Women - Calculate Macronutrients | SheCalculator"
        description="Calculate your optimal macronutrient breakdown (protein, carbs, fat) based on your goals, activity level, and body composition."
        keywords="macro calculator women, macronutrient calculator, protein carb fat calculator, nutrition calculator"
      />

      <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <PieChart className="h-12 w-12 text-orange-500 mr-3" />
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-gray-100">
                Macro Calculator for Women
              </h1>
            </div>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Calculate your optimal macronutrient breakdown for your health and fitness goals.
            </p>
          </div>

          {/* Calculator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Target className="h-5 w-5 mr-2 text-orange-500" />
                Calculate Your Macros
              </CardTitle>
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
                          <FormLabel>Height</FormLabel>
                          <div className="flex space-x-2">
                            <FormControl>
                              <Input
                                type="number"
                                step="0.1"
                                placeholder="Enter your height"
                                {...field}
                                onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                              />
                            </FormControl>
                            <FormField
                              control={form.control}
                              name="heightUnit"
                              render={({ field }) => (
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                  <SelectTrigger className="w-20">
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="cm">cm</SelectItem>
                                    <SelectItem value="ft">ft</SelectItem>
                                  </SelectContent>
                                </Select>
                              )}
                            />
                          </div>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="weight"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Weight</FormLabel>
                          <div className="flex space-x-2">
                            <FormControl>
                              <Input
                                type="number"
                                step="0.1"
                                placeholder="Enter your weight"
                                {...field}
                                onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                              />
                            </FormControl>
                            <FormField
                              control={form.control}
                              name="weightUnit"
                              render={({ field }) => (
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                  <SelectTrigger className="w-20">
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="kg">kg</SelectItem>
                                    <SelectItem value="lbs">lbs</SelectItem>
                                  </SelectContent>
                                </Select>
                              )}
                            />
                          </div>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="age"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Age</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              placeholder="Enter your age"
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
                      name="gender"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Gender</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="female">Female</SelectItem>
                              <SelectItem value="male">Male</SelectItem>
                            </SelectContent>
                          </Select>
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
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="sedentary">Sedentary</SelectItem>
                              <SelectItem value="lightly_active">Lightly Active</SelectItem>
                              <SelectItem value="moderately_active">Moderately Active</SelectItem>
                              <SelectItem value="very_active">Very Active</SelectItem>
                              <SelectItem value="extremely_active">Extremely Active</SelectItem>
                            </SelectContent>
                          </Select>
                          <p className="text-xs text-gray-500 mt-1">
                            {getActivityDescription(field.value)}
                          </p>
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
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="lose">Lose Weight</SelectItem>
                              <SelectItem value="maintain">Maintain Weight</SelectItem>
                              <SelectItem value="gain">Gain Weight</SelectItem>
                            </SelectContent>
                          </Select>
                          <p className="text-xs text-gray-500 mt-1">
                            {getGoalDescription(field.value)}
                          </p>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full bg-orange-500 hover:bg-orange-600">
                    Calculate Macros
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          {/* Results */}
          {showResult && result && (
            <Card className="mb-8 border-l-4 border-orange-500">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 dark:bg-orange-900 text-orange-600 dark:text-orange-400 rounded-full mb-4">
                    <PieChart className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                    Your Macro Breakdown
                  </h3>
                  <p className="text-lg text-orange-600 dark:text-orange-400">
                    {result.calories} calories per day
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  <div className="bg-red-50 dark:bg-red-900 rounded-lg p-6 text-center">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Protein</h4>
                    <p className="text-3xl font-bold text-red-600 dark:text-red-400">{result.protein}g</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{result.proteinPercentage}% of calories</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{result.proteinCalories} calories</p>
                  </div>

                  <div className="bg-green-50 dark:bg-green-900 rounded-lg p-6 text-center">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Carbohydrates</h4>
                    <p className="text-3xl font-bold text-green-600 dark:text-green-400">{result.carbs}g</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{result.carbPercentage}% of calories</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{result.carbCalories} calories</p>
                  </div>

                  <div className="bg-blue-50 dark:bg-blue-900 rounded-lg p-6 text-center">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Fat</h4>
                    <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{result.fat}g</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{result.fatPercentage}% of calories</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{result.fatCalories} calories</p>
                  </div>
                </div>

                <div className="bg-orange-50 dark:bg-orange-900 rounded-lg p-6 mb-6">
                  <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">Daily Macro Distribution</h4>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Protein ({result.proteinPercentage}%)</span>
                        <span>{result.protein}g</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-red-500 h-2 rounded-full" style={{ width: `${result.proteinPercentage}%` }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Carbohydrates ({result.carbPercentage}%)</span>
                        <span>{result.carbs}g</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{ width: `${result.carbPercentage}%` }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Fat ({result.fatPercentage}%)</span>
                        <span>{result.fat}g</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${result.fatPercentage}%` }}></div>
                      </div>
                    </div>
                  </div>
                </div>

                <Alert>
                  <Info className="h-4 w-4" />
                  <AlertDescription>
                    <strong>Note:</strong> These calculations are based on standard formulas and average values. Individual needs may vary based on metabolism, body composition, medical conditions, and specific goals. Consult a registered dietitian for personalized nutrition advice.
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          )}

          {/* SEO Content */}
          <div className="prose prose-lg max-w-none dark:prose-invert">
            <h2>Understanding Macronutrients for Women</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h3>What are Macronutrients?</h3>
                <p>
                  Macronutrients (macros) are the three main nutrients your body needs in large amounts: protein, carbohydrates, and fat. Each plays crucial roles in energy production, cellular function, and overall health.
                </p>
                
                <h3>Why Macros Matter for Women</h3>
                <ul>
                  <li><strong>Hormonal balance:</strong> Adequate fat intake supports hormone production</li>
                  <li><strong>Muscle preservation:</strong> Protein helps maintain lean muscle mass</li>
                  <li><strong>Energy levels:</strong> Balanced macros provide sustained energy</li>
                  <li><strong>Metabolic health:</strong> Proper ratios support healthy metabolism</li>
                </ul>
              </div>
              
              <div>
                <h3>Macro Functions</h3>
                <ul>
                  <li><strong>Protein (4 cal/g):</strong> Muscle repair, enzyme production, immune function</li>
                  <li><strong>Carbohydrates (4 cal/g):</strong> Primary energy source, brain fuel</li>
                  <li><strong>Fat (9 cal/g):</strong> Hormone production, vitamin absorption, cell membranes</li>
                </ul>
                
                <h3>Individual Variations</h3>
                <p>
                  Optimal macro ratios can vary based on:
                </p>
                <ul>
                  <li>Activity level and exercise type</li>
                  <li>Body composition goals</li>
                  <li>Metabolic health status</li>
                  <li>Food preferences and tolerances</li>
                </ul>
              </div>
            </div>

            <h3>Macro Recommendations by Goal</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
              <div className="bg-red-50 dark:bg-red-900 p-4 rounded-lg">
                <h4 className="font-semibold text-red-700 dark:text-red-300">Weight Loss</h4>
                <ul className="text-sm mt-2 text-gray-700 dark:text-gray-300">
                  <li>Protein: 35% (muscle preservation)</li>
                  <li>Carbs: 35% (energy for workouts)</li>
                  <li>Fat: 30% (satiety and hormones)</li>
                </ul>
              </div>
              <div className="bg-green-50 dark:bg-green-900 p-4 rounded-lg">
                <h4 className="font-semibold text-green-700 dark:text-green-300">Maintenance</h4>
                <ul className="text-sm mt-2 text-gray-700 dark:text-gray-300">
                  <li>Protein: 30% (general health)</li>
                  <li>Carbs: 40% (balanced energy)</li>
                  <li>Fat: 30% (optimal function)</li>
                </ul>
              </div>
              <div className="bg-blue-50 dark:bg-blue-900 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-700 dark:text-blue-300">Weight Gain</h4>
                <ul className="text-sm mt-2 text-gray-700 dark:text-gray-300">
                  <li>Protein: 25% (muscle building)</li>
                  <li>Carbs: 45% (energy surplus)</li>
                  <li>Fat: 30% (calorie density)</li>
                </ul>
              </div>
            </div>

            <h3>Quality Matters: Best Food Sources</h3>
            <div className="bg-orange-50 dark:bg-orange-900 p-6 rounded-lg">
              <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">High-Quality Sources</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <p className="font-medium text-red-600 dark:text-red-400">Protein</p>
                  <ul className="text-sm text-gray-700 dark:text-gray-300">
                    <li>Lean meats, fish, eggs</li>
                    <li>Greek yogurt, cottage cheese</li>
                    <li>Legumes, quinoa</li>
                    <li>Nuts and seeds</li>
                  </ul>
                </div>
                <div>
                  <p className="font-medium text-green-600 dark:text-green-400">Carbohydrates</p>
                  <ul className="text-sm text-gray-700 dark:text-gray-300">
                    <li>Whole grains, oats</li>
                    <li>Fruits and vegetables</li>
                    <li>Sweet potatoes</li>
                    <li>Legumes and beans</li>
                  </ul>
                </div>
                <div>
                  <p className="font-medium text-blue-600 dark:text-blue-400">Fats</p>
                  <ul className="text-sm text-gray-700 dark:text-gray-300">
                    <li>Avocados, olive oil</li>
                    <li>Nuts and seeds</li>
                    <li>Fatty fish (salmon, sardines)</li>
                    <li>Coconut oil, butter</li>
                  </ul>
                </div>
              </div>
            </div>

            <h3>Tracking Your Macros</h3>
            <p>
              To successfully follow your macro targets:
            </p>
            <ul>
              <li><strong>Use a food tracking app</strong> to log everything you eat</li>
              <li><strong>Weigh and measure foods</strong> for accuracy</li>
              <li><strong>Plan meals ahead</strong> to hit your targets</li>
              <li><strong>Focus on whole foods</strong> over processed options</li>
              <li><strong>Be flexible</strong> - aim for weekly averages, not daily perfection</li>
            </ul>

            <h3>Common Mistakes to Avoid</h3>
            <ul>
              <li><strong>Too low protein:</strong> Aim for at least 0.8g per kg body weight</li>
              <li><strong>Fearing fat:</strong> Women need adequate fat for hormone production</li>
              <li><strong>Extreme restrictions:</strong> Very low-calorie diets can slow metabolism</li>
              <li><strong>Ignoring timing:</strong> Post-workout protein and carbs aid recovery</li>
              <li><strong>All-or-nothing thinking:</strong> Consistency over perfection</li>
            </ul>

            <h3>Special Considerations for Women</h3>
            <ul>
              <li><strong>Menstrual cycle:</strong> Carb needs may increase during luteal phase</li>
              <li><strong>Pregnancy/breastfeeding:</strong> Increased calorie and macro needs</li>
              <li><strong>Menopause:</strong> May need higher protein to preserve muscle mass</li>
              <li><strong>Iron needs:</strong> Higher iron requirements due to menstruation</li>
              <li><strong>Calcium intake:</strong> Important for bone health throughout life</li>
            </ul>

            <Alert className="mt-6">
              <Info className="h-4 w-4" />
              <AlertDescription>
                <strong>Professional Guidance:</strong> While macro calculators provide helpful starting points, consider consulting with a registered dietitian for personalized nutrition advice, especially if you have specific health conditions, dietary restrictions, or performance goals.
              </AlertDescription>
            </Alert>
          </div>
        </div>
      </div>
    </>
  );
}
