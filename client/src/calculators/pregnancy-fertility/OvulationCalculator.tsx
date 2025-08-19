import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription } from "@/components/ui/alert";
import SEO from "@/components/SEO";
import { calculateOvulation } from "@/lib/calculatorUtils";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Heart, Calendar, Info } from "lucide-react";

const ovulationSchema = z.object({
  lastPeriodDate: z.string().min(1, "Please select your last period date"),
  cycleLength: z.number().min(21, "Cycle length must be at least 21 days").max(35, "Cycle length must be less than 35 days"),
});

type OvulationForm = z.infer<typeof ovulationSchema>;

interface OvulationResult {
  ovulationDate: Date;
  fertileWindowStart: Date;
  fertileWindowEnd: Date;
  nextPeriodDate: Date;
}

export default function OvulationCalculator() {
  const [result, setResult] = useState<OvulationResult | null>(null);
  const [showResult, setShowResult] = useState(false);

  const form = useForm<OvulationForm>({
    resolver: zodResolver(ovulationSchema),
    defaultValues: {
      lastPeriodDate: "",
      cycleLength: 28,
    },
  });

  const onSubmit = (data: OvulationForm) => {
    const lastPeriod = new Date(data.lastPeriodDate);
    const ovulationResult = calculateOvulation(lastPeriod, data.cycleLength);
    setResult(ovulationResult);
    setShowResult(true);
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const getDaysFromNow = (date: Date) => {
    const now = new Date();
    const diffTime = date.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Tomorrow";
    if (diffDays === -1) return "Yesterday";
    if (diffDays > 0) return `In ${diffDays} days`;
    return `${Math.abs(diffDays)} days ago`;
  };

  return (
    <>
      <SEO
        title="Ovulation Calculator - Predict Your Fertile Window | SheCalculator"
        description="Calculate your ovulation date and fertile window with our accurate ovulation calculator. Perfect for family planning and understanding your cycle."
        keywords="ovulation calculator, fertile window calculator, ovulation predictor, fertility calculator, conception calculator"
      />

      <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <Heart className="h-12 w-12 text-pink-500 mr-3" />
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-gray-100">
                Ovulation Calculator
              </h1>
            </div>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Calculate your ovulation date and fertile window to optimize your chances of conception.
            </p>
          </div>

          {/* Calculator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Heart className="h-5 w-5 mr-2 text-pink-500" />
                Calculate Your Ovulation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="lastPeriodDate"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>First Day of Last Period</FormLabel>
                          <FormControl>
                            <Input
                              type="date"
                              {...field}
                            />
                          </FormControl>
                          <p className="text-xs text-gray-500 mt-1">
                            The first day your period started
                          </p>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="cycleLength"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Cycle Length (days)</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              placeholder="Enter your cycle length"
                              {...field}
                              onChange={(e) => field.onChange(parseInt(e.target.value) || 28)}
                            />
                          </FormControl>
                          <p className="text-xs text-gray-500 mt-1">
                            Average is 28 days (range: 21-35 days)
                          </p>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full bg-pink-500 hover:bg-pink-600">
                    Calculate Ovulation
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          {/* Results */}
          {showResult && result && (
            <Card className="mb-8 border-l-4 border-pink-500">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-pink-100 dark:bg-pink-900 text-pink-600 dark:text-pink-400 rounded-full mb-4">
                    <Heart className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                    Your Ovulation Results
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="bg-pink-50 dark:bg-pink-900 rounded-lg p-6">
                    <div className="flex items-center mb-3">
                      <Calendar className="h-5 w-5 text-pink-500 mr-2" />
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100">Ovulation Date</h4>
                    </div>
                    <p className="text-lg font-bold text-pink-600 dark:text-pink-400">
                      {formatDate(result.ovulationDate)}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {getDaysFromNow(result.ovulationDate)}
                    </p>
                  </div>

                  <div className="bg-green-50 dark:bg-green-900 rounded-lg p-6">
                    <div className="flex items-center mb-3">
                      <Heart className="h-5 w-5 text-green-500 mr-2" />
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100">Fertile Window</h4>
                    </div>
                    <p className="text-sm text-gray-700 dark:text-gray-300 mb-1">
                      <strong>Start:</strong> {result.fertileWindowStart.toLocaleDateString()}
                    </p>
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      <strong>End:</strong> {result.fertileWindowEnd.toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <div className="bg-blue-50 dark:bg-blue-900 rounded-lg p-6 mb-6">
                  <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">Next Period Prediction</h4>
                  <p className="text-blue-700 dark:text-blue-300">
                    <strong>{formatDate(result.nextPeriodDate)}</strong>
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {getDaysFromNow(result.nextPeriodDate)}
                  </p>
                </div>

                <Alert>
                  <Info className="h-4 w-4" />
                  <AlertDescription>
                    <strong>Best conception chances:</strong> The 2-3 days before ovulation and the day of ovulation. 
                    Sperm can survive up to 5 days in the female reproductive tract, while the egg survives about 24 hours after ovulation.
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          )}

          {/* SEO Content */}
          <div className="prose prose-lg max-w-none dark:prose-invert">
            <h2>Understanding Ovulation and Your Fertile Window</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h3>What is Ovulation?</h3>
                <p>
                  Ovulation is the process when a mature egg is released from the ovary and travels down the fallopian tube, where it can be fertilized by sperm. This typically occurs around day 14 of a 28-day cycle, but can vary significantly between women.
                </p>
                
                <h3>Signs of Ovulation</h3>
                <ul>
                  <li>Changes in cervical mucus (clear, stretchy)</li>
                  <li>Slight increase in basal body temperature</li>
                  <li>Mild pelvic or abdominal pain (mittelschmerz)</li>
                  <li>Light spotting</li>
                  <li>Increased libido</li>
                </ul>
              </div>
              
              <div>
                <h3>Your Fertile Window</h3>
                <p>
                  The fertile window is the 6-day period that ends on the day of ovulation. This includes the 5 days before ovulation (when sperm can survive in the reproductive tract) and the day of ovulation itself.
                </p>
                
                <h3>Optimizing Conception Chances</h3>
                <ul>
                  <li>Have intercourse every 1-2 days during your fertile window</li>
                  <li>The most fertile days are 2-3 days before ovulation</li>
                  <li>Track your cycle for several months to identify patterns</li>
                  <li>Consider using ovulation predictor kits for accuracy</li>
                </ul>
              </div>
            </div>

            <h3>Factors Affecting Ovulation</h3>
            <ul>
              <li><strong>Stress:</strong> High stress levels can delay or prevent ovulation</li>
              <li><strong>Weight:</strong> Both underweight and overweight can affect ovulation</li>
              <li><strong>Age:</strong> Fertility declines with age, especially after 35</li>
              <li><strong>Hormonal imbalances:</strong> PCOS, thyroid issues can affect ovulation</li>
              <li><strong>Medications:</strong> Some medications can impact ovulation timing</li>
            </ul>

            <h3>When to Seek Medical Advice</h3>
            <p>
              Consider consulting a healthcare provider if:
            </p>
            <ul>
              <li>You've been trying to conceive for over a year (or 6 months if over 35)</li>
              <li>Your cycles are very irregular (shorter than 21 days or longer than 35 days)</li>
              <li>You have signs of hormonal imbalances</li>
              <li>You experience severe pain during ovulation</li>
            </ul>

            <h3>Improving Fertility Naturally</h3>
            <ul>
              <li>Maintain a healthy weight and balanced diet</li>
              <li>Take prenatal vitamins with folic acid</li>
              <li>Limit caffeine and alcohol consumption</li>
              <li>Avoid smoking and recreational drugs</li>
              <li>Manage stress through exercise, meditation, or counseling</li>
              <li>Get adequate sleep (7-9 hours per night)</li>
            </ul>

            <Alert className="mt-6">
              <Info className="h-4 w-4" />
              <AlertDescription>
                <strong>Remember:</strong> This calculator provides estimates based on average cycles. For the most accurate ovulation prediction, combine this tool with other methods like basal body temperature tracking, cervical mucus observation, and ovulation predictor kits.
              </AlertDescription>
            </Alert>
          </div>
        </div>
      </div>
    </>
  );
}
