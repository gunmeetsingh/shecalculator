import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import SEO from "@/components/SEO";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Clock, Calendar, CheckCircle, TrendingUp } from "lucide-react";
import AdSenseSlot from "@/components/AdSenseSlot";

const cycleLengthSchema = z.object({
  cycles: z.array(z.object({
    startDate: z.string().min(1, "Start date is required"),
    endDate: z.string().min(1, "End date is required"),
  })).min(3, "Please enter at least 3 cycles for accurate calculation"),
});

type CycleLengthFormData = z.infer<typeof cycleLengthSchema>;

interface CycleLengthResult {
  averageCycleLength: number;
  shortestCycle: number;
  longestCycle: number;
  variation: number;
  regularity: "regular" | "irregular" | "variable";
  individualCycles: number[];
  recommendations: string[];
  nextPeriodPrediction: Date;
}

export default function CycleLengthCalculator() {
  const [result, setResult] = useState<CycleLengthResult | null>(null);
  const [numCycles, setNumCycles] = useState(3);

  const form = useForm<CycleLengthFormData>({
    resolver: zodResolver(cycleLengthSchema),
    defaultValues: {
      cycles: Array(3).fill(null).map(() => ({ startDate: "", endDate: "" })),
    },
  });

  const calculateCycleLength = (data: CycleLengthFormData) => {
    const cycleLengths = data.cycles.map(cycle => {
      const start = new Date(cycle.startDate);
      const end = new Date(cycle.endDate);
      const length = Math.floor((end.getTime() - start.getTime()) / (24 * 60 * 60 * 1000));
      return length;
    }).filter(length => length > 0);

    const averageCycleLength = Math.round(cycleLengths.reduce((sum, length) => sum + length, 0) / cycleLengths.length);
    const shortestCycle = Math.min(...cycleLengths);
    const longestCycle = Math.max(...cycleLengths);
    const variation = longestCycle - shortestCycle;

    // Determine regularity
    let regularity: "regular" | "irregular" | "variable" = "regular";
    if (variation <= 7) {
      regularity = "regular";
    } else if (variation <= 15) {
      regularity = "variable";
    } else {
      regularity = "irregular";
    }

    // Predict next period based on last cycle
    const lastCycle = new Date(data.cycles[data.cycles.length - 1].endDate);
    const nextPeriodPrediction = new Date(lastCycle.getTime() + (averageCycleLength * 24 * 60 * 60 * 1000));

    const recommendations = [];

    if (regularity === "regular") {
      recommendations.push(
        "Your cycles are regular - this indicates good hormonal balance",
        "Continue tracking to maintain awareness of your pattern",
        "You can predict your next period with good accuracy",
        "Regular cycles make family planning easier"
      );
    } else if (regularity === "variable") {
      recommendations.push(
        "Your cycles show some variation, which is normal for many women",
        "Stress, diet changes, and exercise can affect cycle length",
        "Continue tracking to identify patterns and triggers",
        "Consider lifestyle factors that might influence your cycle"
      );
    } else {
      recommendations.push(
        "Your cycles are irregular - consider consulting a healthcare provider",
        "Track additional symptoms like mood, stress, and physical changes",
        "Irregular cycles can be caused by various factors including PCOS, stress, or hormonal imbalances",
        "Keep detailed records to discuss with your doctor"
      );
    }

    recommendations.push(
      "Normal cycle length ranges from 21-35 days",
      "Track at least 6 cycles for the most accurate average",
      "Use apps or calendars to make tracking easier"
    );

    return {
      averageCycleLength,
      shortestCycle,
      longestCycle,
      variation,
      regularity,
      individualCycles: cycleLengths,
      recommendations: recommendations.slice(0, 6),
      nextPeriodPrediction
    };
  };

  const onSubmit = (data: CycleLengthFormData) => {
    const result = calculateCycleLength(data);
    setResult(result);
  };

  const addCycle = () => {
    const currentCycles = form.getValues("cycles");
    form.setValue("cycles", [...currentCycles, { startDate: "", endDate: "" }]);
    setNumCycles(prev => prev + 1);
  };

  const removeCycle = (index: number) => {
    const currentCycles = form.getValues("cycles");
    if (currentCycles.length > 3) {
      form.setValue("cycles", currentCycles.filter((_, i) => i !== index));
      setNumCycles(prev => prev - 1);
    }
  };

  const getRegularityColor = (regularity: string) => {
    switch (regularity) {
      case "regular": return "text-green-600 dark:text-green-400";
      case "variable": return "text-yellow-600 dark:text-yellow-400";
      case "irregular": return "text-red-600 dark:text-red-400";
      default: return "text-gray-600 dark:text-gray-400";
    }
  };

  const getRegularityIcon = (regularity: string) => {
    switch (regularity) {
      case "regular": return <CheckCircle className="h-8 w-8 text-green-500" />;
      case "variable": return <TrendingUp className="h-8 w-8 text-yellow-500" />;
      case "irregular": return <Calendar className="h-8 w-8 text-red-500" />;
      default: return <Clock className="h-8 w-8 text-gray-500" />;
    }
  };

  return (
    <>
      <SEO
        title="Cycle Length Calculator - Average Menstrual Cycle Calculator"
        description="Calculate your average menstrual cycle length and track cycle regularity. Analyze multiple cycles to understand your unique pattern and predict future periods."
        keywords="cycle length calculator, menstrual cycle length, period cycle calculator, cycle regularity, average cycle"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <Clock className="h-12 w-12 text-primary mr-4" />
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100">
                Cycle Length Calculator
              </h1>
            </div>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Calculate your average menstrual cycle length and assess cycle regularity
            </p>
          </div>

          {/* Calculator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Enter Your Recent Cycles</CardTitle>
              <p className="text-gray-600 dark:text-gray-400">
                Enter the start date of each period to calculate your average cycle length
              </p>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  {form.watch("cycles").map((_, index) => (
                    <div key={index} className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <div className="flex items-center">
                        <span className="font-medium text-gray-900 dark:text-gray-100 mr-4">
                          Cycle {index + 1}:
                        </span>
                      </div>
                      
                      <FormField
                        control={form.control}
                        name={`cycles.${index}.startDate`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Period Start Date</FormLabel>
                            <FormControl>
                              <Input type="date" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      {index < form.watch("cycles").length - 1 && (
                        <FormField
                          control={form.control}
                          name={`cycles.${index + 1}.startDate`}
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Next Period Start</FormLabel>
                              <FormControl>
                                <Input type="date" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      )}

                      {index >= 3 && (
                        <div className="flex items-end">
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => removeCycle(index)}
                          >
                            Remove
                          </Button>
                        </div>
                      )}
                    </div>
                  ))}

                  <div className="flex justify-between items-center">
                    <Button type="button" variant="outline" onClick={addCycle}>
                      Add Another Cycle
                    </Button>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      More cycles = more accurate results
                    </p>
                  </div>

                  <Button type="submit" className="w-full" size="lg">
                    Calculate Average Cycle Length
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
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-full mb-6">
                    {getRegularityIcon(result.regularity)}
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                    {result.averageCycleLength} Days
                  </h3>
                  <p className="text-xl text-gray-600 dark:text-gray-400 mb-6">
                    Your average cycle length
                  </p>
                  
                  <div className={`inline-block px-4 py-2 rounded-full text-sm font-medium ${
                    result.regularity === 'regular' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                    result.regularity === 'variable' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                    'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                  }`}>
                    {result.regularity.charAt(0).toUpperCase() + result.regularity.slice(1)} Cycles
                  </div>
                </CardContent>
              </Card>

              {/* Cycle Analysis */}
              <Card>
                <CardHeader>
                  <CardTitle>Cycle Analysis</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="text-center">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Shortest Cycle</h4>
                      <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{result.shortestCycle}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">days</p>
                    </div>
                    
                    <div className="text-center">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Longest Cycle</h4>
                      <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">{result.longestCycle}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">days</p>
                    </div>
                    
                    <div className="text-center">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Variation</h4>
                      <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">{result.variation}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">days difference</p>
                    </div>
                    
                    <div className="text-center">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Next Period</h4>
                      <p className="text-lg font-bold text-primary">
                        {result.nextPeriodPrediction.toLocaleDateString()}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">estimated</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Individual Cycles */}
              <Card>
                <CardHeader>
                  <CardTitle>Individual Cycle Lengths</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
                    {result.individualCycles.map((length, index) => (
                      <div key={index} className="text-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <p className="text-sm text-gray-600 dark:text-gray-400">Cycle {index + 1}</p>
                        <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{length}</p>
                        <p className="text-xs text-gray-500">days</p>
                      </div>
                    ))}
                  </div>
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
                <CardTitle>Understanding Cycle Length</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Cycle length is measured from the first day of one period to the first day of the next period.
                </p>
                <h4>Normal Cycle Ranges:</h4>
                <ul>
                  <li><strong>Normal:</strong> 21-35 days</li>
                  <li><strong>Average:</strong> 28 days</li>
                  <li><strong>Variation:</strong> Up to 7 days is normal</li>
                  <li><strong>Teens:</strong> Can be 21-45 days</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Factors Affecting Cycle Length</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <h4>Common influences on cycle length:</h4>
                <ul>
                  <li><strong>Stress:</strong> Can delay or advance periods</li>
                  <li><strong>Weight changes:</strong> Significant gains or losses</li>
                  <li><strong>Exercise:</strong> Intense training can affect cycles</li>
                  <li><strong>Age:</strong> Cycles change with puberty and menopause</li>
                  <li><strong>Hormonal conditions:</strong> PCOS, thyroid disorders</li>
                  <li><strong>Medications:</strong> Birth control, other hormones</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
