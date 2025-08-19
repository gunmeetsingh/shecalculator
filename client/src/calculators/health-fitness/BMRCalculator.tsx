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
import { calculateBMR, BMRResult } from "@/lib/calculatorUtils";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Flame, Info } from "lucide-react";

const bmrSchema = z.object({
  weight: z.number().min(30, "Weight must be at least 30").max(500, "Weight must be less than 500"),
  height: z.number().min(100, "Height must be at least 100cm or 3ft").max(250, "Height must be less than 250cm or 8ft"),
  age: z.number().min(10, "Age must be at least 10").max(120, "Age must be less than 120"),
  gender: z.enum(["female", "male"]),
  weightUnit: z.enum(["kg", "lbs"]),
  heightUnit: z.enum(["cm", "ft"]),
});

type BMRForm = z.infer<typeof bmrSchema>;

export default function BMRCalculator() {
  const [result, setResult] = useState<BMRResult | null>(null);
  const [showResult, setShowResult] = useState(false);

  const form = useForm<BMRForm>({
    resolver: zodResolver(bmrSchema),
    defaultValues: {
      weight: 0,
      height: 0,
      age: 0,
      gender: "female",
      weightUnit: "kg",
      heightUnit: "cm",
    },
  });

  const onSubmit = (data: BMRForm) => {
    const bmrResult = calculateBMR(data.weight, data.height, data.age, data.gender, data.weightUnit, data.heightUnit);
    setResult(bmrResult);
    setShowResult(true);
  };

  return (
    <>
      <SEO
        title="BMR Calculator for Women - Basal Metabolic Rate Calculator | SheCalculator"
        description="Calculate your Basal Metabolic Rate (BMR) with our women-specific calculator. Understand how many calories your body burns at rest."
        keywords="BMR calculator women, basal metabolic rate calculator, metabolism calculator, calories at rest"
      />

      <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <Flame className="h-12 w-12 text-orange-500 mr-3" />
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-gray-100">
                BMR Calculator for Women
              </h1>
            </div>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Calculate your Basal Metabolic Rate to understand how many calories your body burns at rest.
            </p>
          </div>

          {/* Calculator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Flame className="h-5 w-5 mr-2 text-orange-500" />
                Calculate Your BMR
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

                  <Button type="submit" size="lg" className="w-full bg-orange-500 hover:bg-orange-600">
                    Calculate BMR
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
                    <Flame className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                    Your BMR: <span className="text-orange-600 dark:text-orange-400">{result.bmr}</span> calories/day
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">{result.description}</p>
                </div>

                <div className="bg-orange-50 dark:bg-orange-900 rounded-lg p-6 mb-6">
                  <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">Factors Affecting Your BMR:</h4>
                  <ul className="space-y-2">
                    {result.factors.map((factor, index) => (
                      <li key={index} className="flex items-start">
                        <span className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span className="text-gray-700 dark:text-gray-300">{factor}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Alert>
                  <Info className="h-4 w-4" />
                  <AlertDescription>
                    This is the number of calories your body needs just to maintain basic functions like breathing, circulation, and cell production while at complete rest.
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          )}

          {/* SEO Content */}
          <div className="prose prose-lg max-w-none dark:prose-invert">
            <h2>Understanding BMR for Women</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h3>What is BMR?</h3>
                <p>
                  Basal Metabolic Rate (BMR) is the number of calories your body needs to maintain basic physiological functions while at complete rest. For women, BMR is typically lower than men due to differences in muscle mass and hormonal profiles.
                </p>
                
                <h3>Why BMR is Important for Women</h3>
                <p>
                  Understanding your BMR helps you make informed decisions about nutrition and weight management. Women's BMR can fluctuate due to menstrual cycles, pregnancy, breastfeeding, and menopause.
                </p>
              </div>
              
              <div>
                <h3>BMR vs. TDEE</h3>
                <p>
                  BMR represents calories burned at rest, while Total Daily Energy Expenditure (TDEE) includes calories burned through physical activity, digestion, and other daily activities.
                </p>
                
                <h3>Factors Affecting Women's BMR</h3>
                <ul>
                  <li>Age: BMR decreases by about 2% per decade after age 20</li>
                  <li>Muscle mass: More muscle tissue burns more calories at rest</li>
                  <li>Hormones: Thyroid, estrogen, and other hormones affect metabolism</li>
                  <li>Body composition: Higher body fat percentage generally means lower BMR</li>
                </ul>
              </div>
            </div>

            <h3>Using Your BMR for Weight Management</h3>
            <p>
              Once you know your BMR, you can:
            </p>
            <ul>
              <li>Calculate your Total Daily Energy Expenditure (TDEE)</li>
              <li>Set appropriate calorie goals for weight loss, gain, or maintenance</li>
              <li>Understand the minimum calories needed for healthy body function</li>
              <li>Plan nutrition strategies that support your metabolism</li>
            </ul>

            <h3>The Mifflin-St Jeor Equation</h3>
            <p>
              This calculator uses the Mifflin-St Jeor equation, considered one of the most accurate BMR formulas:
            </p>
            <p>
              <strong>For Women:</strong> BMR = (10 × weight in kg) + (6.25 × height in cm) - (5 × age) - 161
            </p>

            <Alert className="mt-6">
              <Info className="h-4 w-4" />
              <AlertDescription>
                <strong>Important:</strong> Never eat below your BMR for extended periods without medical supervision, as this can slow your metabolism and affect your health.
              </AlertDescription>
            </Alert>
          </div>
        </div>
      </div>
    </>
  );
}
