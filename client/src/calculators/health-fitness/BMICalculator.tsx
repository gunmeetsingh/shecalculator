import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import SEO from "@/components/SEO";
import { calculateBMI, BMIResult } from "@/lib/calculatorUtils";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Scale, AlertTriangle } from "lucide-react";

const bmiSchema = z.object({
  weight: z.number().min(30, "Weight must be at least 30").max(500, "Weight must be less than 500"),
  height: z.number().min(100, "Height must be at least 100cm or 3ft").max(250, "Height must be less than 250cm or 8ft"),
  weightUnit: z.enum(["kg", "lbs"]),
  heightUnit: z.enum(["cm", "ft"]),
  age: z.number().min(10, "Age must be at least 10").max(120, "Age must be less than 120").optional(),
});

type BMIForm = z.infer<typeof bmiSchema>;

export default function BMICalculator() {
  const [result, setResult] = useState<BMIResult | null>(null);
  const [showResult, setShowResult] = useState(false);

  const form = useForm<BMIForm>({
    resolver: zodResolver(bmiSchema),
    defaultValues: {
      weight: 0,
      height: 0,
      weightUnit: "kg",
      heightUnit: "cm",
    },
  });

  const onSubmit = (data: BMIForm) => {
    const bmiResult = calculateBMI(data.weight, data.height, data.weightUnit, data.heightUnit);
    setResult(bmiResult);
    setShowResult(true);
  };

  return (
    <>
      <SEO
        title="BMI Calculator for Women - Calculate Body Mass Index | SheCalculator"
        description="Calculate your Body Mass Index (BMI) with our women-specific calculator. Get personalized results with healthy weight ranges and category classifications."
        keywords="BMI calculator women, body mass index calculator, healthy weight calculator, BMI for women"
      />

      <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <Scale className="h-12 w-12 text-pink-500 mr-3" />
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-gray-100">
                BMI Calculator for Women
              </h1>
            </div>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Calculate your Body Mass Index and understand your weight category with personalized insights for women.
            </p>
          </div>

          {/* Calculator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Scale className="h-5 w-5 mr-2 text-pink-500" />
                Calculate Your BMI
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

                  <FormField
                    control={form.control}
                    name="age"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Age (Optional)</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            placeholder="Enter your age for additional context"
                            {...field}
                            onChange={(e) => field.onChange(parseFloat(e.target.value) || undefined)}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button type="submit" size="lg" className="w-full bg-pink-500 hover:bg-pink-600">
                    Calculate BMI
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          {/* Adsense Placeholder */}
          <div className="bg-gray-200 dark:bg-gray-700 rounded-lg p-4 text-center text-xs text-gray-500 mb-8">
            Advertisement Space (336x280) - Results Area
          </div>

          {/* Results */}
          {showResult && result && (
            <Card className="mb-8 border-l-4 border-pink-500">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-pink-100 dark:bg-pink-900 text-pink-600 dark:text-pink-400 rounded-full mb-4">
                    <Scale className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                    Your BMI: <span className={result.categoryColor}>{result.bmi}</span>
                  </h3>
                  <Badge variant="secondary" className="text-lg px-4 py-2">
                    {result.category}
                  </Badge>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-lg p-6 mb-6">
                  <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">BMI Categories:</h4>
                  <div className="space-y-2">
                    <div className={`flex justify-between p-2 rounded ${result.category === 'Underweight' ? 'bg-blue-100 dark:bg-blue-900' : ''}`}>
                      <span>Underweight:</span>
                      <span className="font-semibold text-blue-600 dark:text-blue-400">&lt; 18.5</span>
                    </div>
                    <div className={`flex justify-between p-2 rounded ${result.category === 'Normal Weight' ? 'bg-green-100 dark:bg-green-900' : ''}`}>
                      <span>Normal Weight:</span>
                      <span className="font-semibold text-green-600 dark:text-green-400">18.5 - 24.9</span>
                    </div>
                    <div className={`flex justify-between p-2 rounded ${result.category === 'Overweight' ? 'bg-orange-100 dark:bg-orange-900' : ''}`}>
                      <span>Overweight:</span>
                      <span className="font-semibold text-orange-600 dark:text-orange-400">25.0 - 29.9</span>
                    </div>
                    <div className={`flex justify-between p-2 rounded ${result.category === 'Obese' ? 'bg-red-100 dark:bg-red-900' : ''}`}>
                      <span>Obese:</span>
                      <span className="font-semibold text-red-600 dark:text-red-400">≥ 30.0</span>
                    </div>
                  </div>
                </div>

                <Alert>
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    <strong>Healthy Weight Range for You:</strong> {result.healthyWeightRange.min} - {result.healthyWeightRange.max} {form.watch('weightUnit')}
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          )}

          {/* SEO Content */}
          <div className="prose prose-lg max-w-none dark:prose-invert">
            <h2>Understanding BMI for Women</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h3>What is BMI?</h3>
                <p>
                  Body Mass Index (BMI) is a measure of body fat based on height and weight. For women, BMI calculations use the same formula as men, but the interpretation may differ due to body composition differences.
                </p>
                
                <h3>Why BMI Matters for Women</h3>
                <p>
                  Women's bodies naturally carry more fat than men's, particularly around the hips and thighs. Understanding your BMI helps assess health risks and track fitness progress while considering these natural differences.
                </p>
              </div>
              
              <div>
                <h3>How to Use This Calculator</h3>
                <ol>
                  <li>Enter your height in centimeters or feet</li>
                  <li>Input your current weight in kilograms or pounds</li>
                  <li>Optionally add your age for additional context</li>
                  <li>Click "Calculate BMI" to get your result</li>
                </ol>
                
                <Alert className="mt-4">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    <strong>Disclaimer:</strong> BMI is a screening tool and not a diagnostic measure. Consult with healthcare professionals for comprehensive health assessments, especially regarding women's unique health needs during pregnancy, menstruation, and menopause.
                  </AlertDescription>
                </Alert>
              </div>
            </div>

            <h3>BMI Limitations for Women</h3>
            <p>
              While BMI is a useful screening tool, it has limitations for women:
            </p>
            <ul>
              <li>Doesn't distinguish between muscle and fat mass</li>
              <li>Doesn't account for bone density differences</li>
              <li>May not reflect body fat distribution patterns unique to women</li>
              <li>Doesn't consider hormonal fluctuations affecting weight</li>
            </ul>

            <h3>Example Calculation</h3>
            <p>
              For a woman who is 165 cm tall and weighs 65 kg:
              <br />
              BMI = 65 ÷ (1.65 × 1.65) = 23.9
              <br />
              Result: Normal Weight category
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
