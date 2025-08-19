import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import SEO from "@/components/SEO";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { CalendarDays, Heart, CheckCircle, Baby } from "lucide-react";
import AdSenseSlot from "@/components/AdSenseSlot";

const conceptionSchema = z.object({
  dueDate: z.string().min(1, "Due date is required"),
  averageCycleLength: z.number().min(21).max(40).optional(),
});

type ConceptionFormData = z.infer<typeof conceptionSchema>;

interface ConceptionResult {
  conceptionDate: Date;
  conceptionWindow: { start: Date; end: Date };
  lastPeriodDate: Date;
  gestationalAge: number;
  trimester: number;
  likelyConceptionDates: Date[];
  recommendations: string[];
}

export default function ConceptionCalculator() {
  const [result, setResult] = useState<ConceptionResult | null>(null);

  const form = useForm<ConceptionFormData>({
    resolver: zodResolver(conceptionSchema),
    defaultValues: {
      averageCycleLength: 28,
    },
  });

  const calculateConception = (data: ConceptionFormData) => {
    const dueDate = new Date(data.dueDate);
    
    // Calculate conception date (due date - 266 days)
    const conceptionDate = new Date(dueDate.getTime() - (266 * 24 * 60 * 60 * 1000));
    
    // Conception window (conception can occur up to 5 days before or 1 day after ovulation)
    const conceptionStart = new Date(conceptionDate.getTime() - (5 * 24 * 60 * 60 * 1000));
    const conceptionEnd = new Date(conceptionDate.getTime() + (1 * 24 * 60 * 60 * 1000));
    
    // Calculate last menstrual period (LMP) - typically 14 days before ovulation
    const cycleLength = data.averageCycleLength || 28;
    const ovulationDay = cycleLength - 14;
    const lastPeriodDate = new Date(conceptionDate.getTime() - (ovulationDay * 24 * 60 * 60 * 1000));
    
    // Calculate current gestational age
    const today = new Date();
    const timeDiff = today.getTime() - lastPeriodDate.getTime();
    const gestationalAge = Math.floor(timeDiff / (7 * 24 * 60 * 60 * 1000));
    
    // Determine trimester
    let trimester = 1;
    if (gestationalAge >= 28) trimester = 3;
    else if (gestationalAge >= 14) trimester = 2;
    
    // Generate likely conception dates (most fertile days)
    const likelyConceptionDates = [];
    for (let i = -2; i <= 1; i++) {
      likelyConceptionDates.push(new Date(conceptionDate.getTime() + (i * 24 * 60 * 60 * 1000)));
    }
    
    const recommendations = [
      "Conception typically occurs during ovulation, around day 14 of a 28-day cycle",
      "Sperm can survive up to 5 days in the female reproductive tract",
      "The egg survives for about 12-24 hours after ovulation",
      "Timing of conception affects early pregnancy development",
      "Folic acid should be taken before and during early pregnancy",
      "Avoid alcohol, smoking, and certain medications during conception period",
      "Track your cycles to better understand your fertility patterns"
    ];

    return {
      conceptionDate,
      conceptionWindow: { start: conceptionStart, end: conceptionEnd },
      lastPeriodDate,
      gestationalAge: Math.max(0, gestationalAge),
      trimester,
      likelyConceptionDates,
      recommendations: recommendations.slice(0, 6)
    };
  };

  const onSubmit = (data: ConceptionFormData) => {
    const result = calculateConception(data);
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

  return (
    <>
      <SEO
        title="Conception Date Calculator - When Did I Conceive?"
        description="Calculate when you conceived based on your due date. Find your conception date, fertility window, and last menstrual period with our accurate calculator."
        keywords="conception date calculator, when did I conceive, conception calculator, ovulation date, fertility calculator"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <CalendarDays className="h-12 w-12 text-primary mr-4" />
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100">
                Conception Date Calculator
              </h1>
            </div>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Calculate when you conceived based on your due date or current pregnancy stage
            </p>
          </div>

          {/* Calculator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Calculate Your Conception Date</CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="dueDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Due Date</FormLabel>
                        <FormControl>
                          <Input type="date" {...field} />
                        </FormControl>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Enter your estimated due date or current pregnancy due date
                        </p>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="averageCycleLength"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Average Cycle Length (days) - Optional</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            placeholder="28"
                            {...field}
                            onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                          />
                        </FormControl>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Helps calculate more accurate last menstrual period date
                        </p>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button type="submit" className="w-full" size="lg">
                    Calculate Conception Date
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
                    Most Likely Conception Date
                  </h3>
                  <p className="text-2xl text-primary mb-6">
                    {formatDate(result.conceptionDate)}
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-pink-50 dark:bg-pink-900 p-4 rounded-lg">
                      <h4 className="font-semibold text-pink-800 dark:text-pink-200 mb-2">Conception Window</h4>
                      <p className="text-sm text-pink-700 dark:text-pink-300">
                        {formatShortDate(result.conceptionWindow.start)} - {formatShortDate(result.conceptionWindow.end)}
                      </p>
                    </div>
                    <div className="bg-blue-50 dark:bg-blue-900 p-4 rounded-lg">
                      <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">Gestational Age</h4>
                      <p className="text-lg font-bold text-blue-600 dark:text-blue-400">{result.gestationalAge} weeks</p>
                    </div>
                    <div className="bg-green-50 dark:bg-green-900 p-4 rounded-lg">
                      <h4 className="font-semibold text-green-800 dark:text-green-200 mb-2">Trimester</h4>
                      <p className="text-lg font-bold text-green-600 dark:text-green-400">{result.trimester} of 3</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Detailed Timeline */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <CalendarDays className="h-6 w-6 text-primary mr-2" />
                    Conception Timeline
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-4 bg-purple-50 dark:bg-purple-900 rounded-lg">
                      <div>
                        <h4 className="font-semibold text-purple-800 dark:text-purple-200">Last Menstrual Period</h4>
                        <p className="text-sm text-purple-700 dark:text-purple-300">First day of your last period</p>
                      </div>
                      <p className="font-medium text-purple-600 dark:text-purple-400">
                        {formatShortDate(result.lastPeriodDate)}
                      </p>
                    </div>

                    <div className="flex justify-between items-center p-4 bg-green-50 dark:bg-green-900 rounded-lg">
                      <div>
                        <h4 className="font-semibold text-green-800 dark:text-green-200">Ovulation & Conception</h4>
                        <p className="text-sm text-green-700 dark:text-green-300">Most fertile period</p>
                      </div>
                      <p className="font-medium text-green-600 dark:text-green-400">
                        {formatShortDate(result.conceptionDate)}
                      </p>
                    </div>

                    <div className="flex justify-between items-center p-4 bg-blue-50 dark:bg-blue-900 rounded-lg">
                      <div>
                        <h4 className="font-semibold text-blue-800 dark:text-blue-200">Implantation</h4>
                        <p className="text-sm text-blue-700 dark:text-blue-300">Embryo attaches to uterine wall</p>
                      </div>
                      <p className="font-medium text-blue-600 dark:text-blue-400">
                        {formatShortDate(new Date(result.conceptionDate.getTime() + (6 * 24 * 60 * 60 * 1000)))} - {formatShortDate(new Date(result.conceptionDate.getTime() + (12 * 24 * 60 * 60 * 1000)))}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Most Likely Conception Dates */}
              <Card>
                <CardHeader>
                  <CardTitle>Most Fertile Days</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Based on your due date, these were your most fertile days when conception was most likely:
                  </p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {result.likelyConceptionDates.map((date, index) => (
                      <div key={index} className="p-3 bg-primary-50 dark:bg-primary-900 rounded-lg text-center">
                        <p className="font-medium text-primary">
                          {date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </p>
                        <p className="text-xs text-primary-600 dark:text-primary-400">
                          {index === 1 || index === 2 ? 'Peak fertility' : 'High fertility'}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Understanding Conception */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Baby className="h-6 w-6 text-blue-500 mr-2" />
                    Understanding Conception
                  </CardTitle>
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
                <CardTitle>How Conception Works</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Conception occurs when a sperm successfully fertilizes an egg during ovulation.
                </p>
                <h4>The Process:</h4>
                <ol>
                  <li><strong>Ovulation:</strong> An egg is released from the ovary</li>
                  <li><strong>Fertilization:</strong> Sperm meets egg in the fallopian tube</li>
                  <li><strong>Cell Division:</strong> Fertilized egg begins dividing</li>
                  <li><strong>Implantation:</strong> Embryo attaches to uterine wall (6-12 days later)</li>
                </ol>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Factors Affecting Conception Dating</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <h4>Why dates may vary:</h4>
                <ul>
                  <li><strong>Cycle Length:</strong> Varies between women (21-35 days)</li>
                  <li><strong>Ovulation Timing:</strong> May not occur exactly on day 14</li>
                  <li><strong>Sperm Survival:</strong> Can live up to 5 days</li>
                  <li><strong>Implantation:</strong> Can occur 6-12 days after conception</li>
                </ul>
                <div className="bg-blue-50 dark:bg-blue-900 border border-blue-200 dark:border-blue-700 rounded-lg p-4 mt-4">
                  <p className="text-sm text-blue-800 dark:text-blue-200 m-0">
                    <strong>Note:</strong> This calculator provides estimates based on average cycles. Actual conception dates may vary by several days.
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
