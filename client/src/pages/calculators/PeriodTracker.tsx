import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import SEO from "@/components/SEO";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, Heart, TrendingUp, CheckCircle } from "lucide-react";
import AdSenseSlot from "@/components/AdSenseSlot";

const periodTrackerSchema = z.object({
  lastPeriodDate: z.string().min(1, "Last period date is required"),
  cycleLength: z.number().min(21).max(45),
  periodLength: z.number().min(2).max(10),
  symptoms: z.array(z.string()),
  flowIntensity: z.enum(["light", "medium", "heavy"]),
});

type PeriodTrackerFormData = z.infer<typeof periodTrackerSchema>;

interface PeriodResult {
  nextPeriod: Date;
  ovulationDate: Date;
  fertileWindow: { start: Date; end: Date };
  lutealPhase: { start: Date; end: Date };
  follicularPhase: { start: Date; end: Date };
  cycleDay: number;
  currentPhase: string;
  recommendations: string[];
  upcomingEvents: Array<{ date: Date; event: string; type: string }>;
}

const symptomOptions = [
  { id: "cramps", label: "Menstrual cramps" },
  { id: "bloating", label: "Bloating" },
  { id: "headache", label: "Headache" },
  { id: "mood-swings", label: "Mood swings" },
  { id: "acne", label: "Acne breakouts" },
  { id: "breast-tenderness", label: "Breast tenderness" },
  { id: "fatigue", label: "Fatigue" },
  { id: "back-pain", label: "Back pain" },
  { id: "nausea", label: "Nausea" },
  { id: "food-cravings", label: "Food cravings" },
];

