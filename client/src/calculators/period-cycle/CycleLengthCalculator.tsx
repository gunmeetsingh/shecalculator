import { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import SEO from "@/components/SEO";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Calendar, TrendingUp, Info, Plus, Minus } from "lucide-react";

const cycleLengthSchema = z.object({
  cycles: z.array(z.object({
    startDate: z.string().min(1, "Please select a start date"),
    endDate: z.string().min(1, "Please select an end date"),
  })).min(3, "Please enter at least 3 cycles for accurate calculation"),
});

type CycleLengthForm = z.infer<typeof cycleLengthSchema>;

interface CycleLengthResult {
  averageCycleLength: number;
  shortestCycle: number;
  longestCycle: number;
  cycleLengths: number[];
  regularity: string;
  regularityColor: string;
}

export default function CycleLengthCalculator() {
  const [result, setResult] = useState<CycleLengthResult | null>(null);
  const [showResult, setShowResult] = useState(false);

  const form = useForm<CycleLengthForm>({
    resolver: zodResolver(cycleLengthSchema),
    defaultValues: {
      cycles: [
        { startDate: "", endDate: "" },
        { startDate: "", endDate: "" },
        { startDate: "", endDate: "" },
      ],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "cycles",
  });

  const onSubmit = (data: CycleLengthForm) => {
    const cycleLengths = data.cycles.map(cycle => {
      const start = new Date(cycle.startDate);
      const end = new Date(cycle.endDate);
      const diffTime = end.getTime() - start.getTime();
      return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    });

    const averageCycleLength = Math.round(cycleLengths.reduce((sum, length) => sum + length, 0) / cycleLengths.length);
    const shortestCycle = Math.min(...cycleLengths);
    const longestCycle = Math.max(...cycleLengths);
    
    // Determine regularity
    const variation = longestCycle - shortestCycle;
    let regularity = "";
    let regularityColor = "";
    
    if (variation <= 7) {
      regularity = "Regular";
      regularityColor = "text-green-600 dark:text-green-400";
    } else if (variation <= 14) {
      regularity = "Slightly Irregular";
      regularityColor = "text-yellow-600 dark:text-yellow-400";
    } else {
      regularity = "Irregular";
      regularityColor = "text-red-600 dark:text-red-400";
    }

    setResult({
      averageCycleLength,
      shortestCycle,
      longestCycle,
      cycleLengths,
      regularity,
      regularityColor,
    });
    setShowResult(true);
  };

  const addCycle = () => {
    append({ startDate: "", endDate: "" });
  };

  const removeCycle = (index: number) => {
    if (fields.length > 3) {
      remove(index);
    }
  };

  return (
    <>
      <SEO
        title="Cycle Length Calculator - Track Your Menstrual Cycle Length | SheCalculator"
        description="Calculate your average menstrual cycle length and track cycle regularity. Understand your cycle patterns for better health monitoring."
        keywords="cycle length calculator, menstrual cycle length, cycle regularity, period cycle tracker, menstrual health"
      />

      <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <TrendingUp className="h-12 w-12 text-blue-500 mr-3" />
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-gray-100">
                Cycle Length Calculator
              </h1>
            </div>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Calculate your average menstrual cycle length and track cycle regularity over time.
            </p>
          </div>

          {/* Calculator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="h-5 w-5 mr-2 text-blue-500" />
                Enter Your Cycle Dates
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="space-y-4">
                    {fields.map((field, index) => (
                      <div key={field.id} className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <FormField
                          control={form.control}
                          name={`cycles.${index}.startDate`}
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Cycle {index + 1} Start Date</FormLabel>
                              <FormControl>
                                <Input
                                  type="date"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <div className="flex items-end space-x-2">
                          <FormField
                            control={form.control}
                            name={`cycles.${index}.endDate`}
                            render={({ field }) => (
                              <FormItem className="flex-1">
                                <FormLabel>Next Cycle Start Date</FormLabel>
                                <FormControl>
                                  <Input
                                    type="date"
                                    {...field}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          
                          {fields.length > 3 && (
                            <Button
                              type="button"
                              variant="outline"
                              size="icon"
                              onClick={() => removeCycle(index)}
                            >
                              <Minus className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between items-center">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={addCycle}
                      className="flex items-center"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Add Another Cycle
                    </Button>
                    
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {fields.length} cycles entered
                    </p>
                  </div>

                  <Button type="submit" size="lg" className="w-full bg-blue-500 hover:bg-blue-600">
                    Calculate Cycle Length
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          {/* Results */}
          {showResult && result && (
            <Card className="mb-8 border-l-4 border-blue-500">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 rounded-full mb-4">
                    <TrendingUp className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                    Your Cycle Analysis
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  <div className="bg-blue-50 dark:bg-blue-900 rounded-lg p-6 text-center">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Average Cycle Length</h4>
                    <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{result.averageCycleLength}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">days</p>
                  </div>

                  <div className="bg-green-50 dark:bg-green-900 rounded-lg p-6 text-center">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Shortest Cycle</h4>
                    <p className="text-2xl font-bold text-green-600 dark:text-green-400">{result.shortestCycle}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">days</p>
                  </div>

                  <div className="bg-purple-50 dark:bg-purple-900 rounded-lg p-6 text-center">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Longest Cycle</h4>
                    <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">{result.longestCycle}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">days</p>
                  </div>
                </div>

                <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100">Cycle Regularity</h4>
                    <Badge className={`${result.regularityColor} bg-transparent border`}>
                      {result.regularity}
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      <strong>Variation:</strong> {result.longestCycle - result.shortestCycle} days
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      <strong>Individual cycle lengths:</strong> {result.cycleLengths.join(", ")} days
                    </p>
                  </div>
                </div>

                <Alert>
                  <Info className="h-4 w-4" />
                  <AlertDescription>
                    <strong>Normal cycle range:</strong> 21-35 days. Cycles that vary by 7 days or less are considered regular. 
                    Track for 3-6 months for the most accurate assessment of your cycle patterns.
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          )}

          {/* SEO Content */}
          <div className="prose prose-lg max-w-none dark:prose-invert">
            <h2>Understanding Menstrual Cycle Length</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h3>What is Cycle Length?</h3>
                <p>
                  Cycle length is measured from the first day of one period to the first day of the next period. The average cycle length is 28 days, but normal cycles can range from 21 to 35 days.
                </p>
                
                <h3>Why Track Cycle Length?</h3>
                <ul>
                  <li>Monitor reproductive health</li>
                  <li>Predict future periods</li>
                  <li>Identify irregular patterns</li>
                  <li>Plan for pregnancy or contraception</li>
                  <li>Detect potential health issues early</li>
                </ul>
              </div>
              
              <div>
                <h3>Cycle Regularity Classifications</h3>
                <ul>
                  <li><strong>Regular:</strong> Variation of 7 days or less</li>
                  <li><strong>Slightly Irregular:</strong> Variation of 8-14 days</li>
                  <li><strong>Irregular:</strong> Variation of 15+ days</li>
                </ul>
                
                <h3>Factors Affecting Cycle Length</h3>
                <ul>
                  <li>Age and hormonal changes</li>
                  <li>Stress and lifestyle factors</li>
                  <li>Weight fluctuations</li>
                  <li>Exercise intensity</li>
                  <li>Medical conditions</li>
                  <li>Medications and birth control</li>
                </ul>
              </div>
            </div>

            <h3>When Cycle Length Changes</h3>
            <p>
              It's normal for cycle length to change throughout your life:
            </p>
            <ul>
              <li><strong>Teens:</strong> Cycles often irregular for first 1-2 years</li>
              <li><strong>20s-30s:</strong> Usually most regular during this period</li>
              <li><strong>40s:</strong> May become irregular as perimenopause approaches</li>
              <li><strong>Postpartum:</strong> Cycles may change after pregnancy and breastfeeding</li>
            </ul>

            <h3>Red Flags: When to See a Doctor</h3>
            <Alert className="my-6">
              <Info className="h-4 w-4" />
              <AlertDescription>
                <strong>Consult your healthcare provider if:</strong>
                <ul className="mt-2 ml-4">
                  <li>• Cycles consistently shorter than 21 days or longer than 35 days</li>
                  <li>• Sudden changes in cycle length (variation of 20+ days)</li>
                  <li>• Missing periods for 3+ months (when not pregnant)</li>
                  <li>• Extremely heavy or light bleeding</li>
                  <li>• Severe pain that affects daily activities</li>
                </ul>
              </AlertDescription>
            </Alert>

            <h3>Tips for Accurate Cycle Tracking</h3>
            <div className="bg-blue-50 dark:bg-blue-900 p-6 rounded-lg">
              <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">Best Practices</h4>
              <ul className="text-gray-700 dark:text-gray-300">
                <li>Track for at least 3-6 cycles for accurate patterns</li>
                <li>Mark the first day of full menstrual flow (not spotting)</li>
                <li>Use a consistent method (app, calendar, or journal)</li>
                <li>Note any unusual symptoms or life events</li>
                <li>Don't rely on just one irregular cycle to determine patterns</li>
              </ul>
            </div>

            <h3>Understanding Your Results</h3>
            <p>
              Your cycle length calculation helps you understand:
            </p>
            <ul>
              <li><strong>Predictability:</strong> How regular your cycles are</li>
              <li><strong>Health patterns:</strong> Whether your cycles fall within normal ranges</li>
              <li><strong>Planning:</strong> When to expect your next period</li>
              <li><strong>Fertility timing:</strong> When ovulation likely occurs</li>
            </ul>

            <h3>Cycle Length and Fertility</h3>
            <p>
              Cycle length affects fertility timing:
            </p>
            <ul>
              <li><strong>21-day cycles:</strong> Ovulation around day 7</li>
              <li><strong>28-day cycles:</strong> Ovulation around day 14</li>
              <li><strong>35-day cycles:</strong> Ovulation around day 21</li>
            </ul>
            <p>
              Generally, ovulation occurs about 14 days before your next period, regardless of cycle length.
            </p>

            <Alert className="mt-6">
              <Info className="h-4 w-4" />
              <AlertDescription>
                <strong>Remember:</strong> This calculator provides insights into your cycle patterns. Irregular cycles can be normal for many women, but significant changes or concerns should always be discussed with a healthcare provider.
              </AlertDescription>
            </Alert>
          </div>
        </div>
      </div>
    </>
  );
}
