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
import { Scale, TrendingUp, CheckCircle } from "lucide-react";
import AdSenseSlot from "@/components/AdSenseSlot";

const bmiSchema = z.object({
  height: z.number().min(100).max(250),
  weight: z.number().min(30).max(300),
  age: z.number().min(15).max(100).optional(),
  heightUnit: z.enum(["cm", "ft"]),
  weightUnit: z.enum(["kg", "lbs"]),
});

type BMIFormData = z.infer<typeof bmiSchema>;

interface BMIResult {
  bmi: number;
  category: string;
  healthyWeightRange: { min: number; max: number };
  recommendations: string[];
  risks: string[];
}

export default function BMICalculator() {
  const [result, setResult] = useState<BMIResult | null>(null);

  const form = useForm<BMIFormData>({
    resolver: zodResolver(bmiSchema),
    defaultValues: {
      heightUnit: "cm",
      weightUnit: "kg",
    },
  });

  const calculateBMI = (data: BMIFormData) => {
    // Convert to metric if needed
    let heightInCm = data.height;
    let weightInKg = data.weight;

    if (data.heightUnit === "ft") {
      heightInCm = data.height * 30.48; // feet to cm
    }

    if (data.weightUnit === "lbs") {
      weightInKg = data.weight * 0.453592; // lbs to kg
    }

    const heightInM = heightInCm / 100;
    const bmi = weightInKg / (heightInM * heightInM);

    // Determine category
    let category = "";
    let risks: string[] = [];
    if (bmi < 18.5) {
      category = "Underweight";
      risks = [
        "Increased risk of nutrient deficiencies",
        "Weakened immune system",
        "Increased risk of osteoporosis",
        "Fertility issues may occur"
      ];
    } else if (bmi < 25) {
      category = "Normal Weight";
      risks = ["Lower risk of weight-related health problems"];
    } else if (bmi < 30) {
      category = "Overweight";
      risks = [
        "Increased risk of heart disease",
        "Higher risk of type 2 diabetes",
        "Increased risk of high blood pressure",
        "Sleep apnea may develop"
      ];
    } else {
      category = "Obese";
      risks = [
        "Significantly increased risk of heart disease",
        "High risk of type 2 diabetes",
        "Increased risk of stroke",
        "Higher risk of certain cancers",
        "Sleep apnea and breathing problems"
      ];
    }

    // Calculate healthy weight range
    const minHealthyWeight = 18.5 * (heightInM * heightInM);
    const maxHealthyWeight = 24.9 * (heightInM * heightInM);

    // Convert back to user's preferred unit
    const healthyWeightRange = {
      min: data.weightUnit === "lbs" ? minHealthyWeight * 2.20462 : minHealthyWeight,
      max: data.weightUnit === "lbs" ? maxHealthyWeight * 2.20462 : maxHealthyWeight,
    };

    const recommendations = [
      "Maintain a balanced diet with plenty of fruits and vegetables",
      "Engage in regular physical activity (150 minutes moderate exercise per week)",
      "Stay hydrated by drinking plenty of water",
      "Get adequate sleep (7-9 hours per night)",
      "Manage stress through relaxation techniques",
      "Consider consulting with a healthcare provider for personalized advice"
    ];

    if (category === "Underweight") {
      recommendations.unshift(
        "Focus on nutrient-dense, calorie-rich foods",
        "Consider strength training to build muscle mass"
      );
    } else if (category === "Overweight" || category === "Obese") {
      recommendations.unshift(
        "Create a modest calorie deficit through diet and exercise",
        "Focus on portion control and mindful eating"
      );
    }

    return {
      bmi: Math.round(bmi * 10) / 10,
      category,
      healthyWeightRange: {
        min: Math.round(healthyWeightRange.min * 10) / 10,
        max: Math.round(healthyWeightRange.max * 10) / 10,
      },
      recommendations: recommendations.slice(0, 6),
      risks,
    };
  };

  const onSubmit = (data: BMIFormData) => {
    const result = calculateBMI(data);
    setResult(result);
  };

  const getBMIColor = (bmi: number) => {
    if (bmi < 18.5) return "text-blue-600 dark:text-blue-400";
    if (bmi < 25) return "text-green-600 dark:text-green-400";
    if (bmi < 30) return "text-orange-600 dark:text-orange-400";
    return "text-red-600 dark:text-red-400";
  };

  return (
    <>
      <SEO
        title="BMI Calculator for Women - Body Mass Index Calculator"
        description="Calculate your BMI (Body Mass Index) with our women-focused calculator. Get personalized recommendations and understand your weight status for better health."
        keywords="BMI calculator women, body mass index calculator, weight status calculator, healthy weight calculator"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <Scale className="h-12 w-12 text-primary mr-4" />
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100">
                BMI Calculator
              </h1>
            </div>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Calculate your Body Mass Index and understand your weight status for optimal health
            </p>
          </div>

          {/* Calculator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Calculate Your BMI</CardTitle>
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
                          <div className="flex gap-2">
                            <FormControl>
                              <Input
                                type="number"
                                step="0.1"
                                placeholder="170"
                                {...field}
                                onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                                className="flex-1"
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
                          <div className="flex gap-2">
                            <FormControl>
                              <Input
                                type="number"
                                step="0.1"
                                placeholder="65"
                                {...field}
                                onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                                className="flex-1"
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

                  <FormField
                    control={form.control}
                    name="age"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Age (Optional)</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            placeholder="30"
                            {...field}
                            onChange={(e) => field.onChange(parseInt(e.target.value) || undefined)}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button type="submit" className="w-full" size="lg">
                    Calculate BMI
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
                    <Scale className="h-10 w-10" />
                  </div>
                  <h3 className={`text-3xl font-bold mb-2 ${getBMIColor(result.bmi)}`}>
                    BMI: {result.bmi}
                  </h3>
                  <p className="text-xl text-gray-600 dark:text-gray-400 mb-4">
                    {result.category}
                  </p>
                  <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 max-w-md mx-auto">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Healthy Weight Range:</p>
                    <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                      {result.healthyWeightRange.min} - {result.healthyWeightRange.max} {form.getValues("weightUnit")}
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* BMI Categories */}
              <Card>
                <CardHeader>
                  <CardTitle>BMI Categories</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className={`flex justify-between items-center p-3 rounded-lg ${result.category === "Underweight" ? "bg-blue-50 dark:bg-blue-900" : "bg-gray-50 dark:bg-gray-800"}`}>
                      <span className="text-gray-700 dark:text-gray-300">Underweight</span>
                      <span className="font-semibold text-blue-600 dark:text-blue-400">Below 18.5</span>
                    </div>
                    <div className={`flex justify-between items-center p-3 rounded-lg ${result.category === "Normal Weight" ? "bg-green-50 dark:bg-green-900" : "bg-gray-50 dark:bg-gray-800"}`}>
                      <span className="text-gray-700 dark:text-gray-300">Normal Weight</span>
                      <span className="font-semibold text-green-600 dark:text-green-400">18.5 - 24.9</span>
                    </div>
                    <div className={`flex justify-between items-center p-3 rounded-lg ${result.category === "Overweight" ? "bg-orange-50 dark:bg-orange-900" : "bg-gray-50 dark:bg-gray-800"}`}>
                      <span className="text-gray-700 dark:text-gray-300">Overweight</span>
                      <span className="font-semibold text-orange-600 dark:text-orange-400">25 - 29.9</span>
                    </div>
                    <div className={`flex justify-between items-center p-3 rounded-lg ${result.category === "Obese" ? "bg-red-50 dark:bg-red-900" : "bg-gray-50 dark:bg-gray-800"}`}>
                      <span className="text-gray-700 dark:text-gray-300">Obese</span>
                      <span className="font-semibold text-red-600 dark:text-red-400">30 and above</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Health Risks */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <TrendingUp className="h-6 w-6 text-orange-500 mr-2" />
                    Health Considerations
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {result.risks.map((risk, index) => (
                      <li key={index} className="flex items-start">
                        <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span className="text-gray-600 dark:text-gray-400">{risk}</span>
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
                <CardTitle>Understanding BMI</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Body Mass Index (BMI) is a simple screening tool that uses your height and weight to estimate body fat and assess weight-related health risks.
                </p>
                <h4>BMI Formula:</h4>
                <p className="text-gray-600 dark:text-gray-400">
                  BMI = weight (kg) ÷ height² (m²)
                </p>
                <h4>Important Notes:</h4>
                <ul>
                  <li>BMI doesn't directly measure body fat</li>
                  <li>Muscle weighs more than fat</li>
                  <li>Results may vary for athletes</li>
                  <li>Age and ethnicity can affect interpretation</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>BMI Limitations for Women</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <h4>Consider These Factors:</h4>
                <ul>
                  <li><strong>Pregnancy:</strong> BMI calculations don't apply during pregnancy</li>
                  <li><strong>Menopause:</strong> Hormonal changes affect body composition</li>
                  <li><strong>Muscle Mass:</strong> Women with more muscle may have higher BMI</li>
                  <li><strong>Age:</strong> Body composition changes with age</li>
                </ul>
                <p className="text-gray-600 dark:text-gray-400 mt-4">
                  For a complete health assessment, consider additional measurements like waist circumference, body fat percentage, and overall fitness level.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
