import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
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
import { Calendar, Heart, Info, TrendingUp } from "lucide-react";

const periodSchema = z.object({
  lastPeriodDate: z.string().min(1, "Please select your last period date"),
  cycleLength: z.number().min(21, "Cycle length must be at least 21 days").max(35, "Cycle length must be less than 35 days"),
  periodLength: z.number().min(3, "Period length must be at least 3 days").max(10, "Period length must be less than 10 days"),
});

type PeriodForm = z.infer<typeof periodSchema>;

interface PeriodResult {
  nextPeriod: Date;
  ovulationDate: Date;
  fertileWindowStart: Date;
  fertileWindowEnd: Date;
  lutealPhase: Date;
  pmsStart: Date;
}

export default function PeriodTracker() {
  const [result, setResult] = useState<PeriodResult | null>(null);
  const [showResult, setShowResult] = useState(false);

  const form = useForm<PeriodForm>({
    resolver: zodResolver(periodSchema),
    defaultValues: {
      lastPeriodDate: "",
      cycleLength: 28,
      periodLength: 5,
    },
  });

  const onSubmit = (data: PeriodForm) => {
    const lastPeriod = new Date(data.lastPeriodDate);
    
    // Calculate next period
    const nextPeriod = new Date(lastPeriod);
    nextPeriod.setDate(nextPeriod.getDate() + data.cycleLength);
    
    // Calculate ovulation (typically 14 days before next period)
    const ovulationDate = new Date(nextPeriod);
    ovulationDate.setDate(ovulationDate.getDate() - 14);
    
    // Calculate fertile window (5 days before ovulation + day of ovulation)
    const fertileWindowStart = new Date(ovulationDate);
    fertileWindowStart.setDate(fertileWindowStart.getDate() - 5);
    
    const fertileWindowEnd = new Date(ovulationDate);
    fertileWindowEnd.setDate(fertileWindowEnd.getDate() + 1);
    
    // Calculate luteal phase start (day after ovulation)
    const lutealPhase = new Date(ovulationDate);
    lutealPhase.setDate(lutealPhase.getDate() + 1);
    
    // Calculate PMS start (typically 7-10 days before period)
    const pmsStart = new Date(nextPeriod);
    pmsStart.setDate(pmsStart.getDate() - 7);

    setResult({
      nextPeriod,
      ovulationDate,
      fertileWindowStart,
      fertileWindowEnd,
      lutealPhase,
      pmsStart,
    });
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

  const getDaysUntil = (date: Date) => {
    const today = new Date();
    const diffTime = date.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Tomorrow";
    if (diffDays === -1) return "Yesterday";
    if (diffDays > 0) return `In ${diffDays} days`;
    return `${Math.abs(diffDays)} days ago`;
  };

  const getCurrentPhase = () => {
    if (!result) return null;
    
    const today = new Date();
    const lastPeriod = new Date(form.watch('lastPeriodDate'));
    const daysSinceLastPeriod = Math.floor((today.getTime() - lastPeriod.getTime()) / (1000 * 60 * 60 * 24));
    
    if (daysSinceLastPeriod < form.watch('periodLength')) {
      return { phase: "Menstrual", color: "bg-red-500", description: "Your period is currently happening" };
    } else if (today < result.fertileWindowStart) {
      return { phase: "Follicular", color: "bg-green-500", description: "Your body is preparing for ovulation" };
    } else if (today >= result.fertileWindowStart && today <= result.fertileWindowEnd) {
      return { phase: "Fertile Window", color: "bg-pink-500", description: "Your most fertile days" };
    } else if (today < result.pmsStart) {
      return { phase: "Luteal", color: "bg-purple-500", description: "Post-ovulation phase" };
    } else {
      return { phase: "PMS", color: "bg-orange-500", description: "Pre-menstrual symptoms may occur" };
    }
  };

  const currentPhase = getCurrentPhase();

  return (
    <>
      <SEO
        title="Period Tracker - Track Your Menstrual Cycle | SheCalculator"
        description="Track your menstrual cycle with our comprehensive period tracker. Predict your next period, ovulation, and fertile window."
        keywords="period tracker, menstrual cycle tracker, period calendar, cycle tracker, ovulation tracker"
      />

      <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <Calendar className="h-12 w-12 text-pink-500 mr-3" />
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-gray-100">
                Period Tracker
              </h1>
            </div>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Track your menstrual cycle and predict important dates for your health and planning.
            </p>
          </div>

          {/* Calculator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="h-5 w-5 mr-2 text-pink-500" />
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
                      name="cycleLength"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Cycle Length (days)</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              placeholder="Average cycle length"
                              {...field}
                              onChange={(e) => field.onChange(parseInt(e.target.value) || 28)}
                            />
                          </FormControl>
                          <p className="text-xs text-gray-500 mt-1">
                            From first day of period to first day of next period
                          </p>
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
                              placeholder="How many days does your period last?"
                              {...field}
                              onChange={(e) => field.onChange(parseInt(e.target.value) || 5)}
                            />
                          </FormControl>
                          <p className="text-xs text-gray-500 mt-1">
                            How long does your period typically last?
                          </p>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full bg-pink-500 hover:bg-pink-600">
                    Track My Cycle
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          {/* Current Phase */}
          {showResult && currentPhase && (
            <Card className="mb-8 border-l-4 border-pink-500">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Current Cycle Phase</h3>
                  <Badge className={`${currentPhase.color} text-white`}>
                    {currentPhase.phase}
                  </Badge>
                </div>
                <p className="text-gray-600 dark:text-gray-400">{currentPhase.description}</p>
              </CardContent>
            </Card>
          )}

          {/* Results */}
          {showResult && result && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <Card className="border-l-4 border-red-500">
                <CardContent className="p-6">
                  <div className="flex items-center mb-3">
                    <Calendar className="h-5 w-5 text-red-500 mr-2" />
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100">Next Period</h4>
                  </div>
                  <p className="text-lg font-bold text-red-600 dark:text-red-400">
                    {formatDate(result.nextPeriod)}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {getDaysUntil(result.nextPeriod)}
                  </p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-pink-500">
                <CardContent className="p-6">
                  <div className="flex items-center mb-3">
                    <Heart className="h-5 w-5 text-pink-500 mr-2" />
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100">Ovulation Day</h4>
                  </div>
                  <p className="text-lg font-bold text-pink-600 dark:text-pink-400">
                    {formatDate(result.ovulationDate)}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {getDaysUntil(result.ovulationDate)}
                  </p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-green-500">
                <CardContent className="p-6">
                  <div className="flex items-center mb-3">
                    <TrendingUp className="h-5 w-5 text-green-500 mr-2" />
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100">Fertile Window</h4>
                  </div>
                  <p className="text-sm text-gray-700 dark:text-gray-300 mb-1">
                    <strong>Start:</strong> {result.fertileWindowStart.toLocaleDateString()}
                  </p>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    <strong>End:</strong> {result.fertileWindowEnd.toLocaleDateString()}
                  </p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-orange-500">
                <CardContent className="p-6">
                  <div className="flex items-center mb-3">
                    <Info className="h-5 w-5 text-orange-500 mr-2" />
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100">PMS Window</h4>
                  </div>
                  <p className="text-lg font-bold text-orange-600 dark:text-orange-400">
                    {formatDate(result.pmsStart)}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Symptoms may start around this date
                  </p>
                </CardContent>
              </Card>
            </div>
          )}

          {showResult && (
            <Alert className="mb-8">
              <Info className="h-4 w-4" />
              <AlertDescription>
                <strong>Remember:</strong> These predictions are estimates based on your average cycle. Individual cycles can vary by several days. Track your symptoms and patterns over several months for better accuracy.
              </AlertDescription>
            </Alert>
          )}

          {/* Cycle Calendar Visual */}
          {showResult && result && (
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Your Cycle Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-7 gap-2 mb-4">
                  <div className="text-center text-xs font-semibold text-gray-500 p-2">Sun</div>
                  <div className="text-center text-xs font-semibold text-gray-500 p-2">Mon</div>
                  <div className="text-center text-xs font-semibold text-gray-500 p-2">Tue</div>
                  <div className="text-center text-xs font-semibold text-gray-500 p-2">Wed</div>
                  <div className="text-center text-xs font-semibold text-gray-500 p-2">Thu</div>
                  <div className="text-center text-xs font-semibold text-gray-500 p-2">Fri</div>
                  <div className="text-center text-xs font-semibold text-gray-500 p-2">Sat</div>
                </div>
                
                <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">Cycle Phase Legend</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
                      <span>Menstrual Phase</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                      <span>Follicular Phase</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-pink-500 rounded-full mr-2"></div>
                      <span>Fertile Window</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-purple-500 rounded-full mr-2"></div>
                      <span>Luteal Phase</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* SEO Content */}
          <div className="prose prose-lg max-w-none dark:prose-invert">
            <h2>Understanding Your Menstrual Cycle</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h3>The Four Phases of Your Cycle</h3>
                <ul>
                  <li><strong>Menstrual Phase (Days 1-5):</strong> Period occurs, hormone levels are low</li>
                  <li><strong>Follicular Phase (Days 1-13):</strong> Eggs mature, estrogen rises</li>
                  <li><strong>Ovulation (Day 14):</strong> Egg is released, most fertile time</li>
                  <li><strong>Luteal Phase (Days 15-28):</strong> Progesterone peaks, PMS may occur</li>
                </ul>
                
                <h3>Why Track Your Cycle?</h3>
                <ul>
                  <li>Predict your period and plan activities</li>
                  <li>Identify your fertile window for conception</li>
                  <li>Monitor cycle regularity and health</li>
                  <li>Prepare for PMS symptoms</li>
                  <li>Detect unusual changes early</li>
                </ul>
              </div>
              
              <div>
                <h3>Normal Cycle Variations</h3>
                <ul>
                  <li><strong>Cycle length:</strong> 21-35 days is normal</li>
                  <li><strong>Period length:</strong> 3-7 days is typical</li>
                  <li><strong>Flow:</strong> Can vary from light to heavy</li>
                  <li><strong>Symptoms:</strong> PMS affects up to 75% of women</li>
                </ul>
                
                <h3>Factors That Can Affect Your Cycle</h3>
                <ul>
                  <li>Stress and lifestyle changes</li>
                  <li>Weight fluctuations</li>
                  <li>Exercise intensity</li>
                  <li>Medications and birth control</li>
                  <li>Age and life stages</li>
                </ul>
              </div>
            </div>

            <h3>Signs to Track Throughout Your Cycle</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
              <div className="bg-pink-50 dark:bg-pink-900 p-4 rounded-lg">
                <h4 className="font-semibold text-pink-700 dark:text-pink-300">Physical Symptoms</h4>
                <ul className="text-sm mt-2 text-gray-700 dark:text-gray-300">
                  <li>Breast tenderness</li>
                  <li>Bloating and cramping</li>
                  <li>Headaches</li>
                  <li>Skin changes</li>
                  <li>Energy levels</li>
                </ul>
              </div>
              <div className="bg-purple-50 dark:bg-purple-900 p-4 rounded-lg">
                <h4 className="font-semibold text-purple-700 dark:text-purple-300">Emotional Changes</h4>
                <ul className="text-sm mt-2 text-gray-700 dark:text-gray-300">
                  <li>Mood swings</li>
                  <li>Irritability</li>
                  <li>Anxiety or depression</li>
                  <li>Changes in libido</li>
                  <li>Sleep patterns</li>
                </ul>
              </div>
            </div>

            <h3>When to See a Healthcare Provider</h3>
            <Alert className="my-6">
              <Info className="h-4 w-4" />
              <AlertDescription>
                <strong>Contact your doctor if you experience:</strong>
                <ul className="mt-2 ml-4">
                  <li>• Cycles shorter than 21 days or longer than 35 days</li>
                  <li>• Missing periods for 3+ months (when not pregnant)</li>
                  <li>• Extremely heavy bleeding or severe pain</li>
                  <li>• Bleeding between periods</li>
                  <li>• Sudden changes in your cycle pattern</li>
                  <li>• Severe PMS that affects daily life</li>
                </ul>
              </AlertDescription>
            </Alert>

            <h3>Tips for Accurate Cycle Tracking</h3>
            <ul>
              <li><strong>Be consistent:</strong> Track every day for several months</li>
              <li><strong>Note symptoms:</strong> Record physical and emotional changes</li>
              <li><strong>Track flow:</strong> Note light, medium, or heavy days</li>
              <li><strong>Record lifestyle factors:</strong> Stress, sleep, exercise, diet</li>
              <li><strong>Use multiple methods:</strong> Combine apps with physical symptoms</li>
            </ul>

            <h3>Understanding Irregular Cycles</h3>
            <p>
              Irregular cycles can be normal, especially:
            </p>
            <ul>
              <li>During the first few years of menstruation</li>
              <li>When approaching menopause</li>
              <li>After pregnancy or breastfeeding</li>
              <li>When starting or stopping birth control</li>
              <li>During periods of high stress or illness</li>
            </ul>

            <h3>Cycle-Based Health and Wellness</h3>
            <p>
              Understanding your cycle can help you optimize:
            </p>
            <ul>
              <li><strong>Exercise:</strong> Higher intensity during follicular phase</li>
              <li><strong>Nutrition:</strong> Increased iron needs during menstruation</li>
              <li><strong>Work performance:</strong> Energy peaks mid-cycle</li>
              <li><strong>Social activities:</strong> Plan around PMS symptoms</li>
              <li><strong>Medical appointments:</strong> Schedule around your cycle</li>
            </ul>

            <Alert className="mt-6">
              <Info className="h-4 w-4" />
              <AlertDescription>
                <strong>Remember:</strong> Every woman's cycle is unique. This tracker provides estimates based on average patterns. Pay attention to your body's signals and track your individual patterns over several months for the most accurate predictions.
              </AlertDescription>
            </Alert>
          </div>
        </div>
      </div>
    </>
  );
}
