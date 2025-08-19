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
import { calculateBodyFat, BodyFatResult } from "@/lib/calculatorUtils";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Activity, Info } from "lucide-react";

const bodyFatSchema = z.object({
  waist: z.number().min(50, "Waist must be at least 50cm or 20in").max(200, "Waist must be less than 200cm or 80in"),
  neck: z.number().min(25, "Neck must be at least 25cm or 10in").max(60, "Neck must be less than 60cm or 24in"),
  height: z.number().min(100, "Height must be at least 100cm or 3ft").max(250, "Height must be less than 250cm or 8ft"),
  gender: z.enum(["female", "male"]),
  unit: z.enum(["cm", "inches"]),
});

type BodyFatForm = z.infer<typeof bodyFatSchema>;

export default function BodyFatCalculator() {
  const [result, setResult] = useState<BodyFatResult | null>(null);
  const [showResult, setShowResult] = useState(false);

  const form = useForm<BodyFatForm>({
    resolver: zodResolver(bodyFatSchema),
    defaultValues: {
      waist: 0,
      neck: 0,
      height: 0,
      gender: "female",
      unit: "cm",
    },
  });

  const onSubmit = (data: BodyFatForm) => {
    const bodyFatResult = calculateBodyFat(data.waist, data.neck, data.height, data.gender, data.unit);
    setResult(bodyFatResult);
    setShowResult(true);
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Essential Fat':
        return 'text-blue-600 dark:text-blue-400';
      case 'Athlete':
        return 'text-green-600 dark:text-green-400';
      case 'Fitness':
        return 'text-emerald-600 dark:text-emerald-400';
      case 'Average':
        return 'text-yellow-600 dark:text-yellow-400';
      default:
        return 'text-orange-600 dark:text-orange-400';
    }
  };

  return (
    <>
      <SEO
        title="Body Fat Calculator for Women - Navy Method | SheCalculator"
        description="Calculate your body fat percentage using the U.S. Navy method. Get accurate results with our women-specific body fat calculator."
        keywords="body fat calculator women, body fat percentage calculator, Navy method calculator, female body composition"
      />

      <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <Activity className="h-12 w-12 text-cyan-500 mr-3" />
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-gray-100">
                Body Fat Calculator for Women
              </h1>
            </div>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Calculate your body fat percentage using the U.S. Navy circumference method designed for women.
            </p>
          </div>

          {/* Calculator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Activity className="h-5 w-5 mr-2 text-cyan-500" />
                Calculate Your Body Fat Percentage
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
                              name="unit"
                              render={({ field }) => (
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                  <SelectTrigger className="w-24">
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="cm">cm</SelectItem>
                                    <SelectItem value="inches">inches</SelectItem>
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

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="waist"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Waist Circumference</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              step="0.1"
                              placeholder={`Waist measurement (${form.watch('unit')})`}
                              {...field}
                              onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                            />
                          </FormControl>
                          <p className="text-xs text-gray-500 mt-1">
                            Measure at the narrowest point, usually just above the belly button
                          </p>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="neck"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Neck Circumference</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              step="0.1"
                              placeholder={`Neck measurement (${form.watch('unit')})`}
                              {...field}
                              onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                            />
                          </FormControl>
                          <p className="text-xs text-gray-500 mt-1">
                            Measure just below the larynx (Adam's apple)
                          </p>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full bg-cyan-500 hover:bg-cyan-600">
                    Calculate Body Fat Percentage
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          {/* Results */}
          {showResult && result && (
            <Card className="mb-8 border-l-4 border-cyan-500">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-cyan-100 dark:bg-cyan-900 text-cyan-600 dark:text-cyan-400 rounded-full mb-4">
                    <Activity className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                    Your Body Fat: <span className={getCategoryColor(result.category)}>{result.bodyFatPercentage}%</span>
                  </h3>
                  <Badge variant="secondary" className="text-lg px-4 py-2">
                    {result.category}
                  </Badge>
                  <p className="text-gray-600 dark:text-gray-400 mt-2">{result.description}</p>
                </div>

                <div className="bg-cyan-50 dark:bg-cyan-900 rounded-lg p-6 mb-6">
                  <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">Recommendations:</h4>
                  <ul className="space-y-2">
                    {result.recommendations.map((rec, index) => (
                      <li key={index} className="flex items-start">
                        <span className="w-2 h-2 bg-cyan-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span className="text-gray-700 dark:text-gray-300">{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
                  <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">Body Fat Categories for Women:</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between p-2">
                      <span>Essential Fat:</span>
                      <span className="font-semibold text-blue-600 dark:text-blue-400">10-13%</span>
                    </div>
                    <div className="flex justify-between p-2">
                      <span>Athlete:</span>
                      <span className="font-semibold text-green-600 dark:text-green-400">14-20%</span>
                    </div>
                    <div className="flex justify-between p-2">
                      <span>Fitness:</span>
                      <span className="font-semibold text-emerald-600 dark:text-emerald-400">21-24%</span>
                    </div>
                    <div className="flex justify-between p-2">
                      <span>Average:</span>
                      <span className="font-semibold text-yellow-600 dark:text-yellow-400">25-31%</span>
                    </div>
                    <div className="flex justify-between p-2">
                      <span>Above Average:</span>
                      <span className="font-semibold text-orange-600 dark:text-orange-400">32%+</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* SEO Content */}
          <div className="prose prose-lg max-w-none dark:prose-invert">
            <h2>Understanding Body Fat Percentage for Women</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h3>What is Body Fat Percentage?</h3>
                <p>
                  Body fat percentage represents the proportion of your body weight that comes from fat tissue. For women, a healthy body fat percentage is typically higher than for men due to biological differences related to reproduction and hormones.
                </p>
                
                <h3>Why Body Fat Matters for Women</h3>
                <p>
                  Women need essential fat for proper hormone production, including estrogen regulation and reproductive health. Too little body fat can lead to amenorrhea, bone loss, and other health issues specific to women.
                </p>
              </div>
              
              <div>
                <h3>The U.S. Navy Method</h3>
                <p>
                  This calculator uses the U.S. Navy circumference method, which is more accessible than underwater weighing or DEXA scans while still providing reasonably accurate results for body composition assessment.
                </p>
                
                <h3>How to Measure Correctly</h3>
                <ul>
                  <li><strong>Waist:</strong> Measure at the narrowest point, typically just above the belly button</li>
                  <li><strong>Neck:</strong> Measure just below the larynx (Adam's apple area)</li>
                  <li><strong>Height:</strong> Measure without shoes, standing straight</li>
                </ul>
              </div>
            </div>

            <h3>Body Fat Distribution in Women</h3>
            <p>
              Women typically store fat in different areas than men:
            </p>
            <ul>
              <li><strong>Gynoid pattern:</strong> Fat stored in hips, thighs, and buttocks</li>
              <li><strong>Android pattern:</strong> Fat stored in the abdominal area</li>
              <li><strong>Hormonal influences:</strong> Estrogen affects fat distribution patterns</li>
            </ul>

            <h3>Healthy Body Fat Ranges</h3>
            <p>
              For women, healthy body fat percentages vary by age and activity level:
            </p>
            <ul>
              <li><strong>Athletes:</strong> 14-20% (very active women)</li>
              <li><strong>Fitness:</strong> 21-24% (regular exercisers)</li>
              <li><strong>Average:</strong> 25-31% (typical healthy range)</li>
              <li><strong>Essential minimum:</strong> 10-13% (never go below without medical supervision)</li>
            </ul>

            <Alert className="mt-6">
              <Info className="h-4 w-4" />
              <AlertDescription>
                <strong>Important for Women:</strong> Very low body fat percentages can disrupt menstrual cycles, affect bone health, and impact fertility. Always consult healthcare providers before pursuing extremely low body fat goals.
              </AlertDescription>
            </Alert>
          </div>
        </div>
      </div>
    </>
  );
}
