import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import SEO from "@/components/SEO";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Checkbox } from "@/components/ui/checkbox";
import { CalendarCheck, Calendar, CheckCircle, Heart } from "lucide-react";
import AdSenseSlot from "@/components/AdSenseSlot";

const periodTrackerSchema = z.object({
  lastPeriodDate: z.string().min(1, "Last period date is required"),
  averageCycleLength: z.number().min(21).max(40),
  averagePeriodLength: z.number().min(3).max(10),
  symptoms: z.array(z.string()),
  flow: z.enum(["light", "medium", "heavy"]),
  notes: z.string().optional(),
});

type PeriodTrackerFormData = z.infer<typeof periodTrackerSchema>;

interface PeriodPrediction {
  nextPeriod: Date;
  nextOvulation: Date;
  fertileWindow: { start: Date; end: Date };
  lutealPhase: { start: Date; end: Date };
  pmsWindow: { start: Date; end: Date };
  cycleDay: number;
  phase: string;
  predictions: Array<{
    date: Date;
    event: string;
    type: "period" | "ovulation" | "fertile" | "pms";
  }>;
  recommendations: string[];
}

const symptoms = [
  { id: "cramps", label: "Menstrual cramps" },
  { id: "bloating", label: "Bloating" },
  { id: "mood_changes", label: "Mood changes" },
  { id: "headache", label: "Headache" },
  { id: "breast_tenderness", label: "Breast tenderness" },
  { id: "fatigue", label: "Fatigue" },
  { id: "back_pain", label: "Back pain" },
  { id: "nausea", label: "Nausea" },
  { id: "acne", label: "Acne breakouts" },
  { id: "food_cravings", label: "Food cravings" },
];

