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
import { calculateBMR, calculateTDEE, TDEEResult } from "@/lib/calculatorUtils";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Zap, Info, Minus, Plus } from "lucide-react";

const tdeeSchema = z.object({
  weight: z.number().min(30, "Weight must be at least 30").max(500, "Weight must be less than 500"),
  height: z.number().min(100, "Height must be at least 100cm or 3ft").max(250, "Height must be less than 250cm or 8ft"),
  age: z.number().min(10, "Age must be at least 10").max(120, "Age must be less than 120"),
  gender: z.enum(["female", "male"]),
  activityLevel: z.enum(["sedentary", "lightly_active", "moderately_active", "very_active", "extremely_active"]),
  weightUnit: z.enum(["kg", "lbs"]),
  heightUnit: z.enum(["cm", "ft"]),
  goal: z.enum(["lose", "maintain", "gain"]),
});

type TDEEForm = z.infer<typeof tdeeSchema>;

export default function TDEECalculator() {
  const [result, setResult] = useState<TDEEResult | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [goalCalories, setGoalCalories] = useState<number | null>(null);

  const form = useForm<TDEEForm>({
    resolver: zodResolver(tdeeSchema),
    defaultValues: {
      weight: 0,
      height: 0,
      age: 0,
      gender: "female",
      activityLevel: "sedentary",
      weightUnit: "kg",
      heightUnit: "cm",
      goal: "maintain",
    },
  });

  const onSubmit = (data: TDEEForm) => {
    const bmrResult = calculateBMR(data.weight, data.height, data.age, data.gender, data.weightUnit, data.heightUnit);
    const tdeeResult = calculateTDEE(bmrResult.bmr, data.activityLevel);
    setResult(tdeeResult);

    // Calculate goal calories
    let goalCals = tdeeResult.tdee;
    if (data.goal === 'lose') {
      goalCals = tdeeResult.tdee - 500; // 1 lb per week loss
    } else if (data.goal === 'gain') {
      goalCals = tdeeResult.tdee + 500; // 1 lb per week gain
    }
    setGoalCalories(goalCals);
    setShowResult(true);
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
        title="TDEE Calculator for Women - Total Daily Energy Expenditure | SheCalculator"
        description="Calculate your Total Daily Energy Expenditure (TDEE) to determine how many calories you burn daily. Perfect for weight management and nutrition planning."
        keywords="TDEE calculator women, total daily energy expenditure, calorie needs calculator, daily calorie calculator"
      />

      <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <Zap className="h-12 w-12 text-yellow-500 mr-3" />
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-gray-100">
                TDEE Calculator for Women
              </h1>
            </div>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Calculate your Total Daily Energy Expenditure to understand your complete calorie needs.
            </p>
          </div>

          {/* Calculator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Zap className="h-5 w-5 mr-2 text-yellow-500" />
                Calculate Your TDEE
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
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full bg-yellow-500 hover:bg-yellow-600">
                    Calculate TDEE
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          {/* Results */}
          {showResult && result && goalCalories && (
            <Card className="mb-8 border-l-4 border-yellow-500">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-yellow-100 dark:bg-yellow-900 text-yellow-600 dark:text-yellow-400 rounded-full mb-4">
                    <Zap className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                    Your TDEE: <span className="text-yellow-600 dark:text-yellow-400">{result.tdee}</span> calories/day
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">{result.description}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  <div className="bg-blue-50 dark:bg-blue-900 rounded-lg p-6 text-center">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">BMR</h4>
                    <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{result.bmr}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Calories at rest</p>
                  </div>

                  <div className="bg-green-50 dark:bg-green-900 rounded-lg p-6 text-center">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Activity Multiplier</h4>
                    <p className="text-2xl font-bold text-green-600 dark:text-green-400">{result.activityMultiplier}x</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">BMR × multiplier</p>
                  </div>

                  <div className="bg-purple-50 dark:bg-purple-900 rounded-lg p-6 text-center">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Goal Calories</h4>
                    <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">{goalCalories}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {form.watch('goal') === 'lose' && (
                        <>
                          <Minus className="inline h-3 w-3 mr-1" />
                          500 for weight loss
                        </>
                      )}
                      {form.watch('goal') === 'gain' && (
                        <>
                          <Plus className="inline h-3 w-3 mr-1" />
                          500 for weight gain
                        </>
                      )}
                      {form.watch('goal') === 'maintain' && 'Maintenance calories'}
                    </p>
                  </div>
                </div>

                <div className="bg-yellow-50 dark:bg-yellow-900 rounded-lg p-6">
                  <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">Calorie Breakdown by Goal:</h4>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div className="text-center">
                      <p className="font-semibold text-red-600 dark:text-red-400">Weight Loss</p>
                      <p>{result.tdee - 500} calories/day</p>
                      <p className="text-xs text-gray-500">-1 lb/week</p>
                    </div>
                    <div className="text-center">
                      <p className="font-semibold text-blue-600 dark:text-blue-400">Maintenance</p>
                      <p>{result.tdee} calories/day</p>
                      <p className="text-xs text-gray-500">Current weight</p>
                    </div>
                    <div className="text-center">
                      <p className="font-semibold text-green-600 dark:text-green-400">Weight Gain</p>
                      <p>{result.tdee + 500} calories/day</p>
                      <p className="text-xs text-gray-500">+1 lb/week</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* SEO Content */}
          <div className="prose prose-lg max-w-none dark:prose-invert">
            <h2>Understanding TDEE for Women</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h3>What is TDEE?</h3>
                <p>
                  Total Daily Energy Expenditure (TDEE) represents the total number of calories you burn in a day, including your Basal Metabolic Rate (BMR) plus calories burned through physical activity, digestion, and daily tasks.
                </p>
                
                <h3>TDEE Components</h3>
                <ul>
                  <li><strong>BMR (60-70%):</strong> Calories burned at rest</li>
                  <li><strong>TEF (8-15%):</strong> Thermic Effect of Food (digestion)</li>
                  <li><strong>NEAT (15-30%):</strong> Non-Exercise Activity Thermogenesis</li>
                  <li><strong>Exercise (15-30%):</strong> Planned physical activity</li>
                </ul>
              </div>
              
              <div>
                <h3>Why TDEE Matters for Women</h3>
                <p>
                  Women's TDEE can fluctuate due to menstrual cycles, hormonal changes, pregnancy, breastfeeding, and menopause. Understanding your TDEE helps create realistic nutrition and fitness goals.
                </p>
                
                <h3>Activity Level Definitions</h3>
                <ul>
                  <li><strong>Sedentary:</strong> Mostly sitting, minimal exercise</li>
                  <li><strong>Lightly Active:</strong> Light exercise 1-3 days/week</li>
                  <li><strong>Moderately Active:</strong> Exercise 3-5 days/week</li>
                  <li><strong>Very Active:</strong> Hard exercise 6-7 days/week</li>
                  <li><strong>Extremely Active:</strong> Very intense exercise + physical job</li>
                </ul>
              </div>
            </div>

            <h3>Using Your TDEE for Weight Management</h3>
            <p>
              Your TDEE is the foundation for creating a calorie plan:
            </p>
            <ul>
              <li><strong>Weight Loss:</strong> Eat 300-500 calories below TDEE (0.5-1 lb/week loss)</li>
              <li><strong>Weight Maintenance:</strong> Eat at your TDEE level</li>
              <li><strong>Weight Gain:</strong> Eat 300-500 calories above TDEE (0.5-1 lb/week gain)</li>
            </ul>

            <h3>Factors Affecting Women's TDEE</h3>
            <ul>
              <li><strong>Menstrual cycle:</strong> Metabolism can increase by 5-10% during luteal phase</li>
              <li><strong>Hormones:</strong> Thyroid, estrogen, and cortisol affect metabolic rate</li>
              <li><strong>Age:</strong> TDEE typically decreases with age due to muscle loss</li>
              <li><strong>Body composition:</strong> More muscle mass = higher TDEE</li>
              <li><strong>Pregnancy/Breastfeeding:</strong> Significantly increases calorie needs</li>
            </ul>

            <h3>Tips for Accurate TDEE Estimation</h3>
            <ul>
              <li>Be honest about your activity level - most people overestimate</li>
              <li>Track your weight and calories for 2-3 weeks to refine your TDEE</li>
              <li>Adjust your TDEE every 10-15 lbs of weight change</li>
              <li>Consider using a fitness tracker for more accurate activity data</li>
            </ul>

            <Alert className="mt-6">
              <Info className="h-4 w-4" />
              <AlertDescription>
                <strong>Remember:</strong> TDEE calculations are estimates. Individual metabolism can vary by 15-20%. Use this as a starting point and adjust based on real-world results over time.
              </AlertDescription>
            </Alert>
          </div>
        </div>
      </div>
    </>
  );
}