export default function PeriodTracker() {
  const [result, setResult] = useState<PeriodResult | null>(null);

  const form = useForm<PeriodTrackerFormData>({
    resolver: zodResolver(periodTrackerSchema),
    defaultValues: {
      cycleLength: 28,
      periodLength: 5,
      symptoms: [],
      flowIntensity: "medium",
    },
  });

  const calculatePeriodCycle = (data: PeriodTrackerFormData) => {
    const lastPeriod = new Date(data.lastPeriodDate);
    const today = new Date();
    
    // Calculate cycle day
    const daysSinceLastPeriod = Math.floor((today.getTime() - lastPeriod.getTime()) / (1000 * 60 * 60 * 24));
    const cycleDay = (daysSinceLastPeriod % data.cycleLength) + 1;
    
    // Next period
    const nextPeriod = new Date(lastPeriod);
    nextPeriod.setDate(lastPeriod.getDate() + data.cycleLength);
    
    // Ovulation (typically 14 days before next period)
    const ovulationDate = new Date(nextPeriod);
    ovulationDate.setDate(nextPeriod.getDate() - 14);
    
    // Fertile window (5 days before ovulation to 1 day after)
    const fertileStart = new Date(ovulationDate);
    fertileStart.setDate(ovulationDate.getDate() - 5);
    const fertileEnd = new Date(ovulationDate);
    fertileEnd.setDate(ovulationDate.getDate() + 1);
    
    // Luteal phase (ovulation to next period)
    const lutealStart = new Date(ovulationDate);
    const lutealEnd = new Date(nextPeriod);
    lutealEnd.setDate(nextPeriod.getDate() - 1);
    
    // Follicular phase (period to ovulation)
    const follicularStart = new Date(lastPeriod);
    const follicularEnd = new Date(ovulationDate);
    follicularEnd.setDate(ovulationDate.getDate() - 1);
    
    // Determine current phase
    let currentPhase: string;
    if (cycleDay <= data.periodLength) {
      currentPhase = "Menstrual";
    } else if (cycleDay <= 14) {
      currentPhase = "Follicular";
    } else if (cycleDay >= 15 && cycleDay <= 16) {
      currentPhase = "Ovulation";
    } else {
      currentPhase = "Luteal";
    }
    
    // Generate recommendations based on current phase and symptoms
    const recommendations = generateRecommendations(currentPhase, data.symptoms, data.flowIntensity);
    
    // Upcoming events
    const upcomingEvents = [
      { date: ovulationDate, event: "Ovulation", type: "ovulation" },
      { date: fertileStart, event: "Fertile window starts", type: "fertile" },
      { date: fertileEnd, event: "Fertile window ends", type: "fertile" },
      { date: nextPeriod, event: "Next period", type: "period" },
    ].filter(event => event.date > today).sort((a, b) => a.date.getTime() - b.date.getTime());

    return {
      nextPeriod,
      ovulationDate,
      fertileWindow: { start: fertileStart, end: fertileEnd },
      lutealPhase: { start: lutealStart, end: lutealEnd },
      follicularPhase: { start: follicularStart, end: follicularEnd },
      cycleDay,
      currentPhase,
      recommendations,
      upcomingEvents: upcomingEvents.slice(0, 4),
    };
  };

  const generateRecommendations = (phase: string, symptoms: string[], flowIntensity: string): string[] => {
    const recommendations = [];
    
    // Phase-specific recommendations
    switch (phase) {
      case "Menstrual":
        recommendations.push(
          "Use heat therapy for cramps - heating pads or warm baths",
          "Stay hydrated and eat iron-rich foods",
          "Gentle exercise like walking or yoga can help with cramps"
        );
        if (flowIntensity === "heavy") {
          recommendations.push("Monitor for signs of excessive bleeding - consult doctor if concerned");
        }
        break;
      case "Follicular":
        recommendations.push(
          "Great time to start new fitness routines - energy levels are rising",
          "Focus on strength training and high-intensity workouts",
          "Plan important meetings or projects during this productive phase"
        );
        break;
      case "Ovulation":
        recommendations.push(
          "Peak fertility time - track basal body temperature if trying to conceive",
          "You may feel more social and confident during this phase",
          "Good time for important conversations or presentations"
        );
        break;
      case "Luteal":
        recommendations.push(
          "Focus on self-care and stress management",
          "Reduce caffeine and sugar to minimize PMS symptoms",
          "Gentle exercise like yoga or swimming works best"
        );
        break;
    }
    
    // Symptom-specific recommendations
    if (symptoms.includes("cramps")) {
      recommendations.push("Try magnesium supplements and anti-inflammatory foods");
    }
    if (symptoms.includes("bloating")) {
      recommendations.push("Reduce sodium intake and try herbal teas like peppermint");
    }
    if (symptoms.includes("mood-swings")) {
      recommendations.push("Practice mindfulness and ensure adequate sleep");
    }
    if (symptoms.includes("acne")) {
      recommendations.push("Maintain a consistent skincare routine and avoid touching your face");
    }
    
    recommendations.push(
      "Track symptoms daily for better pattern recognition",
      "Maintain a balanced diet rich in nutrients",
      "Stay consistent with sleep schedule throughout your cycle"
    );
    
    return recommendations.slice(0, 6);
  };

  const onSubmit = (data: PeriodTrackerFormData) => {
    const result = calculatePeriodCycle(data);
    setResult(result);
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'short',
      month: 'short', 
      day: 'numeric' 
    });
  };

  const getPhaseColor = (phase: string) => {
    switch (phase) {
      case "Menstrual": return "text-red-600 dark:text-red-400";
      case "Follicular": return "text-green-600 dark:text-green-400";
      case "Ovulation": return "text-purple-600 dark:text-purple-400";
      case "Luteal": return "text-orange-600 dark:text-orange-400";
      default: return "text-gray-600 dark:text-gray-400";
    }
  };

  return (
    <>
      <SEO
        title="Period Tracker - Menstrual Cycle Calendar & Symptoms"
        description="Track your menstrual cycle, predict your next period, and monitor symptoms. Comprehensive period tracking with ovulation and fertility predictions."
        keywords="period tracker, menstrual cycle tracker, period calendar, ovulation tracker, PMS symptoms"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <Calendar className="h-12 w-12 text-primary mr-4" />
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100">
                Period Tracker
              </h1>
            </div>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Track your menstrual cycle and understand your body's patterns
            </p>
          </div>

          {/* Calculator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Track Your Cycle</CardTitle>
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
                            max={new Date().toISOString().split('T')[0]}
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
                              min="21"
                              max="45"
                              {...field}
                              onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                            />
                          </FormControl>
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
                              min="2"
                              max="10"
                              {...field}
                              onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="flowIntensity"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Flow Intensity</FormLabel>
                        <FormControl>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="light">Light Flow</SelectItem>
                              <SelectItem value="medium">Medium Flow</SelectItem>
                              <SelectItem value="heavy">Heavy Flow</SelectItem>
                            </SelectContent>
                          </Select>
                        </FormControl>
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
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {symptomOptions.map((symptom) => (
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

                  <Button type="submit" className="w-full" size="lg">
                    Track My Cycle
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
                    <Calendar className="h-10 w-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                    Day {result.cycleDay} of your cycle
                  </h3>
                  <p className={`text-xl font-semibold mb-4 ${getPhaseColor(result.currentPhase)}`}>
                    {result.currentPhase} Phase
                  </p>
                  <p className="text-gray-600 dark:text-gray-400">
                    Next period expected: {formatDate(result.nextPeriod)}
                  </p>
                </CardContent>
              </Card>

              {/* Upcoming Events */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <TrendingUp className="h-6 w-6 text-blue-500 mr-2" />
                    Upcoming Events
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {result.upcomingEvents.map((event, index) => (
                      <div key={index} className={`flex justify-between items-center p-3 rounded-lg ${
                        event.type === 'period' ? 'bg-red-50 dark:bg-red-900' :
                        event.type === 'ovulation' ? 'bg-purple-50 dark:bg-purple-900' :
                        'bg-green-50 dark:bg-green-900'
                      }`}>
                        <span className="font-semibold text-gray-900 dark:text-gray-100">{event.event}</span>
                        <span className="text-gray-600 dark:text-gray-400">{formatDate(event.date)}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Cycle Phases */}
              <Card>
                <CardHeader>
                  <CardTitle>Your Cycle Phases</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 bg-red-50 dark:bg-red-900 rounded-lg">
                      <h4 className="font-semibold text-red-800 dark:text-red-200 mb-2">Menstrual Phase</h4>
                      <p className="text-sm text-red-700 dark:text-red-300">
                        {formatDate(result.follicularPhase.start)} - Day {result.periodLength || 5}
                      </p>
                    </div>
                    
                    <div className="p-4 bg-green-50 dark:bg-green-900 rounded-lg">
                      <h4 className="font-semibold text-green-800 dark:text-green-200 mb-2">Follicular Phase</h4>
                      <p className="text-sm text-green-700 dark:text-green-300">
                        {formatDate(result.follicularPhase.start)} - {formatDate(result.follicularPhase.end)}
                      </p>
                    </div>
                    
                    <div className="p-4 bg-purple-50 dark:bg-purple-900 rounded-lg">
                      <h4 className="font-semibold text-purple-800 dark:text-purple-200 mb-2">Ovulation</h4>
                      <p className="text-sm text-purple-700 dark:text-purple-300">
                        Around {formatDate(result.ovulationDate)}
                      </p>
                    </div>
                    
                    <div className="p-4 bg-orange-50 dark:bg-orange-900 rounded-lg">
                      <h4 className="font-semibold text-orange-800 dark:text-orange-200 mb-2">Luteal Phase</h4>
                      <p className="text-sm text-orange-700 dark:text-orange-300">
                        {formatDate(result.lutealPhase.start)} - {formatDate(result.lutealPhase.end)}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Fertile Window */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Heart className="h-6 w-6 text-pink-500 mr-2" />
                    Fertile Window
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-pink-50 dark:bg-pink-900 p-6 rounded-lg text-center">
                    <h4 className="text-lg font-semibold text-pink-800 dark:text-pink-200 mb-2">
                      Most Fertile Days
                    </h4>
                    <p className="text-pink-700 dark:text-pink-300">
                      {formatDate(result.fertileWindow.start)} - {formatDate(result.fertileWindow.end)}
                    </p>
                    <p className="text-sm text-pink-600 dark:text-pink-400 mt-2">
                      Highest chance of conception during this period
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Recommendations */}
              <Card>
                <CardHeader>
                  <CardTitle>Phase-Specific Recommendations</CardTitle>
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
                <h4>Menstrual Cycle Phases</h4>
                <ul>
                  <li><strong>Menstrual (Days 1-5):</strong> Shedding of uterine lining</li>
                  <li><strong>Follicular (Days 1-14):</strong> Egg development and estrogen rise</li>
                  <li><strong>Ovulation (Day 14):</strong> Egg release from ovary</li>
                  <li><strong>Luteal (Days 15-28):</strong> Progesterone dominance</li>
                </ul>
                <p className="text-gray-600 dark:text-gray-400 mt-4">
                  Understanding these phases helps you work with your body's natural rhythms.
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
                  <li>Periods lasting longer than 7 days</li>
                  <li>Cycles shorter than 21 or longer than 35 days</li>
                  <li>Severe pain that interferes with daily activities</li>
                  <li>Very heavy bleeding (changing pad/tampon every hour)</li>
                  <li>Missed periods for 3+ months</li>
                  <li>Bleeding between periods</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
