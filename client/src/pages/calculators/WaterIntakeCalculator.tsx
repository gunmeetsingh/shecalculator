import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import SEO from "@/components/SEO";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Droplets, Thermometer, Activity, CheckCircle } from "lucide-react";
import AdSenseSlot from "@/components/AdSenseSlot";

const waterIntakeSchema = z.object({
  weight: z.number().min(35, "Weight must be at least 35 kg").max(200, "Weight must be less than 200 kg"),
  activityLevel: z.string(),
  climate: z.string(),
  factors: z.array(z.string()),
  exerciseMinutes: z.number().min(0).max(300).optional(),
});

type WaterIntakeFormData = z.infer<typeof waterIntakeSchema>;

interface WaterIntakeResult {
  baseWaterNeeds: number;
  totalWaterNeeds: number;
  cupsPerDay: number;
  bottlesPerDay: number;
  hourlyIntake: number;
  recommendations: string[];
  factors: string[];
}

const additionalFactors = [
  { id: "pregnant", label: "Pregnant" },
  { id: "breastfeeding", label: "Breastfeeding" },
  { id: "illness", label: "Currently ill (fever, vomiting, diarrhea)" },
  { id: "high_altitude", label: "Live at high altitude (>8,000 ft)" },
  { id: "air_travel", label: "Frequent air travel" },
  { id: "alcohol", label: "Regular alcohol consumption" },
  { id: "caffeine", label: "High caffeine intake" },
];

