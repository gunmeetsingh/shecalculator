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
import { Activity, Target, CheckCircle } from "lucide-react";
import AdSenseSlot from "@/components/AdSenseSlot";

const bmrSchema = z.object({
  height: z.number().min(100).max(250),
  weight: z.number().min(30).max(300),
  age: z.number().min(15).max(100),
  activityLevel: z.enum(["sedentary", "lightly-active", "moderately-active", "very-active", "super-active"]),
});

type BMRFormData = z.infer<typeof bmrSchema>;

interface BMRResult {
  bmr: number;
  tdee: number;
  calorieNeeds: {
    maintain: number;
    mildLoss: number;
    moderateLoss: number;
    aggressiveLoss: number;
  };
  recommendations: string[];
  factors: string[];
}

const activityMultipliers = {
  "sedentary": { value: 1.2, label: "Sedentary (little/no exercise)" },
  "lightly-active": { value: 1.375, label: "Lightly active (light exercise 1-3 days/week)" },
  "moderately-active": { value: 1.55, label: "Moderately active (moderate exercise 3-5 days/week)" },
  "very-active": { value: 1.725, label: "Very active (hard exercise 6-7 days/week)" },
  "super-active": { value: 1.9, label: "Super active (very hard exercise & physical job)" },
};

export default function BMRCalculator() {
  const [result, setResult] = useState<BMRResult | null>(null);

  const form = useForm<BMRFormData>({
    resolver: zodResolver(bmrSchema),
    defaultValues: {
      activityLevel: "moderately-active",
    },
  });

  const calculateBMR = (data: BMRFormData) => {
    // Mifflin-St Jeor equation for women
    const bmr = 10 * data.weight + 6.25 * data.height - 5 * data.age - 161;
    
    // Calculate TDEE
    const activityMultiplier = activityMultipliers[data.activityLevel].value;
    const tdee = bmr * activityMultiplier;
    
    // Calculate calorie needs for different goals
    const calorieNeeds = {
      maintain: Math.round(tdee),
      mildLoss: Math.round(tdee - 250),      // 0.25 kg/week loss
      moderateLoss: Math.round(tdee - 500),  // 0.5 kg/week loss
      aggressiveLoss: Math.round(tdee - 750), // 0.75 kg/week loss
    };

    const recommendations = [];
    
    recommendations.push(
      "Eat at least your BMR calories to maintain basic body functions",
      "Adjust calories based on your activity level and goals",
      "Focus on nutrient-dense whole foods",
      "Stay hydrated - drink at least 8 glasses of water daily"
    );

    if (data.activityLevel === "sedentary") {
      recommendations.push("Consider adding light exercise to boost metabolism");
    } else if (data.activityLevel === "very-active" || data.activityLevel === "super-active") {
      recommendations.push("Ensure adequate recovery time between intense workouts");
    }

    if (data.age >= 40) {
      recommendations.push("Include strength training to maintain muscle mass as you age");
    }

    recommendations.push(
      "Monitor your progress and adjust calories based on results",
      "Consult with a healthcare provider before making significant diet changes"
    );

    const factors = [
      "BMR decreases with age due to loss of muscle mass",
      "Muscle tissue burns more calories than fat tissue",
      "Hormonal changes can affect metabolic rate",
      "Genetics play a role in individual metabolic differences",
      "Environmental temperature can slightly affect BMR",
      "Stress and sleep quality impact metabolic function"
    ];

    return {
      bmr: Math.round(bmr),
      tdee: Math.round(tdee),
      calorieNeeds,
      recommendations: recommendations.slice(0, 7),
      factors: factors.slice(0, 6),
    };
  };

  const onSubmit = (data: BMRFormData) => {
    const result = calculateBMR(data);
    setResult(result);
  };

  return (
    <>
      <SEO
        title="BMR Calculator for Women - Basal Metabolic Rate Calculator"
        description="Calculate your BMR (Basal Metabolic Rate) and daily calorie needs for women. Get personalized nutrition recommendations based on your metabolic rate."
        keywords="BMR calculator women, basal metabolic rate calculator, metabolism calculator, daily calorie needs women"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <Activity className="h-12 w-12 text-primary mr-4" />
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100">
                BMR Calculator
              </h1>
            </div>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Calculate your Basal Metabolic Rate and daily calorie needs for optimal health and weight management
            </p>
          </div>

          {/* Calculator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Calculate Your BMR</CardTitle>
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

                  <Button type="submit" className="w-full" size="lg">
                    Calculate BMR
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
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardContent className="p-8 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 dark:bg-orange-900 text-orange-600 dark:text-orange-400 rounded-full mb-4">
                      <Activity className="h-8 w-8" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                      BMR: {result.bmr} cal/day
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      Calories burned at rest
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-8 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-400 rounded-full mb-4">
                      <Target className="h-8 w-8" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                      TDEE: {result.tdee} cal/day
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      Total daily energy expenditure
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Calorie Goals */}
              <Card>
                <CardHeader>
                  <CardTitle>Daily Calorie Goals</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="bg-green-50 dark:bg-green-900 p-4 rounded-lg text-center">
                      <h4 className="font-semibold text-green-800 dark:text-green-200 mb-2">Maintain Weight</h4>
                      <p className="text-2xl font-bold text-green-600 dark:text-green-400">{result.calorieNeeds.maintain}</p>
                      <p className="text-sm text-green-700 dark:text-green-300">calories/day</p>
                    </div>

                    <div className="bg-yellow-50 dark:bg-yellow-900 p-4 rounded-lg text-center">
                      <h4 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">Mild Loss</h4>
                      <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">{result.calorieNeeds.mildLoss}</p>
                      <p className="text-sm text-yellow-700 dark:text-yellow-300">0.25 kg/week</p>
                    </div>

                    <div className="bg-orange-50 dark:bg-orange-900 p-4 rounded-lg text-center">
                      <h4 className="font-semibold text-orange-800 dark:text-orange-200 mb-2">Moderate Loss</h4>
                      <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">{result.calorieNeeds.moderateLoss}</p>
                      <p className="text-sm text-orange-700 dark:text-orange-300">0.5 kg/week</p>
                    </div>

                    <div className="bg-red-50 dark:bg-red-900 p-4 rounded-lg text-center">
                      <h4 className="font-semibold text-red-800 dark:text-red-200 mb-2">Aggressive Loss</h4>
                      <p className="text-2xl font-bold text-red-600 dark:text-red-400">{result.calorieNeeds.aggressiveLoss}</p>
                      <p className="text-sm text-red-700 dark:text-red-300">0.75 kg/week</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Factors Affecting BMR */}
              <Card>
                <CardHeader>
                  <CardTitle>Factors Affecting Your BMR</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {result.factors.map((factor, index) => (
                      <li key={index} className="flex items-start">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span className="text-gray-600 dark:text-gray-400">{factor}</span>
                      </li>
                    ))}
                  </ul>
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
                <CardTitle>What is BMR?</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Basal Metabolic Rate (BMR) is the number of calories your body needs to maintain basic physiological functions while at rest, including:
                </p>
                <ul>
                  <li><strong>Breathing:</strong> Oxygen delivery and carbon dioxide removal</li>
                  <li><strong>Circulation:</strong> Heart pumping blood throughout the body</li>
                  <li><strong>Brain function:</strong> Neural activity and cognitive processes</li>
                  <li><strong>Cellular repair:</strong> Tissue maintenance and regeneration</li>
                  <li><strong>Temperature regulation:</strong> Maintaining core body temperature</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>BMR vs TDEE</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <h4>Understanding the Difference:</h4>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  <strong>BMR (Basal Metabolic Rate):</strong> Calories burned at complete rest
                </p>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  <strong>TDEE (Total Daily Energy Expenditure):</strong> BMR plus calories burned through:
                </p>
                <ul>
                  <li>Physical activity and exercise</li>
                  <li>Digesting food (thermic effect)</li>
                  <li>Daily activities and movement</li>
                </ul>
                <p className="text-gray-600 dark:text-gray-400 mt-4">
                  Use TDEE for setting calorie goals, as it represents your actual daily calorie needs.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
