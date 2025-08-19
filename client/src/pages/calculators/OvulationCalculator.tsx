import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import SEO from "@/components/SEO";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Calendar, Heart, CheckCircle, Info } from "lucide-react";
import AdSenseSlot from "@/components/AdSenseSlot";

const ovulationSchema = z.object({
  lastPeriodDate: z.string().min(1, "Last period date is required"),
  cycleLength: z.number().min(21, "Cycle length must be at least 21 days").max(40, "Cycle length must be less than 40 days"),
  periodLength: z.number().min(3, "Period length must be at least 3 days").max(10, "Period length must be less than 10 days"),
});

type OvulationFormData = z.infer<typeof ovulationSchema>;

interface OvulationResult {
  ovulationDate: Date;
  fertilityWindow: { start: Date; end: Date };
  nextPeriod: Date;
  conception: { 
    high: { start: Date; end: Date };
    medium: { start: Date; end: Date };
  };
  recommendations: string[];
}

export default function OvulationCalculator() {
  const [result, setResult] = useState<OvulationResult | null>(null);

  const form = useForm<OvulationFormData>({
    resolver: zodResolver(ovulationSchema),
    defaultValues: {
      cycleLength: 28,
      periodLength: 5,
    },
  });

  const calculateOvulation = (data: OvulationFormData) => {
    const lastPeriod = new Date(data.lastPeriodDate);
    
    // Calculate ovulation date (typically 14 days before next period)
    const ovulationDate = new Date(lastPeriod);
    ovulationDate.setDate(lastPeriod.getDate() + data.cycleLength - 14);
    
    // Fertility window (5 days before ovulation + ovulation day)
    const fertilityStart = new Date(ovulationDate);
    fertilityStart.setDate(ovulationDate.getDate() - 5);
    
    const fertilityEnd = new Date(ovulationDate);
    fertilityEnd.setDate(ovulationDate.getDate() + 1);
    
    // Next period
    const nextPeriod = new Date(lastPeriod);
    nextPeriod.setDate(lastPeriod.getDate() + data.cycleLength);
    
    // High conception probability (2 days before ovulation + ovulation day)
    const highConceptionStart = new Date(ovulationDate);
    highConceptionStart.setDate(ovulationDate.getDate() - 2);
    
    const highConceptionEnd = new Date(ovulationDate);
    highConceptionEnd.setDate(ovulationDate.getDate() + 1);
    
    // Medium conception probability (3-5 days before ovulation)
    const mediumConceptionStart = new Date(ovulationDate);
    mediumConceptionStart.setDate(ovulationDate.getDate() - 5);
    
    const mediumConceptionEnd = new Date(ovulationDate);
    mediumConceptionEnd.setDate(ovulationDate.getDate() - 3);

    const recommendations = [
      "Track your basal body temperature for more accurate predictions",
      "Monitor cervical mucus changes throughout your cycle",
      "Use ovulation predictor kits to confirm ovulation timing",
      "Maintain a healthy lifestyle with regular exercise and good nutrition",
      "Keep a cycle calendar to identify patterns over time",
      "Consider fertility apps to track symptoms and patterns",
      "Consult a healthcare provider if cycles are irregular"
    ];

    return {
      ovulationDate,
      fertilityWindow: { start: fertilityStart, end: fertilityEnd },
      nextPeriod,
      conception: {
        high: { start: highConceptionStart, end: highConceptionEnd },
        medium: { start: mediumConceptionStart, end: mediumConceptionEnd }
      },
      recommendations: recommendations.slice(0, 6)
    };
  };

  const onSubmit = (data: OvulationFormData) => {
    const result = calculateOvulation(data);
    setResult(result);
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatShortDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  };

  // Get today's date for default value
  const today = new Date();
  const defaultDate = new Date(today.getTime() - (7 * 24 * 60 * 60 * 1000)); // 7 days ago
  const defaultDateString = defaultDate.toISOString().split('T')[0];

  return (
    <>
      <SEO
        title="Ovulation Calculator - Track Your Fertility Window"
        description="Calculate your ovulation date and fertility window. Plan for conception with accurate predictions based on your menstrual cycle. Free ovulation tracker."
        keywords="ovulation calculator, fertility window, ovulation tracker, conception calculator, fertile days, period tracker"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <Calendar className="h-12 w-12 text-primary mr-4" />
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100">
                Ovulation Calculator
              </h1>
            </div>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Track your fertility window and find the best days for conception
            </p>
          </div>

          {/* Calculator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Calculate Your Ovulation Date</CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="lastPeriodDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>First Day of Last Period</FormLabel>
                        <FormControl>
                          <Input
                            type="date"
                            max={today.toISOString().split('T')[0]}
                            defaultValue={defaultDateString}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="cycleLength"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Average Cycle Length (days)</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              placeholder="28"
                              {...field}
                              onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                            />
                          </FormControl>
                          <p className="text-sm text-gray-600 dark:text-gray-400">Normal range: 21-35 days</p>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="periodLength"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Period Length (days)</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              placeholder="5"
                              {...field}
                              onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                            />
                          </FormControl>
                          <p className="text-sm text-gray-600 dark:text-gray-400">Normal range: 3-7 days</p>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <Button type="submit" className="w-full" size="lg">
                    Calculate Ovulation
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
                    <Heart className="h-10 w-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                    Ovulation Date
                  </h3>
                  <p className="text-xl text-primary mb-6">
                    {formatDate(result.ovulationDate)}
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-pink-50 dark:bg-pink-900 p-4 rounded-lg">
                      <h4 className="font-semibold text-pink-800 dark:text-pink-200 mb-2">Fertility Window</h4>
                      <p className="text-sm text-pink-700 dark:text-pink-300">
                        {formatShortDate(result.fertilityWindow.start)} - {formatShortDate(result.fertilityWindow.end)}
                      </p>
                    </div>
                    <div className="bg-blue-50 dark:bg-blue-900 p-4 rounded-lg">
                      <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">Next Period</h4>
                      <p className="text-sm text-blue-700 dark:text-blue-300">
                        {formatShortDate(result.nextPeriod)}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Conception Probability */}
              <Card>
                <CardHeader>
                  <CardTitle>Best Days for Conception</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-green-50 dark:bg-green-900 p-6 rounded-lg">
                      <div className="flex items-center mb-4">
                        <div className="w-4 h-4 bg-green-500 rounded-full mr-3"></div>
                        <h4 className="font-semibold text-green-800 dark:text-green-200">Highest Probability</h4>
                      </div>
                      <p className="text-sm text-green-700 dark:text-green-300 mb-2">
                        {formatShortDate(result.conception.high.start)} - {formatShortDate(result.conception.high.end)}
                      </p>
                      <p className="text-xs text-green-600 dark:text-green-400">
                        2 days before ovulation through ovulation day. Peak fertility period.
                      </p>
                    </div>

                    <div className="bg-yellow-50 dark:bg-yellow-900 p-6 rounded-lg">
                      <div className="flex items-center mb-4">
                        <div className="w-4 h-4 bg-yellow-500 rounded-full mr-3"></div>
                        <h4 className="font-semibold text-yellow-800 dark:text-yellow-200">Good Probability</h4>
                      </div>
                      <p className="text-sm text-yellow-700 dark:text-yellow-300 mb-2">
                        {formatShortDate(result.conception.medium.start)} - {formatShortDate(result.conception.medium.end)}
                      </p>
                      <p className="text-xs text-yellow-600 dark:text-yellow-400">
                        3-5 days before ovulation. Sperm can survive and wait for ovulation.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Calendar View */}
              <Card>
                <CardHeader>
                  <CardTitle>Your Cycle Overview</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
                    <div className="grid grid-cols-4 gap-4 text-center">
                      <div>
                        <div className="w-4 h-4 bg-red-500 rounded-full mx-auto mb-2"></div>
                        <p className="text-xs font-medium text-gray-900 dark:text-gray-100">Menstruation</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">Days 1-{form.getValues("periodLength")}</p>
                      </div>
                      <div>
                        <div className="w-4 h-4 bg-blue-500 rounded-full mx-auto mb-2"></div>
                        <p className="text-xs font-medium text-gray-900 dark:text-gray-100">Follicular</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">Days {form.getValues("periodLength") + 1}-{form.getValues("cycleLength") - 14}</p>
                      </div>
                      <div>
                        <div className="w-4 h-4 bg-green-500 rounded-full mx-auto mb-2"></div>
                        <p className="text-xs font-medium text-gray-900 dark:text-gray-100">Ovulation</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">Day {form.getValues("cycleLength") - 14}</p>
                      </div>
                      <div>
                        <div className="w-4 h-4 bg-purple-500 rounded-full mx-auto mb-2"></div>
                        <p className="text-xs font-medium text-gray-900 dark:text-gray-100">Luteal</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">Days {form.getValues("cycleLength") - 13}-{form.getValues("cycleLength")}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Tips and Recommendations */}
              <Card>
                <CardHeader>
                  <CardTitle>Fertility Tracking Tips</CardTitle>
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
                <CardTitle>Understanding Ovulation</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Ovulation is when your ovary releases a mature egg, making pregnancy possible. Understanding your cycle helps you identify this window.
                </p>
                <h4>Signs of Ovulation:</h4>
                <ul>
                  <li>Change in cervical mucus (clear, stretchy)</li>
                  <li>Slight increase in basal body temperature</li>
                  <li>Mild pelvic pain (mittelschmerz)</li>
                  <li>Breast tenderness</li>
                  <li>Increased sex drive</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Maximizing Conception Chances</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <h4>Best Practices:</h4>
                <ul>
                  <li><strong>Timing:</strong> Have intercourse during your fertile window</li>
                  <li><strong>Frequency:</strong> Every 1-2 days during fertile period</li>
                  <li><strong>Health:</strong> Maintain a healthy weight and diet</li>
                  <li><strong>Supplements:</strong> Take folic acid (400mcg daily)</li>
                  <li><strong>Lifestyle:</strong> Limit alcohol and quit smoking</li>
                  <li><strong>Stress:</strong> Manage stress levels</li>
                </ul>
                <div className="bg-blue-50 dark:bg-blue-900 border border-blue-200 dark:border-blue-700 rounded-lg p-4 mt-4">
                  <p className="text-sm text-blue-800 dark:text-blue-200 m-0">
                    <strong>Note:</strong> This calculator provides estimates based on average cycles. Individual cycles may vary, and other factors can affect ovulation timing.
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