export default function WaterIntakeCalculator() {
  const [result, setResult] = useState<WaterIntakeResult | null>(null);

  const form = useForm<WaterIntakeFormData>({
    resolver: zodResolver(waterIntakeSchema),
    defaultValues: {
      activityLevel: "moderate",
      climate: "temperate",
      factors: [],
      exerciseMinutes: 0,
    },
  });

  const calculateWaterIntake = (data: WaterIntakeFormData) => {
    // Base water needs: 35ml per kg of body weight
    const baseWaterNeeds = data.weight * 35; // ml per day

    let totalWaterNeeds = baseWaterNeeds;

    // Activity level adjustments
    const activityMultipliers: Record<string, number> = {
      sedentary: 1.0,
      light: 1.1,
      moderate: 1.2,
      active: 1.4,
      very_active: 1.6,
    };

    totalWaterNeeds *= activityMultipliers[data.activityLevel];

    // Climate adjustments
    const climateAdjustments: Record<string, number> = {
      cold: 0.9,
      temperate: 1.0,
      warm: 1.2,
      hot: 1.5,
      humid: 1.3,
    };

    totalWaterNeeds *= climateAdjustments[data.climate];

    // Additional factors
    const factorAdjustments: Record<string, number> = {
      pregnant: 1.1,
      breastfeeding: 1.3,
      illness: 1.5,
      high_altitude: 1.2,
      air_travel: 1.15,
      alcohol: 1.1,
      caffeine: 1.05,
    };

    data.factors.forEach(factor => {
      if (factorAdjustments[factor]) {
        totalWaterNeeds *= factorAdjustments[factor];
      }
    });

    // Exercise adjustment
    if (data.exerciseMinutes && data.exerciseMinutes > 0) {
      // Add 150-250ml per 30 minutes of exercise
      const exerciseWater = (data.exerciseMinutes / 30) * 200;
      totalWaterNeeds += exerciseWater;
    }

    // Convert to different units
    const cupsPerDay = totalWaterNeeds / 240; // 240ml per cup
    const bottlesPerDay = totalWaterNeeds / 500; // 500ml bottles
    const hourlyIntake = totalWaterNeeds / 16; // Awake for 16 hours

    // Generate recommendations
    const recommendations = [];
    
    recommendations.push(
      "Start your day with a glass of water to kickstart hydration",
      "Keep a water bottle with you throughout the day",
      "Set reminders to drink water regularly",
      "Eat water-rich foods like fruits and vegetables"
    );

    if (data.activityLevel === "active" || data.activityLevel === "very_active") {
      recommendations.push("Drink water before, during, and after exercise");
    }

    if (data.climate === "hot" || data.climate === "warm") {
      recommendations.push("Increase water intake in hot weather to prevent dehydration");
    }

    if (data.factors.includes("pregnant")) {
      recommendations.push("Adequate hydration is crucial for healthy pregnancy");
    }

    if (data.factors.includes("breastfeeding")) {
      recommendations.push("Breastfeeding mothers need extra fluids for milk production");
    }

    if (data.factors.includes("illness")) {
      recommendations.push("Increase fluid intake when ill to aid recovery");
    }

    recommendations.push("Monitor urine color - pale yellow indicates good hydration");

    // Factor explanations
    const factorExplanations = [];
    data.factors.forEach(factor => {
      switch (factor) {
        case "pregnant":
          factorExplanations.push("Pregnancy increases blood volume and fluid needs");
          break;
        case "breastfeeding":
          factorExplanations.push("Breast milk production requires additional fluids");
          break;
        case "illness":
          factorExplanations.push("Fever, vomiting, or diarrhea increase fluid losses");
          break;
        case "high_altitude":
          factorExplanations.push("High altitude increases respiratory water loss");
          break;
        case "air_travel":
          factorExplanations.push("Cabin pressure and dry air increase dehydration risk");
          break;
        case "alcohol":
          factorExplanations.push("Alcohol has diuretic effects and increases fluid needs");
          break;
        case "caffeine":
          factorExplanations.push("Caffeine can have mild diuretic effects");
          break;
      }
    });

    return {
      baseWaterNeeds: Math.round(baseWaterNeeds),
      totalWaterNeeds: Math.round(totalWaterNeeds),
      cupsPerDay: Math.round(cupsPerDay * 10) / 10,
      bottlesPerDay: Math.round(bottlesPerDay * 10) / 10,
      hourlyIntake: Math.round(hourlyIntake),
      recommendations: recommendations.slice(0, 7),
      factors: factorExplanations,
    };
  };

  const onSubmit = (data: WaterIntakeFormData) => {
    const result = calculateWaterIntake(data);
    setResult(result);
  };

  return (
    <>
      <SEO
        title="Water Intake Calculator - Daily Hydration Needs Calculator"
        description="Calculate your daily water intake needs based on weight, activity level, climate, and personal factors. Stay properly hydrated with personalized recommendations."
        keywords="water intake calculator, hydration calculator, daily water needs, water consumption, fluid intake calculator"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <Droplets className="h-12 w-12 text-primary mr-4" />
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100">
                Water Intake Calculator
              </h1>
            </div>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Calculate your personalized daily water intake needs for optimal hydration
            </p>
          </div>

          {/* Calculator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Calculate Your Water Needs</CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="weight"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Body Weight (kg)</FormLabel>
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
                                <SelectItem value="sedentary">Sedentary (little activity)</SelectItem>
                                <SelectItem value="light">Light Activity (walking, desk job)</SelectItem>
                                <SelectItem value="moderate">Moderate Activity (regular exercise)</SelectItem>
                                <SelectItem value="active">Active (daily exercise)</SelectItem>
                                <SelectItem value="very_active">Very Active (intense training)</SelectItem>
                              </SelectContent>
                            </Select>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="climate"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Climate/Environment</FormLabel>
                          <FormControl>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="cold">Cold Climate</SelectItem>
                                <SelectItem value="temperate">Temperate Climate</SelectItem>
                                <SelectItem value="warm">Warm Climate</SelectItem>
                                <SelectItem value="hot">Hot Climate</SelectItem>
                                <SelectItem value="humid">Humid Climate</SelectItem>
                              </SelectContent>
                            </Select>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="exerciseMinutes"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Daily Exercise Duration (minutes) - Optional</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            min="0"
                            max="300"
                            placeholder="30"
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
                    name="factors"
                    render={() => (
                      <FormItem>
                        <FormLabel>Additional Factors (select all that apply)</FormLabel>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {additionalFactors.map((factor) => (
                            <FormField
                              key={factor.id}
                              control={form.control}
                              name="factors"
                              render={({ field }) => {
                                return (
                                  <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                                    <FormControl>
                                      <Checkbox
                                        checked={field.value?.includes(factor.id)}
                                        onCheckedChange={(checked) => {
                                          return checked
                                            ? field.onChange([...field.value, factor.id])
                                            : field.onChange(
                                                field.value?.filter(
                                                  (value) => value !== factor.id
                                                )
                                              )
                                        }}
                                      />
                                    </FormControl>
                                    <div className="space-y-1 leading-none">
                                      <FormLabel className="text-sm font-normal">
                                        {factor.label}
                                      </FormLabel>
                                    </div>
                                  </FormItem>
                                )
                              }}
                            />
                          ))}
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button type="submit" className="w-full" size="lg">
                    Calculate Water Intake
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
                    <Droplets className="h-10 w-10" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                    {result.totalWaterNeeds} ml
                  </h3>
                  <p className="text-xl text-gray-600 dark:text-gray-400 mb-6">
                    Your daily water intake goal
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-blue-50 dark:bg-blue-900 p-4 rounded-lg">
                      <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">Cups per Day</h4>
                      <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{result.cupsPerDay}</p>
                      <p className="text-sm text-blue-700 dark:text-blue-300">240ml cups</p>
                    </div>
                    <div className="bg-green-50 dark:bg-green-900 p-4 rounded-lg">
                      <h4 className="font-semibold text-green-800 dark:text-green-200 mb-2">Bottles per Day</h4>
                      <p className="text-2xl font-bold text-green-600 dark:text-green-400">{result.bottlesPerDay}</p>
                      <p className="text-sm text-green-700 dark:text-green-300">500ml bottles</p>
                    </div>
                    <div className="bg-purple-50 dark:bg-purple-900 p-4 rounded-lg">
                      <h4 className="font-semibold text-purple-800 dark:text-purple-200 mb-2">Hourly Target</h4>
                      <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">{result.hourlyIntake}ml</p>
                      <p className="text-sm text-purple-700 dark:text-purple-300">while awake</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Breakdown */}
              <Card>
                <CardHeader>
                  <CardTitle>Water Intake Breakdown</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <span className="text-gray-700 dark:text-gray-300">Base water needs (35ml/kg)</span>
                      <span className="font-semibold text-gray-900 dark:text-gray-100">{result.baseWaterNeeds} ml</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-primary-50 dark:bg-primary-900 rounded-lg">
                      <span className="text-primary-700 dark:text-primary-300">Total adjusted needs</span>
                      <span className="font-semibold text-primary">{result.totalWaterNeeds} ml</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Factor Explanations */}
              {result.factors.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Thermometer className="h-6 w-6 text-orange-500 mr-2" />
                      Factors Affecting Your Water Needs
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {result.factors.map((factor, index) => (
                        <li key={index} className="flex items-start">
                          <Activity className="h-5 w-5 text-orange-500 mr-2 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-600 dark:text-gray-400">{factor}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}

              {/* Recommendations */}
              <Card>
                <CardHeader>
                  <CardTitle>Hydration Tips</CardTitle>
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
                <CardTitle>Why Proper Hydration Matters</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <h4>Benefits of Adequate Hydration</h4>
                <ul>
                  <li>Regulates body temperature</li>
                  <li>Transports nutrients and oxygen</li>
                  <li>Removes waste products</li>
                  <li>Maintains blood pressure</li>
                  <li>Supports kidney function</li>
                  <li>Keeps skin healthy</li>
                  <li>Aids digestion</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Signs of Dehydration</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <h4>Watch for These Symptoms</h4>
                <ul>
                  <li>Dark yellow urine</li>
                  <li>Feeling thirsty</li>
                  <li>Dry mouth and lips</li>
                  <li>Headache</li>
                  <li>Fatigue or dizziness</li>
                  <li>Decreased urination</li>
                  <li>Dry skin</li>
                </ul>
                <div className="bg-yellow-50 dark:bg-yellow-900 border border-yellow-200 dark:border-yellow-700 rounded-lg p-4 mt-4">
                  <p className="text-sm text-yellow-800 dark:text-yellow-200 m-0">
                    <strong>Note:</strong> These are general guidelines. Individual needs may vary based on medical conditions, medications, and other factors.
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
