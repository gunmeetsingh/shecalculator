import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import SEO from "@/components/SEO";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { CalendarDays, Shield, AlertTriangle, CheckCircle } from "lucide-react";
import AdSenseSlot from "@/components/AdSenseSlot";

const safeDaysSchema = z.object({
  lastPeriodDate: z.string().min(1, "Last period date is required"),
  cycleLength: z.number().min(21).max(40),
  periodLength: z.number().min(3).max(10),
});

type SafeDaysFormData = z.infer<typeof safeDaysSchema>;

interface SafeDaysResult {
  currentCycleDay: number;
  ovulationDate: Date;
  fertileWindow: { start: Date; end: Date };
  safeDaysBefore: { start: Date; end: Date };
  safeDaysAfter: { start: Date; end: Date };
  currentStatus: "safe" | "fertile" | "period";
  riskLevel: "low" | "medium" | "high";
  effectiveness: number;
  recommendations: string[];
  calendar: Array<{
    date: Date;
    status: "period" | "safe" | "fertile" | "ovulation";
    riskLevel: "low" | "medium" | "high";
  }>;
}

export default function SafeDaysCalculator() {
  const [result, setResult] = useState<SafeDaysResult | null>(null);

  const form = useForm<SafeDaysFormData>({
    resolver: zodResolver(safeDaysSchema),
    defaultValues: {
      cycleLength: 28,
      periodLength: 5,
    },
  });

  const calculateSafeDays = (data: SafeDaysFormData) => {
    const lastPeriod = new Date(data.lastPeriodDate);
    const today = new Date();
    
    // Calculate cycle day
    const timeDiff = today.getTime() - lastPeriod.getTime();
    const currentCycleDay = Math.floor(timeDiff / (24 * 60 * 60 * 1000)) + 1;
    
    // Calculate ovulation date (14 days before next period)
    const ovulationDate = new Date(lastPeriod);
    ovulationDate.setDate(lastPeriod.getDate() + data.cycleLength - 14);
    
    // Fertile window (5 days before ovulation + 1 day after)
    const fertileStart = new Date(ovulationDate);
    fertileStart.setDate(ovulationDate.getDate() - 5);
    const fertileEnd = new Date(ovulationDate);
    fertileEnd.setDate(ovulationDate.getDate() + 1);
    
    // Safe days before fertile window
    const safeDaysBeforeStart = new Date(lastPeriod);
    safeDaysBeforeStart.setDate(lastPeriod.getDate() + data.periodLength);
    const safeDaysBeforeEnd = new Date(fertileStart);
    safeDaysBeforeEnd.setDate(fertileStart.getDate() - 1);
    
    // Safe days after fertile window
    const safeDaysAfterStart = new Date(fertileEnd);
    safeDaysAfterStart.setDate(fertileEnd.getDate() + 1);
    const nextPeriod = new Date(lastPeriod);
    nextPeriod.setDate(lastPeriod.getDate() + data.cycleLength);
    const safeDaysAfterEnd = new Date(nextPeriod);
    safeDaysAfterEnd.setDate(nextPeriod.getDate() - 1);
    
    // Determine current status
    let currentStatus: "safe" | "fertile" | "period" = "safe";
    let riskLevel: "low" | "medium" | "high" = "low";
    
    if (currentCycleDay <= data.periodLength) {
      currentStatus = "period";
      riskLevel = "low";
    } else if (today >= fertileStart && today <= fertileEnd) {
      currentStatus = "fertile";
      riskLevel = "high";
    } else if (today >= safeDaysBeforeStart && today <= safeDaysBeforeEnd) {
      currentStatus = "safe";
      riskLevel = "low";
    } else if (today >= safeDaysAfterStart && today <= safeDaysAfterEnd) {
      currentStatus = "safe";
      riskLevel = "medium"; // Slightly higher risk due to cycle variation
    }
    
    // Calculate effectiveness (rhythm method is about 76-88% effective)
    const effectiveness = data.cycleLength >= 26 && data.cycleLength <= 32 ? 88 : 76;
    
    // Generate calendar for current cycle
    const calendar = [];
    for (let day = 1; day <= data.cycleLength; day++) {
      const date = new Date(lastPeriod);
      date.setDate(lastPeriod.getDate() + day - 1);
      
      let status: "period" | "safe" | "fertile" | "ovulation" = "safe";
      let dayRiskLevel: "low" | "medium" | "high" = "low";
      
      if (day <= data.periodLength) {
        status = "period";
        dayRiskLevel = "low";
      } else if (date.getTime() === ovulationDate.getTime()) {
        status = "ovulation";
        dayRiskLevel = "high";
      } else if (date >= fertileStart && date <= fertileEnd) {
        status = "fertile";
        dayRiskLevel = "high";
      } else if (date >= safeDaysAfterStart) {
        status = "safe";
        dayRiskLevel = "medium";
      } else {
        status = "safe";
        dayRiskLevel = "low";
      }
      
      calendar.push({ date, status, riskLevel: dayRiskLevel });
    }
    
    const recommendations = [
      "The rhythm method is 76-88% effective when used perfectly",
      "Combine with other methods like condoms for better protection",
      "Track your cycles for at least 6 months before relying on this method",
      "Avoid unprotected intercourse during fertile days",
      "Consider backup contraception if your cycles are irregular",
      "This method does not protect against STIs",
      "Stress, illness, and lifestyle changes can affect ovulation timing"
    ];
    
    return {
      currentCycleDay,
      ovulationDate,
      fertileWindow: { start: fertileStart, end: fertileEnd },
      safeDaysBefore: { start: safeDaysBeforeStart, end: safeDaysBeforeEnd },
      safeDaysAfter: { start: safeDaysAfterStart, end: safeDaysAfterEnd },
      currentStatus,
      riskLevel,
      effectiveness,
      recommendations: recommendations.slice(0, 6),
      calendar
    };
  };

  const onSubmit = (data: SafeDaysFormData) => {
    const result = calculateSafeDays(data);
    setResult(result);
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "period": return "bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200";
      case "safe": return "bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200";
      case "fertile": return "bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200";
      case "ovulation": return "bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200";
      default: return "bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200";
    }
  };

  const getDayColor = (status: string) => {
    switch (status) {
      case "period": return "bg-red-500 text-white";
      case "safe": return "bg-green-500 text-white";
      case "fertile": return "bg-orange-500 text-white";
      case "ovulation": return "bg-red-600 text-white";
      default: return "bg-gray-300 text-gray-800";
    }
  };

  return (
    <>
      <SEO
        title="Safe Days Calculator - Natural Family Planning Calendar"
        description="Calculate your safe days and fertile window using the rhythm method. Natural family planning tool to identify low-risk days for conception."
        keywords="safe days calculator, rhythm method, natural family planning, fertile days, ovulation calendar"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <CalendarDays className="h-12 w-12 text-primary mr-4" />
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100">
                Safe Days Calculator
              </h1>
            </div>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Calculate your safe days and fertile window for natural family planning
            </p>
          </div>

          {/* Important Warning */}
          <Card className="mb-8 border-yellow-200 dark:border-yellow-700">
            <CardContent className="p-6">
              <div className="flex items-start">
                <AlertTriangle className="h-6 w-6 text-yellow-600 mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">
                    Important Disclaimer
                  </h3>
                  <p className="text-yellow-700 dark:text-yellow-300 text-sm">
                    This calculator is for educational purposes only. The rhythm method is 76-88% effective and does not protect against STIs. 
                    Consult healthcare providers for comprehensive family planning advice.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Calculator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Calculate Your Safe Days</CardTitle>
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
                          <Input type="date" {...field} />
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
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Must be consistent (21-35 days)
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
                              placeholder="5"
                              {...field}
                              onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                            />
                          </FormControl>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            How long your period typically lasts
                          </p>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <Button type="submit" className="w-full" size="lg">
                    Calculate Safe Days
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
              {/* Current Status */}
              <Card>
                <CardContent className="p-8 text-center">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-full mb-6">
                    <Shield className="h-10 w-10 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                    Day {result.currentCycleDay} of Cycle
                  </h3>
                  <div className={`inline-block px-4 py-2 rounded-full text-sm font-medium mb-4 ${getStatusColor(result.currentStatus)}`}>
                    {result.currentStatus === "period" ? "Period Days" :
                     result.currentStatus === "fertile" ? "Fertile Window" : "Safe Days"}
                  </div>
                  <p className="text-gray-600 dark:text-gray-400">
                    Risk level: <span className={`font-semibold ${
                      result.riskLevel === "low" ? "text-green-600" :
                      result.riskLevel === "medium" ? "text-yellow-600" : "text-red-600"
                    }`}>
                      {result.riskLevel.charAt(0).toUpperCase() + result.riskLevel.slice(1)}
                    </span>
                  </p>
                </CardContent>
              </Card>

              {/* Safe Days Overview */}
              <Card>
                <CardHeader>
                  <CardTitle>Safe Days Overview</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-green-50 dark:bg-green-900 p-4 rounded-lg">
                      <h4 className="font-semibold text-green-800 dark:text-green-200 mb-2">Safe Days (Before)</h4>
                      <p className="text-green-600 dark:text-green-400">
                        {formatDate(result.safeDaysBefore.start)} - {formatDate(result.safeDaysBefore.end)}
                      </p>
                      <p className="text-sm text-green-700 dark:text-green-300 mt-1">Lower pregnancy risk</p>
                    </div>

                    <div className="bg-red-50 dark:bg-red-900 p-4 rounded-lg">
                      <h4 className="font-semibold text-red-800 dark:text-red-200 mb-2">Fertile Window</h4>
                      <p className="text-red-600 dark:text-red-400">
                        {formatDate(result.fertileWindow.start)} - {formatDate(result.fertileWindow.end)}
                      </p>
                      <p className="text-sm text-red-700 dark:text-red-300 mt-1">Highest pregnancy risk</p>
                    </div>

                    <div className="bg-yellow-50 dark:bg-yellow-900 p-4 rounded-lg">
                      <h4 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">Safe Days (After)</h4>
                      <p className="text-yellow-600 dark:text-yellow-400">
                        {formatDate(result.safeDaysAfter.start)} - {formatDate(result.safeDaysAfter.end)}
                      </p>
                      <p className="text-sm text-yellow-700 dark:text-yellow-300 mt-1">Moderate pregnancy risk</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Cycle Calendar */}
              <Card>
                <CardHeader>
                  <CardTitle>Cycle Calendar</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-7 gap-2 mb-4">
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                      <div key={day} className="text-center text-sm font-medium text-gray-600 dark:text-gray-400 p-2">
                        {day}
                      </div>
                    ))}
                  </div>
                  
                  <div className="grid grid-cols-7 gap-2">
                    {result.calendar.map((day, index) => (
                      <div
                        key={index}
                        className={`p-2 text-center text-sm rounded ${getDayColor(day.status)}`}
                      >
                        {day.date.getDate()}
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap gap-4 text-sm">
                    <div className="flex items-center">
                      <div className="w-4 h-4 bg-red-500 rounded mr-2"></div>
                      <span>Period/High Risk</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-4 h-4 bg-orange-500 rounded mr-2"></div>
                      <span>Fertile Days</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-4 h-4 bg-green-500 rounded mr-2"></div>
                      <span>Safe Days</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Effectiveness */}
              <Card>
                <CardHeader>
                  <CardTitle>Method Effectiveness</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-primary mb-2">{result.effectiveness}%</div>
                    <p className="text-gray-600 dark:text-gray-400">
                      Effectiveness when used perfectly
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
                      Typical use effectiveness is lower (about 76%)
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Recommendations */}
              <Card>
                <CardHeader>
                  <CardTitle>Important Guidelines</CardTitle>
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
                <CardTitle>How the Rhythm Method Works</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  The rhythm method tracks your menstrual cycle to predict fertile and safe days.
                </p>
                <h4>Key Principles:</h4>
                <ul>
                  <li>Ovulation occurs ~14 days before next period</li>
                  <li>Egg survives 12-24 hours after ovulation</li>
                  <li>Sperm can survive up to 5 days</li>
                  <li>Fertile window spans 6 days total</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Limitations & Considerations</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <h4>Important Limitations:</h4>
                <ul>
                  <li><strong>Irregular cycles:</strong> Makes prediction difficult</li>
                  <li><strong>Stress effects:</strong> Can alter ovulation timing</li>
                  <li><strong>No STI protection:</strong> Use barrier methods for protection</li>
                  <li><strong>Requires discipline:</strong> Must track cycles consistently</li>
                  <li><strong>External factors:</strong> Illness, travel can affect cycles</li>
                </ul>
                <div className="bg-red-50 dark:bg-red-900 border border-red-200 dark:border-red-700 rounded-lg p-4 mt-4">
                  <p className="text-sm text-red-800 dark:text-red-200 m-0">
                    <strong>Not recommended for:</strong> Irregular cycles, recent pregnancy/breastfeeding, approaching menopause, or if pregnancy would be harmful.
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
