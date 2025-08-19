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
import { Slider } from "@/components/ui/slider";
import { Moon, Brain, Activity, CheckCircle, TrendingUp } from "lucide-react";
import AdSenseSlot from "@/components/AdSenseSlot";

const pmsTrackerSchema = z.object({
  lastPeriodDate: z.string().min(1, "Last period date is required"),
  cycleLength: z.number().min(21).max(45),
  symptoms: z.array(z.string()),
  physicalSymptoms: z.record(z.number().min(0).max(10)),
  emotionalSymptoms: z.record(z.number().min(0).max(10)),
  severityLevel: z.enum(["mild", "moderate", "severe"]),
  impactOnLife: z.number().min(0).max(10),
});

type PMSTrackerFormData = z.infer<typeof pmsTrackerSchema>;

interface PMSResult {
  pmsPhase: string;
  daysUntilPMS: number;
  daysUntilPeriod: number;
  symptomSeverityScore: number;
  overallImpactScore: number;
  topSymptoms: Array<{ symptom: string; severity: number; category: string }>;
  recommendations: string[];
  lutealPhaseLength: number;
  pmsPattern: string;
  upcomingSymptoms: Array<{ date: Date; phase: string; expectedSymptoms: string[] }>;
}

const physicalSymptoms = [
  { id: "bloating", label: "Bloating" },
  { id: "breast-tenderness", label: "Breast tenderness" },
  { id: "headache", label: "Headache/Migraine" },
  { id: "cramps", label: "Abdominal cramps" },
  { id: "back-pain", label: "Back pain" },
  { id: "fatigue", label: "Fatigue" },
  { id: "joint-pain", label: "Joint/muscle pain" },
  { id: "acne", label: "Acne breakouts" },
  { id: "weight-gain", label: "Water retention/weight gain" },
  { id: "food-cravings", label: "Food cravings" },
];

const emotionalSymptoms = [
  { id: "mood-swings", label: "Mood swings" },
  { id: "irritability", label: "Irritability" },
  { id: "anxiety", label: "Anxiety" },
  { id: "depression", label: "Depression/sadness" },
  { id: "crying", label: "Increased crying" },
  { id: "anger", label: "Anger/hostility" },
  { id: "confusion", label: "Confusion/forgetfulness" },
  { id: "social-withdrawal", label: "Social withdrawal" },
  { id: "low-self-esteem", label: "Low self-esteem" },
  { id: "concentration", label: "Difficulty concentrating" },
];

