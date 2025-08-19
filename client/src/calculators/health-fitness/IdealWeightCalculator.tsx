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
import { calculateIdealWeight } from "@/lib/calculatorUtils";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Target, Info } from "lucide-react";

const idealWeightSchema = z.object({
  height: z.number().min(100, "Height must be at least 100cm or 3ft").max(250, "Height must be less than 250cm or 8ft"),
  gender: z.enum(["female", "male"]),
  heightUnit: z.enum(["cm", "ft"]),
});

type IdealWeightForm = z.infer<typeof idealWeightSchema>;

export default function IdealWeightCalculator() {
  const [result, setResult] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);

  const form = useForm<IdealWeightForm>({
    resolver: zodResolver(idealWeightSchema),
    defaultValues: {
      height: 0,
      gender: "female",
      heightUnit: "cm",
    },
  });

  const onSubmit = (data: IdealWeightForm) => {
    const idealWeight = calculateIdealWeight(data.height, data.gender, data.heightUnit);
    setResult(idealWeight);
    setShowResult(true);
  };

  return (
    <>
      <SEO
        title="Ideal Weight Calculator for Women - Healthy Weight Range | SheCalculator"
        description="Calculate your ideal weight using the Devine formula. Find your healthy weight range based on height and gender for optimal health."
        keywords="ideal weight calculator women, healthy weight calculator, target weight, Devine formula calculator"
      />

      <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <Target className="h-12 w-12 text-green-500 mr-3" />
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-gray-100">
                Ideal Weight Calculator for Women
              </h1>
            </div>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Calculate your ideal weight range using the scientifically-based Devine formula.
            </p>
          </div>

          {/* Calculator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Target className="h-5 w-5 mr-2 text-green-500" />
                Calculate Your Ideal Weight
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

                  <Button type="submit" size="lg" className="w-full bg-green-500 hover:bg-green-600">
                    Calculate Ideal Weight
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          {/* Results */}
          {showResult && result && (
            <Card className="mb-8 border-l-4 border-green-500">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400 rounded-full mb-4">
                    <Target className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                    Your Ideal Weight: <span className="text-green-600 dark:text-green-400">{Math.round(result)} kg</span>
                  </h3>
                  <p className="text-lg text-gray-600 dark:text-gray-400">
                    ({Math.round(result * 2.20462)} lbs)
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="bg-green-50 dark:bg-green-900 rounded-lg p-6">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Healthy Weight Range</h4>
                    <p className="text-green-700 dark:text-green-300">
                      <strong>{Math.round(result - 5)} - {Math.round(result + 5)} kg</strong>
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      ({Math.round((result - 5) * 2.20462)} - {Math.round((result + 5) * 2.20462)} lbs)
                    </p>
                  </div>

                  <div className="bg-blue-50 dark:bg-blue-900 rounded-lg p-6">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">BMI Range</h4>
                    <p className="text-blue-700 dark:text-blue-300">
                      <strong>18.5 - 24.9</strong>
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      Normal weight category
                    </p>
                  </div>
                </div>

                <Alert>
                  <Info className="h-4 w-4" />
                  <AlertDescription>
                    This calculation uses the Devine formula. Remember that ideal weight can vary based on body composition, muscle mass, bone density, and other individual factors.
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          )}

          {/* SEO Content */}
          <div className="prose prose-lg max-w-none dark:prose-invert">
            <h2>Understanding Ideal Weight for Women</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h3>What is Ideal Weight?</h3>
                <p>
                  Ideal weight is an estimated weight range that's associated with optimal health outcomes for a person of a specific height. For women, ideal weight calculations consider the natural differences in body composition compared to men.
                </p>
                
                <h3>The Devine Formula</h3>
                <p>
                  This calculator uses the Devine formula, developed in 1974 for medical dosing but widely used for ideal weight estimation. For women, the formula is: 45.5 kg + 2.3 kg for each inch over 5 feet.
                </p>
              </div>
              
              <div>
                <h3>Factors Affecting Ideal Weight</h3>
                <ul>
                  <li><strong>Body frame:</strong> Small, medium, or large frame size</li>
                  <li><strong>Muscle mass:</strong> Athletes may weigh more due to muscle</li>
                  <li><strong>Age:</strong> Metabolism and body composition change over time</li>
                  <li><strong>Genetics:</strong> Family history affects body type</li>
                </ul>
                
                <h3>Considerations for Women</h3>
                <p>
                  Women's ideal weight considerations include hormonal fluctuations, pregnancy, menopause, and natural body fat distribution patterns that differ from men.
                </p>
              </div>
            </div>

            <h3>Alternative Methods for Determining Healthy Weight</h3>
            <ul>
              <li><strong>BMI (Body Mass Index):</strong> Weight-to-height ratio calculation</li>
              <li><strong>Body Fat Percentage:</strong> More accurate assessment of body composition</li>
              <li><strong>Waist-to-Hip Ratio:</strong> Measures fat distribution patterns</li>
              <li><strong>Medical Assessment:</strong> Professional evaluation of overall health</li>
            </ul>

            <h3>Using Your Ideal Weight</h3>
            <p>
              Your ideal weight can help you:
            </p>
            <ul>
              <li>Set realistic weight management goals</li>
              <li>Understand if your current weight is in a healthy range</li>
              <li>Plan appropriate nutrition and exercise strategies</li>
              <li>Discuss health goals with medical professionals</li>
            </ul>

            <h3>Important Limitations</h3>
            <p>
              The ideal weight calculation has limitations:
            </p>
            <ul>
              <li>Doesn't account for muscle mass vs. fat mass</li>
              <li>May not be appropriate for athletes or very muscular individuals</li>
              <li>Doesn't consider bone density differences</li>
              <li>May not apply to all ethnic groups equally</li>
            </ul>

            <Alert className="mt-6">
              <Info className="h-4 w-4" />
              <AlertDescription>
                <strong>Remember:</strong> Health is more than just a number on the scale. Focus on overall wellness, including nutrition, physical activity, mental health, and regular medical check-ups rather than achieving a specific weight.
              </AlertDescription>
            </Alert>
          </div>
        </div>
      </div>
    </>
  );
}
