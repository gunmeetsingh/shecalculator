import { useState } from "react";
import { useForm } from "react-hook-form";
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
import { Shield, Calendar, AlertTriangle, Info } from "lucide-react";

const safeDaysSchema = z.object({
  lastPeriodDate: z.string().min(1, "Please select your last period date"),
  shortestCycle: z.number().min(21, "Shortest cycle must be at least 21 days").max(35, "Shortest cycle must be less than 35 days"),
  longestCycle: z.number().min(21, "Longest cycle must be at least 21 days").max(45, "Longest cycle must be less than 45 days"),
});

type SafeDaysForm = z.infer<typeof safeDaysSchema>;

interface SafeDaysResult {
  safeDaysBefore: Date;
  fertileStart: Date;
  fertileEnd: Date;
  safeDaysAfter: Date;
  nextPeriod: Date;
  effectiveness: string;
}

export default function SafeDaysCalculator() {
  const [result, setResult] = useState<SafeDaysResult | null>(null);
  const [showResult, setShowResult] = useState(false);

  const form = useForm<SafeDaysForm>({
    resolver: zodResolver(safeDaysSchema),
    defaultValues: {
      lastPeriodDate: "",
      shortestCycle: 28,
      longestCycle: 30,
    },
  });

  const onSubmit = (data: SafeDaysForm) => {
    const lastPeriod = new Date(data.lastPeriodDate);
    
    // Calculate earliest ovulation (shortest cycle - 14 days)
    const earliestOvulation = data.shortestCycle - 14;
    // Calculate latest ovulation (longest cycle - 14 days)
    const latestOvulation = data.longestCycle - 14;
    
    // Fertile window starts 5 days before earliest ovulation
    const fertileStart = new Date(lastPeriod);
    fertileStart.setDate(fertileStart.getDate() + earliestOvulation - 5);
    
    // Fertile window ends 3 days after latest ovulation
    const fertileEnd = new Date(lastPeriod);
    fertileEnd.setDate(fertileEnd.getDate() + latestOvulation + 3);
    
    // Safe days before fertile window
    const safeDaysBefore = new Date(fertileStart);
    safeDaysBefore.setDate(safeDaysBefore.getDate() - 1);
    
    // Safe days after fertile window (only if regular cycles)
    const safeDaysAfter = new Date(fertileEnd);
    safeDaysAfter.setDate(safeDaysAfter.getDate() + 1);
    
    // Next period (based on longest cycle for safety)
    const nextPeriod = new Date(lastPeriod);
    nextPeriod.setDate(nextPeriod.getDate() + data.longestCycle);
    
    // Calculate effectiveness based on cycle regularity
    const cycleVariation = data.longestCycle - data.shortestCycle;
    let effectiveness = "";
    if (cycleVariation <= 3) {
      effectiveness = "Higher reliability (very regular cycles)";
    } else if (cycleVariation <= 7) {
      effectiveness = "Moderate reliability (fairly regular cycles)";
    } else {
      effectiveness = "Lower reliability (irregular cycles)";
    }

    setResult({
      safeDaysBefore,
      fertileStart,
      fertileEnd,
      safeDaysAfter,
      nextPeriod,
      effectiveness,
    });
    setShowResult(true);
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const getDayOfCycle = (date: Date, lastPeriod: Date) => {
    const diffTime = date.getTime() - lastPeriod.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    return Math.max(1, diffDays);
  };

  return (
    <>
      <SEO
        title="Safe Days Calculator - Natural Family Planning | SheCalculator"
        description="Calculate safe days for natural family planning using the calendar method. Understand your fertile and non-fertile days for contraception."
        keywords="safe days calculator, natural family planning, calendar method, fertile days calculator, rhythm method"
      />

      <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <Shield className="h-12 w-12 text-green-500 mr-3" />
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-gray-100">
                Safe Days Calculator
              </h1>
            </div>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Calculate safe days for natural family planning using the calendar method.
            </p>
          </div>

          {/* Important Disclaimer */}
          <Alert className="mb-8 border-orange-500">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              <strong>Important:</strong> This calculator is for educational purposes only and should not be used as the sole method of contraception. The calendar method has varying effectiveness and does not protect against STIs. Consult healthcare providers for comprehensive family planning advice.
            </AlertDescription>
          </Alert>

          {/* Calculator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="h-5 w-5 mr-2 text-green-500" />
                Enter Your Cycle Information
              </CardTitle>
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
                            {...field}
                          />
                        </FormControl>
                        <p className="text-xs text-gray-500 mt-1">
                          When did your last period start?
                        </p>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="shortestCycle"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Shortest Cycle Length</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              placeholder="Shortest cycle in days"
                              {...field}
                              onChange={(e) => field.onChange(parseInt(e.target.value) || 28)}
                            />
                          </FormControl>
                          <p className="text-xs text-gray-500 mt-1">
                            Your shortest cycle in the last 6-12 months
                          </p>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="longestCycle"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Longest Cycle Length</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              placeholder="Longest cycle in days"
                              {...field}
                              onChange={(e) => field.onChange(parseInt(e.target.value) || 30)}
                            />
                          </FormControl>
                          <p className="text-xs text-gray-500 mt-1">
                            Your longest cycle in the last 6-12 months
                          </p>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full bg-green-500 hover:bg-green-600">
                    Calculate Safe Days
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
                    <Shield className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                    Your Safe Days Calendar
                  </h3>
                  <Badge variant="secondary" className="text-sm">
                    {result.effectiveness}
                  </Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="space-y-4">
                    <div className="bg-green-50 dark:bg-green-900 rounded-lg p-4">
                      <div className="flex items-center mb-2">
                        <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                        <h4 className="font-semibold text-gray-900 dark:text-gray-100">Safe Days (Before)</h4>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Cycle days 1 - {getDayOfCycle(result.safeDaysBefore, new Date(form.watch('lastPeriodDate')))}
                      </p>
                      <p className="font-medium text-green-700 dark:text-green-300">
                        Until {formatDate(result.safeDaysBefore)}
                      </p>
                    </div>

                    <div className="bg-red-50 dark:bg-red-900 rounded-lg p-4">
                      <div className="flex items-center mb-2">
                        <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
                        <h4 className="font-semibold text-gray-900 dark:text-gray-100">Fertile Window</h4>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Cycle days {getDayOfCycle(result.fertileStart, new Date(form.watch('lastPeriodDate')))} - {getDayOfCycle(result.fertileEnd, new Date(form.watch('lastPeriodDate')))}
                      </p>
                      <p className="font-medium text-red-700 dark:text-red-300">
                        {formatDate(result.fertileStart)} - {formatDate(result.fertileEnd)}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-green-50 dark:bg-green-900 rounded-lg p-4">
                      <div className="flex items-center mb-2">
                        <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                        <h4 className="font-semibold text-gray-900 dark:text-gray-100">Safe Days (After)</h4>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        From cycle day {getDayOfCycle(result.safeDaysAfter, new Date(form.watch('lastPeriodDate')))} onwards
                      </p>
                      <p className="font-medium text-green-700 dark:text-green-300">
                        From {formatDate(result.safeDaysAfter)}
                      </p>
                    </div>

                    <div className="bg-purple-50 dark:bg-purple-900 rounded-lg p-4">
                      <div className="flex items-center mb-2">
                        <div className="w-3 h-3 bg-purple-500 rounded-full mr-2"></div>
                        <h4 className="font-semibold text-gray-900 dark:text-gray-100">Next Period Expected</h4>
                      </div>
                      <p className="font-medium text-purple-700 dark:text-purple-300">
                        {formatDate(result.nextPeriod)}
                      </p>
                    </div>
                  </div>
                </div>

                <Alert>
                  <Info className="h-4 w-4" />
                  <AlertDescription>
                    <strong>Calendar Method Effectiveness:</strong> When used perfectly, the calendar method is about 76% effective. However, typical use effectiveness can be lower. This method requires very regular cycles and careful tracking.
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          )}

          {/* SEO Content */}
          <div className="prose prose-lg max-w-none dark:prose-invert">
            <h2>Understanding the Calendar Method for Natural Family Planning</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h3>What is the Calendar Method?</h3>
                <p>
                  The calendar method, also known as the rhythm method, is a natural family planning technique that uses your menstrual cycle patterns to predict fertile and infertile days. It's based on the timing of ovulation in your cycle.
                </p>
                
                <h3>How It Works</h3>
                <p>
                  The method assumes that:
                </p>
                <ul>
                  <li>Ovulation occurs 12-16 days before your next period</li>
                  <li>Sperm can survive up to 5 days in the reproductive tract</li>
                  <li>An egg survives 12-24 hours after ovulation</li>
                  <li>The fertile window spans about 6 days total</li>
                </ul>
              </div>
              
              <div>
                <h3>Who Can Use This Method?</h3>
                <p>
                  The calendar method works best for women who have:
                </p>
                <ul>
                  <li>Regular menstrual cycles (varying by no more than a few days)</li>
                  <li>Tracked their cycles for at least 6-12 months</li>
                  <li>No underlying reproductive health conditions</li>
                  <li>Partner cooperation and understanding</li>
                </ul>
                
                <h3>Method Requirements</h3>
                <ul>
                  <li>Detailed cycle tracking for 6-12 months</li>
                  <li>Consistent cycle patterns</li>
                  <li>Abstinence or barrier methods during fertile days</li>
                  <li>Regular monitoring and updates</li>
                </ul>
              </div>
            </div>

            <h3>Effectiveness and Limitations</h3>
            <Alert className="my-6">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                <strong>Important Limitations:</strong>
                <ul className="mt-2 ml-4">
                  <li>• Only 76% effective with perfect use, lower with typical use</li>
                  <li>• Does not protect against sexually transmitted infections</li>
                  <li>• Requires very regular cycles to be reliable</li>
                  <li>• Can be affected by stress, illness, or lifestyle changes</li>
                  <li>• Not recommended as the sole contraceptive method for most couples</li>
                </ul>
              </AlertDescription>
            </Alert>

            <h3>Factors That Can Affect Cycle Regularity</h3>
            <ul>
              <li><strong>Stress:</strong> Physical or emotional stress can delay ovulation</li>
              <li><strong>Illness:</strong> Fever and infections can affect cycle timing</li>
              <li><strong>Travel:</strong> Time zone changes and schedule disruptions</li>
              <li><strong>Weight changes:</strong> Significant weight gain or loss</li>
              <li><strong>Exercise:</strong> Intense physical training</li>
              <li><strong>Medications:</strong> Some drugs can affect cycle timing</li>
              <li><strong>Hormonal changes:</strong> Postpartum, breastfeeding, perimenopause</li>
            </ul>

            <h3>Improving Effectiveness</h3>
            <div className="bg-green-50 dark:bg-green-900 p-6 rounded-lg">
              <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">Combination Methods</h4>
              <p className="text-gray-700 dark:text-gray-300 mb-3">
                The calendar method is more effective when combined with other fertility awareness methods:
              </p>
              <ul className="text-gray-700 dark:text-gray-300">
                <li><strong>Basal Body Temperature:</strong> Track temperature changes</li>
                <li><strong>Cervical Mucus Method:</strong> Monitor mucus changes</li>
                <li><strong>Symptothermal Method:</strong> Combine multiple signs</li>
                <li><strong>Ovulation Predictor Kits:</strong> Use hormone tests</li>
              </ul>
            </div>

            <h3>When NOT to Use the Calendar Method</h3>
            <ul>
              <li>Irregular or unpredictable cycles</li>
              <li>Recent childbirth or miscarriage</li>
              <li>Breastfeeding</li>
              <li>Approaching menopause</li>
              <li>Recent discontinuation of hormonal contraceptives</li>
              <li>Certain medical conditions affecting cycles</li>
              <li>When pregnancy would pose serious health risks</li>
            </ul>

            <h3>Alternative Contraceptive Methods</h3>
            <p>
              If the calendar method isn't suitable for you, consider:
            </p>
            <ul>
              <li><strong>Barrier methods:</strong> Condoms, diaphragms, cervical caps</li>
              <li><strong>Hormonal methods:</strong> Pills, patches, rings, IUDs</li>
              <li><strong>Long-acting methods:</strong> Implants, IUDs</li>
              <li><strong>Permanent methods:</strong> Sterilization procedures</li>
            </ul>

            <h3>Getting Started Safely</h3>
            <p>
              Before relying on the calendar method:
            </p>
            <ul>
              <li>Track your cycles for at least 6 months</li>
              <li>Consult with a healthcare provider</li>
              <li>Consider fertility awareness counseling</li>
              <li>Have a backup contraceptive plan</li>
              <li>Understand the risks and benefits</li>
              <li>Ensure partner understanding and cooperation</li>
            </ul>

            <Alert className="mt-6">
              <Info className="h-4 w-4" />
              <AlertDescription>
                <strong>Remember:</strong> This calculator provides educational information about the calendar method but should not replace professional medical advice. Discuss family planning options with your healthcare provider to find the method that's safest and most effective for your individual situation.
              </AlertDescription>
            </Alert>
          </div>
        </div>
      </div>
    </>
  );
}