export default function PMSTracker() {
  const [result, setResult] = useState<PMSResult | null>(null);

  const form = useForm<PMSTrackerFormData>({
    resolver: zodResolver(pmsTrackerSchema),
    defaultValues: {
      cycleLength: 28,
      symptoms: [],
      physicalSymptoms: {},
      emotionalSymptoms: {},
      severityLevel: "moderate",
      impactOnLife: 5,
    },
  });

  const calculatePMSPattern = (data: PMSTrackerFormData) => {
    const lastPeriod = new Date(data.lastPeriodDate);
    const today = new Date();
    
    // Calculate cycle position
    const daysSinceLastPeriod = Math.floor((today.getTime() - lastPeriod.getTime()) / (1000 * 60 * 60 * 24));
    const cycleDay = (daysSinceLastPeriod % data.cycleLength) + 1;
    
    // Determine luteal phase length (typically 10-16 days)
    const lutealPhaseLength = 14; // Standard assumption
    const ovulationDay = data.cycleLength - lutealPhaseLength;
    
    // Calculate days until next period and PMS phase
    const daysUntilPeriod = data.cycleLength - cycleDay + 1;
    const pmsStartDay = data.cycleLength - 10; // PMS typically starts 3-10 days before period
    const daysUntilPMS = Math.max(0, pmsStartDay - cycleDay);
    
    // Determine current phase
    let pmsPhase: string;
    if (cycleDay <= 5) {
      pmsPhase = "Menstrual Phase";
    } else if (cycleDay <= ovulationDay) {
      pmsPhase = "Follicular Phase";
    } else if (cycleDay > pmsStartDay) {
      pmsPhase = "PMS Phase";
    } else {
      pmsPhase = "Early Luteal Phase";
    }
    
    // Calculate symptom severity scores
    const physicalScores = Object.values(data.physicalSymptoms);
    const emotionalScores = Object.values(data.emotionalSymptoms);
    const allScores = [...physicalScores, ...emotionalScores];
    
    const symptomSeverityScore = allScores.length > 0 
      ? Math.round(allScores.reduce((sum, score) => sum + score, 0) / allScores.length)
      : 0;
    
    // Calculate overall impact
    const overallImpactScore = Math.round((symptomSeverityScore + data.impactOnLife) / 2);
    
    // Identify top symptoms
    const topSymptoms = [];
    
    // Add physical symptoms
    Object.entries(data.physicalSymptoms).forEach(([symptomId, severity]) => {
      const symptom = physicalSymptoms.find(s => s.id === symptomId);
      if (symptom && severity > 0) {
        topSymptoms.push({
          symptom: symptom.label,
          severity,
          category: 'Physical'
        });
      }
    });
    
    // Add emotional symptoms
    Object.entries(data.emotionalSymptoms).forEach(([symptomId, severity]) => {
      const symptom = emotionalSymptoms.find(s => s.id === symptomId);
      if (symptom && severity > 0) {
        topSymptoms.push({
          symptom: symptom.label,
          severity,
          category: 'Emotional'
        });
      }
    });
    
    // Sort by severity and take top 5
    topSymptoms.sort((a, b) => b.severity - a.severity);
    
    // Determine PMS pattern
    let pmsPattern: string;
    if (overallImpactScore >= 7) {
      pmsPattern = "Severe PMS";
    } else if (overallImpactScore >= 4) {
      pmsPattern = "Moderate PMS";
    } else {
      pmsPattern = "Mild PMS";
    }
    
    // Generate upcoming symptoms prediction
    const upcomingSymptoms = generateUpcomingSymptoms(lastPeriod, data, cycleDay);
    
    // Generate recommendations
    const recommendations = generatePMSRecommendations(data, pmsPhase, overallImpactScore, topSymptoms);
    
    return {
      pmsPhase,
      daysUntilPMS,
      daysUntilPeriod,
      symptomSeverityScore,
      overallImpactScore,
      topSymptoms: topSymptoms.slice(0, 5),
      recommendations,
      lutealPhaseLength,
      pmsPattern,
      upcomingSymptoms,
    };
  };

  const generateUpcomingSymptoms = (lastPeriod: Date, data: PMSTrackerFormData, cycleDay: number) => {
    const upcomingSymptoms = [];
    const pmsStartDay = data.cycleLength - 10;
    
    // PMS phase prediction
    if (cycleDay < pmsStartDay) {
      const pmsDate = new Date(lastPeriod);
      pmsDate.setDate(lastPeriod.getDate() + pmsStartDay - 1);
      
      upcomingSymptoms.push({
        date: pmsDate,
        phase: "PMS Phase Start",
        expectedSymptoms: ["Mood changes may begin", "Physical symptoms may appear", "Energy levels may decrease"]
      });
    }
    
    // Peak PMS prediction
    const peakPMSDay = data.cycleLength - 3;
    if (cycleDay < peakPMSDay) {
      const peakDate = new Date(lastPeriod);
      peakDate.setDate(lastPeriod.getDate() + peakPMSDay - 1);
      
      upcomingSymptoms.push({
        date: peakDate,
        phase: "Peak PMS",
        expectedSymptoms: ["Symptoms likely at their strongest", "Consider self-care strategies", "Avoid major decisions if possible"]
      });
    }
    
    // Next period
    const nextPeriodDate = new Date(lastPeriod);
    nextPeriodDate.setDate(lastPeriod.getDate() + data.cycleLength);
    
    upcomingSymptoms.push({
      date: nextPeriodDate,
      phase: "Next Period",
      expectedSymptoms: ["PMS symptoms should begin to resolve", "Prepare for menstrual symptoms", "Energy levels may start to improve"]
    });
    
    return upcomingSymptoms.filter(item => item.date > new Date());
  };

  const generatePMSRecommendations = (data: PMSTrackerFormData, phase: string, impactScore: number, topSymptoms: any[]): string[] => {
    const recommendations = [];
    
    // Phase-specific recommendations
    if (phase === "PMS Phase") {
      recommendations.push(
        "Practice extra self-care during this challenging time",
        "Consider gentle exercise like yoga or walking",
        "Prioritize sleep and stress management"
      );
    } else if (phase === "Follicular Phase") {
      recommendations.push(
        "Great time to plan ahead for upcoming PMS symptoms",
        "Focus on building healthy habits during this stable period",
        "Consider tracking additional symptoms for better insights"
      );
    }
    
    // Severity-based recommendations
    if (impactScore >= 7) {
      recommendations.push(
        "Your symptoms significantly impact daily life - consider consulting a healthcare provider",
        "You may benefit from medical evaluation for PMDD or severe PMS",
        "Explore prescription treatment options with your doctor"
      );
    } else if (impactScore >= 4) {
      recommendations.push(
        "Moderate symptoms can often be managed with lifestyle changes",
        "Consider supplements like magnesium, B6, or calcium",
        "Track patterns to identify triggers and effective treatments"
      );
    }
    
    // Symptom-specific recommendations
    const hasEmotionalSymptoms = topSymptoms.some(s => s.category === 'Emotional');
    const hasPhysicalSymptoms = topSymptoms.some(s => s.category === 'Physical');
    
    if (hasEmotionalSymptoms) {
      recommendations.push(
        "Practice mindfulness and stress-reduction techniques",
        "Consider cognitive behavioral therapy strategies",
        "Maintain stable blood sugar with regular, balanced meals"
      );
    }
    
    if (hasPhysicalSymptoms) {
      recommendations.push(
        "Try anti-inflammatory foods and reduce sodium intake",
        "Regular exercise can help reduce physical symptoms",
        "Consider heat therapy for cramps and muscle tension"
      );
    }
    
    // General recommendations
    recommendations.push(
      "Keep a detailed symptom diary for several cycles",
      "Maintain consistent sleep schedule throughout your cycle",
      "Consider joining a PMS support group or online community",
      "Communicate with family/friends about your symptom patterns"
    );
    
    return recommendations.slice(0, 8);
  };

  const onSubmit = (data: PMSTrackerFormData) => {
    const result = calculatePMSPattern(data);
    setResult(result);
  };

  const getSeverityColor = (severity: number) => {
    if (severity >= 7) return "text-red-600 dark:text-red-400";
    if (severity >= 4) return "text-orange-600 dark:text-orange-400";
    return "text-green-600 dark:text-green-400";
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'short',
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <>
      <SEO
        title="PMS Symptoms Tracker - Track Premenstrual Syndrome Patterns"
        description="Track and analyze your PMS symptoms. Monitor patterns, severity, and get personalized recommendations for managing premenstrual syndrome."
        keywords="PMS tracker, premenstrual syndrome tracker, PMS symptoms, menstrual symptoms, period symptoms tracker"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <Moon className="h-12 w-12 text-primary mr-4" />
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100">
                PMS Symptoms Tracker
              </h1>
            </div>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Track and understand your premenstrual syndrome patterns
            </p>
          </div>

          {/* Calculator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Track Your PMS Symptoms</CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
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
                              max={new Date().toISOString().split('T')[0]}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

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
                  </div>

                  <FormField
                    control={form.control}
                    name="severityLevel"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Overall PMS Severity</FormLabel>
                        <FormControl>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="mild">Mild - Symptoms are noticeable but manageable</SelectItem>
                              <SelectItem value="moderate">Moderate - Symptoms affect daily activities</SelectItem>
                              <SelectItem value="severe">Severe - Symptoms significantly impact life</SelectItem>
                            </SelectContent>
                          </Select>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="impactOnLife"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Impact on Daily Life (0 = No impact, 10 = Severely disabling)</FormLabel>
                        <FormControl>
                          <div className="px-4">
                            <Slider
                              min={0}
                              max={10}
                              step={1}
                              value={[field.value]}
                              onValueChange={(value) => field.onChange(value[0])}
                              className="w-full"
                            />
                            <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400 mt-1">
                              <span>No impact</span>
                              <span className="font-semibold">{field.value}</span>
                              <span>Severely disabling</span>
                            </div>
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Physical Symptoms */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
                      <Activity className="h-5 w-5 mr-2" />
                      Physical Symptoms (Rate severity 0-10)
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {physicalSymptoms.map((symptom) => (
                        <FormField
                          key={symptom.id}
                          control={form.control}
                          name={`physicalSymptoms.${symptom.id}`}
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-sm">{symptom.label}</FormLabel>
                              <FormControl>
                                <div className="px-2">
                                  <Slider
                                    min={0}
                                    max={10}
                                    step={1}
                                    value={[field.value || 0]}
                                    onValueChange={(value) => field.onChange(value[0])}
                                    className="w-full"
                                  />
                                  <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
                                    <span>None</span>
                                    <span className="font-semibold">{field.value || 0}</span>
                                    <span>Severe</span>
                                  </div>
                                </div>
                              </FormControl>
                            </FormItem>
                          )}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Emotional Symptoms */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
                      <Brain className="h-5 w-5 mr-2" />
                      Emotional/Mental Symptoms (Rate severity 0-10)
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {emotionalSymptoms.map((symptom) => (
                        <FormField
                          key={symptom.id}
                          control={form.control}
                          name={`emotionalSymptoms.${symptom.id}`}
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-sm">{symptom.label}</FormLabel>
                              <FormControl>
                                <div className="px-2">
                                  <Slider
                                    min={0}
                                    max={10}
                                    step={1}
                                    value={[field.value || 0]}
                                    onValueChange={(value) => field.onChange(value[0])}
                                    className="w-full"
                                  />
                                  <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
                                    <span>None</span>
                                    <span className="font-semibold">{field.value || 0}</span>
                                    <span>Severe</span>
                                  </div>
                                </div>
                              </FormControl>
                            </FormItem>
                          )}
                        />
                      ))}
                    </div>
                  </div>

                  <Button type="submit" className="w-full" size="lg">
                    Analyze PMS Patterns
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
                <CardContent className="p-8">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center">
                      <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 dark:bg-primary-900 text-primary rounded-full mb-4">
                        <Moon className="h-8 w-8" />
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-2">
                        Current Phase
                      </h3>
                      <p className="text-primary font-semibold">
                        {result.pmsPhase}
                      </p>
                    </div>

                    <div className="text-center">
                      <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 ${
                        result.overallImpactScore >= 7 ? 'bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-400' :
                        result.overallImpactScore >= 4 ? 'bg-orange-100 dark:bg-orange-900 text-orange-600 dark:text-orange-400' :
                        'bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400'
                      }`}>
                        <TrendingUp className="h-8 w-8" />
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-2">
                        Impact Score
                      </h3>
                      <p className={`font-semibold ${getSeverityColor(result.overallImpactScore)}`}>
                        {result.overallImpactScore}/10
                      </p>
                    </div>

                    <div className="text-center">
                      <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 rounded-full mb-4">
                        <Brain className="h-8 w-8" />
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-2">
                        PMS Pattern
                      </h3>
                      <p className="text-blue-600 dark:text-blue-400 font-semibold">
                        {result.pmsPattern}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Timeline */}
              <Card>
                <CardHeader>
                  <CardTitle>PMS Timeline</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 bg-orange-50 dark:bg-orange-900 rounded-lg">
                      <h4 className="font-semibold text-orange-800 dark:text-orange-200 mb-2">Days until PMS phase</h4>
                      <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">
                        {result.daysUntilPMS} days
                      </p>
                    </div>
                    <div className="p-4 bg-red-50 dark:bg-red-900 rounded-lg">
                      <h4 className="font-semibold text-red-800 dark:text-red-200 mb-2">Days until next period</h4>
                      <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                        {result.daysUntilPeriod} days
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Top Symptoms */}
              {result.topSymptoms.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle>Your Most Significant Symptoms</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {result.topSymptoms.map((symptom, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                          <div className="flex items-center">
                            <span className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold text-white mr-3 ${
                              symptom.category === 'Physical' ? 'bg-blue-500' : 'bg-purple-500'
                            }`}>
                              {index + 1}
                            </span>
                            <div>
                              <p className="font-semibold text-gray-900 dark:text-gray-100">{symptom.symptom}</p>
                              <p className="text-sm text-gray-600 dark:text-gray-400">{symptom.category}</p>
                            </div>
                          </div>
                          <div className={`font-bold text-lg ${getSeverityColor(symptom.severity)}`}>
                            {symptom.severity}/10
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Upcoming Predictions */}
              <Card>
                <CardHeader>
                  <CardTitle>Upcoming PMS Timeline</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {result.upcomingSymptoms.map((prediction, index) => (
                      <div key={index} className="border-l-4 border-primary pl-4">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-semibold text-gray-900 dark:text-gray-100">{prediction.phase}</h4>
                          <span className="text-sm text-gray-600 dark:text-gray-400">{formatDate(prediction.date)}</span>
                        </div>
                        <ul className="text-sm text-gray-600 dark:text-gray-400">
                          {prediction.expectedSymptoms.map((symptom, idx) => (
                            <li key={idx} className="flex items-start">
                              <span className="mr-2">•</span>
                              <span>{symptom}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recommendations */}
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
                <CardTitle>Understanding PMS</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <h4>What is PMS?</h4>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Premenstrual Syndrome (PMS) refers to physical and emotional symptoms that occur 1-2 weeks before menstruation. 
                  These symptoms typically resolve once menstruation begins.
                </p>
                <h4>Common PMS Symptoms:</h4>
                <ul>
                  <li>Mood changes and irritability</li>
                  <li>Bloating and water retention</li>
                  <li>Breast tenderness</li>
                  <li>Food cravings</li>
                  <li>Fatigue and sleep changes</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>When to Seek Help</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <h4>Consider consulting a healthcare provider if:</h4>
                <ul>
                  <li>Symptoms severely interfere with daily activities</li>
                  <li>You experience thoughts of self-harm</li>
                  <li>Symptoms don't improve with self-care measures</li>
                  <li>You suspect PMDD (Premenstrual Dysphoric Disorder)</li>
                </ul>
                <div className="bg-yellow-50 dark:bg-yellow-900 border border-yellow-200 dark:border-yellow-700 rounded-lg p-4 mt-4">
                  <p className="text-sm text-yellow-800 dark:text-yellow-200 m-0">
                    <strong>Note:</strong> If you scored 8+ on impact, consider discussing treatment options with your healthcare provider.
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