export default function PeriodTrackerCalculator() {
  const [result, setResult] = useState<PeriodPrediction | null>(null);

  const form = useForm<PeriodTrackerFormData>({
    resolver: zodResolver(periodTrackerSchema),
    defaultValues: {
      averageCycleLength: 28,
      averagePeriodLength: 5,
      symptoms: [],
      flow: "medium",
    },
  });

  const calculatePeriodPredictions = (data: PeriodTrackerFormData) => {
    const lastPeriod = new Date(data.lastPeriodDate);
    const today = new Date();
    
    // Calculate cycle day
    const timeDiff = today.getTime() - lastPeriod.getTime();
    const cycleDay = Math.floor(timeDiff / (24 * 60 * 60 * 1000)) + 1;
    
    // Calculate next period
    const nextPeriod = new Date(lastPeriod);
    nextPeriod.setDate(lastPeriod.getDate() + data.averageCycleLength);
    
    // Calculate ovulation (typically 14 days before next period)
    const nextOvulation = new Date(nextPeriod);
    nextOvulation.setDate(nextPeriod.getDate() - 14);
    
    // Fertile window (5 days before ovulation + ovulation day)
    const fertileStart = new Date(nextOvulation);
    fertileStart.setDate(nextOvulation.getDate() - 5);
    const fertileEnd = new Date(nextOvulation);
    fertileEnd.setDate(nextOvulation.getDate() + 1);
    
    // Luteal phase (after ovulation until next period)
    const lutealStart = new Date(nextOvulation);
    lutealStart.setDate(nextOvulation.getDate() + 1);
    const lutealEnd = new Date(nextPeriod);
    lutealEnd.setDate(nextPeriod.getDate() - 1);
    
    // PMS window (typically 5-7 days before period)
    const pmsStart = new Date(nextPeriod);
    pmsStart.setDate(nextPeriod.getDate() - 7);
    const pmsEnd = new Date(nextPeriod);
    pmsEnd.setDate(nextPeriod.getDate() - 1);
    
    // Determine current phase
    let currentPhase = "";
    if (cycleDay <= data.averagePeriodLength) {
      currentPhase = "Menstrual Phase";
    } else if (cycleDay <= data.averageCycleLength - 14) {
      currentPhase = "Follicular Phase";
    } else if (cycleDay <= data.averageCycleLength - 12) {
      currentPhase = "Ovulation Phase";
    } else {
      currentPhase = "Luteal Phase";
    }
    
    // Generate predictions for next 3 cycles
    const predictions = [];
    for (let cycle = 0; cycle < 3; cycle++) {
      const cycleOffset = cycle * data.averageCycleLength;
      
      predictions.push({
        date: new Date(nextPeriod.getTime() + (cycleOffset * 24 * 60 * 60 * 1000)),
        event: `Period Day 1`,
        type: "period" as const
      });
      
      predictions.push({
        date: new Date(nextOvulation.getTime() + (cycleOffset * 24 * 60 * 60 * 1000)),
        event: `Ovulation`,
        type: "ovulation" as const
      });
      
      predictions.push({
        date: new Date(fertileStart.getTime() + (cycleOffset * 24 * 60 * 60 * 1000)),
        event: `Fertile Window Starts`,
        type: "fertile" as const
      });
      
      predictions.push({
        date: new Date(pmsStart.getTime() + (cycleOffset * 24 * 60 * 60 * 1000)),
        event: `PMS May Begin`,
        type: "pms" as const
      });
    }
    
    // Generate recommendations based on current phase and symptoms
    const recommendations = [];
    
    if (currentPhase === "Menstrual Phase") {
      recommendations.push(
        "Stay hydrated and rest when needed",
        "Use heat therapy for cramps",
        "Focus on iron-rich foods",
        "Gentle exercise like yoga can help with cramps"
      );
    } else if (currentPhase === "Ovulation Phase") {
      recommendations.push(
        "This is your most fertile time if trying to conceive",
        "You may feel more energetic and social",
        "Good time for important conversations or decisions",
        "Monitor cervical mucus changes"
      );
    } else if (currentPhase === "Luteal Phase") {
      recommendations.push(
        "Be aware of PMS symptoms approaching",
        "Focus on stress management techniques",
        "Limit caffeine and sugar to reduce mood swings",
        "Prepare period supplies for next cycle"
      );
    } else {
      recommendations.push(
        "Energy levels may be increasing",
        "Good time to start new projects",
        "Focus on building healthy habits",
        "Track any changes in your cycle"
      );
    }
    
    // Add symptom-specific recommendations
    if (data.symptoms.includes("cramps")) {
      recommendations.push("Consider magnesium supplements for cramp relief");
    }
    if (data.symptoms.includes("mood_changes")) {
      recommendations.push("Practice mindfulness and stress reduction techniques");
    }
    if (data.symptoms.includes("bloating")) {
      recommendations.push("Reduce sodium intake and stay hydrated");
    }
    
    recommendations.push(
      "Track your cycle consistently for better predictions",
      "Note any significant changes and discuss with your doctor"
    );
    
    return {
      nextPeriod,
      nextOvulation,
      fertileWindow: { start: fertileStart, end: fertileEnd },
      lutealPhase: { start: lutealStart, end: lutealEnd },
      pmsWindow: { start: pmsStart, end: pmsEnd },
      cycleDay,
      phase: currentPhase,
      predictions: predictions.slice(0, 12),
      recommendations: recommendations.slice(0, 7)
    };
  };

  const onSubmit = (data: PeriodTrackerFormData) => {
    const result = calculatePeriodPredictions(data);
    setResult(result);
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  const getEventColor = (type: string) => {
    switch (type) {
      case "period": return "bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200";
      case "ovulation": return "bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200";
      case "fertile": return "bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200";
      case "pms": return "bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200";
      default: return "bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200";
    }
  };

  return (
    <>
      <SEO
        title="Period Tracker Calculator - Menstrual Cycle Predictions"
        description="Track your menstrual cycle and predict future periods, ovulation, and fertile days. Monitor symptoms and get personalized cycle insights."
        keywords="period tracker, menstrual cycle calculator, period calendar, ovulation predictor, cycle tracker"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <CalendarCheck className="h-12 w-12 text-primary mr-4" />
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100">
                Period Tracker
              </h1>
            </div>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Track your menstrual cycle and predict future periods, ovulation, and symptoms
            </p>
          </div>

          {/* Tracker Form */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Log Your Current Cycle</CardTitle>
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
                      name="averageCycleLength"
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
                      name="averagePeriodLength"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Average Period Length (days)</FormLabel>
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

                  <FormField
                    control={form.control}
                    name="flow"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Current Flow Intensity</FormLabel>
                        <div className="grid grid-cols-3 gap-4">
                          {["light", "medium", "heavy"].map((intensity) => (
                            <Button
                              key={intensity}
                              type="button"
                              variant={field.value === intensity ? "default" : "outline"}
                              onClick={() => field.onChange(intensity)}
                              className="capitalize"
                            >
                              {intensity}
                            </Button>
                          ))}
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="symptoms"
                    render={() => (
                      <FormItem>
                        <FormLabel>Current Symptoms (select all that apply)</FormLabel>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                          {symptoms.map((symptom) => (
                            <FormField
                              key={symptom.id}
                              control={form.control}
                              name="symptoms"
                              render={({ field }) => {
                                return (
                                  <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                                    <FormControl>
                                      <Checkbox
                                        checked={field.value?.includes(symptom.id)}
                                        onCheckedChange={(checked) => {
                                          return checked
                                            ? field.onChange([...field.value, symptom.id])
                                            : field.onChange(
                                                field.value?.filter(
                                                  (value) => value !== symptom.id
                                                )
                                              )
                                        }}
                                      />
                                    </FormControl>
                                    <div className="space-y-1 leading-none">
                                      <FormLabel className="text-sm font-normal">
                                        {symptom.label}
                                      </FormLabel>
                                    </div>
                                  </FormItem>
                                )
                              }}
                            />
                          ))}
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="notes"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Additional Notes (optional)</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Any additional symptoms or observations..."
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button type="submit" className="w-full" size="lg">
                    Track & Predict Cycle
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
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-primary-100 dark:bg-primary-900 text-primary rounded-full mb-6">
                    <Heart className="h-10 w-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                    Day {result.cycleDay} of Cycle
                  </h3>
                  <p className="text-xl text-gray-600 dark:text-gray-400 mb-6">
                    {result.phase}
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-red-50 dark:bg-red-900 p-4 rounded-lg">
                      <h4 className="font-semibold text-red-800 dark:text-red-200 mb-2">Next Period</h4>
                      <p className="text-lg font-bold text-red-600 dark:text-red-400">
                        {formatDate(result.nextPeriod)}
                      </p>
                    </div>
                    <div className="bg-green-50 dark:bg-green-900 p-4 rounded-lg">
                      <h4 className="font-semibold text-green-800 dark:text-green-200 mb-2">Next Ovulation</h4>
                      <p className="text-lg font-bold text-green-600 dark:text-green-400">
                        {formatDate(result.nextOvulation)}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Cycle Overview */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Calendar className="h-6 w-6 text-primary mr-2" />
                    Current Cycle Overview
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="flex justify-between items-center p-3 bg-blue-50 dark:bg-blue-900 rounded-lg">
                        <span className="text-blue-800 dark:text-blue-200 font-medium">Fertile Window</span>
                        <span className="text-blue-600 dark:text-blue-400">
                          {formatDate(result.fertileWindow.start)} - {formatDate(result.fertileWindow.end)}
                        </span>
                      </div>
                      
                      <div className="flex justify-between items-center p-3 bg-purple-50 dark:bg-purple-900 rounded-lg">
                        <span className="text-purple-800 dark:text-purple-200 font-medium">PMS Window</span>
                        <span className="text-purple-600 dark:text-purple-400">
                          {formatDate(result.pmsWindow.start)} - {formatDate(result.pmsWindow.end)}
                        </span>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex justify-between items-center p-3 bg-yellow-50 dark:bg-yellow-900 rounded-lg">
                        <span className="text-yellow-800 dark:text-yellow-200 font-medium">Luteal Phase</span>
                        <span className="text-yellow-600 dark:text-yellow-400">
                          {formatDate(result.lutealPhase.start)} - {formatDate(result.lutealPhase.end)}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Predictions Calendar */}
              <Card>
                <CardHeader>
                  <CardTitle>Next 3 Months Predictions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {result.predictions.map((prediction, index) => (
                      <div key={index} className={`p-3 rounded-lg ${getEventColor(prediction.type)}`}>
                        <div className="flex justify-between items-center">
                          <span className="font-medium">{prediction.event}</span>
                          <span className="text-sm">{formatDate(prediction.date)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Personalized Recommendations */}
              <Card>
                <CardHeader>
                  <CardTitle>Personalized Recommendations</CardTitle>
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
                <CardTitle>Understanding Your Cycle</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <h4>The Four Phases:</h4>
                <ul>
                  <li><strong>Menstrual (Days 1-5):</strong> Period bleeding occurs</li>
                  <li><strong>Follicular (Days 1-13):</strong> Preparing for ovulation</li>
                  <li><strong>Ovulation (Day 14):</strong> Most fertile time</li>
                  <li><strong>Luteal (Days 15-28):</strong> After ovulation until next period</li>
                </ul>
                <p className="text-gray-600 dark:text-gray-400 mt-4">
                  Cycle length varies between women and can change due to stress, illness, or lifestyle factors.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>When to See a Doctor</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <h4>Consult your healthcare provider if you experience:</h4>
                <ul>
                  <li>Cycles shorter than 21 days or longer than 35 days</li>
                  <li>Missing periods for 3+ months (not pregnant)</li>
                  <li>Extremely heavy bleeding or severe pain</li>
                  <li>Bleeding between periods</li>
                  <li>Sudden changes in your cycle pattern</li>
                </ul>
                <div className="bg-blue-50 dark:bg-blue-900 border border-blue-200 dark:border-blue-700 rounded-lg p-4 mt-4">
                  <p className="text-sm text-blue-800 dark:text-blue-200 m-0">
                    <strong>Remember:</strong> Every woman's cycle is unique. Use this tracker as a guide and always consult healthcare professionals for concerns.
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
