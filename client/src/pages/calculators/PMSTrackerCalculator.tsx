import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import SEO from "@/components/SEO";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AdSenseSlot from "@/components/AdSenseSlot";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Thermometer, Brain, Activity, Heart, TrendingUp } from "lucide-react";

const pmsTrackerSchema = z.object({
  lastPeriodDate: z.string().min(1, "Please select your last period date"),
  cycleLength: z.number().min(21).max(45),
  physicalSymptoms: z.array(z.string()),
  emotionalSymptoms: z.array(z.string()),
  severityLevel: z.enum(["mild", "moderate", "severe"]),
  symptomDuration: z.number().min(1).max(14),
});

type PMSTrackerFormData = z.infer<typeof pmsTrackerSchema>;

interface PMSResult {
  pmsPhase: {
    start: Date;
    end: Date;
    daysUntilPMS: number;
  };
  symptomAnalysis: {
    physicalCount: number;
    emotionalCount: number;
    totalScore: number;
    severityAssessment: string;
  };
  managementTips: {
    dietary: string[];
    lifestyle: string[];
    medical: string[];
  };
  trackingCalendar: {
    date: Date;
    phase: string;
    likelihood: "low" | "medium" | "high";
    recommendations: string[];
  }[];
  pmddRisk: {
    risk: "low" | "moderate" | "high";
    description: string;
    recommendations: string[];
  };
}

const physicalSymptomsOptions = [
  { id: "bloating", label: "Bloating" },
  { id: "breast_tenderness", label: "Breast tenderness" },
  { id: "headache", label: "Headache" },
  { id: "fatigue", label: "Fatigue" },
  { id: "cramping", label: "Cramping" },
  { id: "back_pain", label: "Back pain" },
  { id: "acne", label: "Acne breakouts" },
  { id: "food_cravings", label: "Food cravings" },
  { id: "weight_gain", label: "Water retention/weight gain" },
  { id: "joint_pain", label: "Joint or muscle pain" },
];

const emotionalSymptomsOptions = [
  { id: "mood_swings", label: "Mood swings" },
  { id: "irritability", label: "Irritability" },
  { id: "anxiety", label: "Anxiety" },
  { id: "depression", label: "Feeling sad or depressed" },
  { id: "crying", label: "Crying spells" },
  { id: "anger", label: "Anger or hostility" },
  { id: "concentration", label: "Difficulty concentrating" },
  { id: "social_withdrawal", label: "Social withdrawal" },
  { id: "sleep_changes", label: "Sleep changes" },
  { id: "low_energy", label: "Low energy or motivation" },
];

export default function PMSTrackerCalculator() {
  const [result, setResult] = useState<PMSResult | null>(null);

  const form = useForm<PMSTrackerFormData>({
    resolver: zodResolver(pmsTrackerSchema),
    defaultValues: {
      cycleLength: 28,
      physicalSymptoms: [],
      emotionalSymptoms: [],
      severityLevel: "moderate",
      symptomDuration: 5,
    },
  });

  const calculatePMS = (data: PMSTrackerFormData) => {
    const lastPeriod = new Date(data.lastPeriodDate);
    
    // Calculate next period and PMS phase
    const nextPeriod = new Date(lastPeriod);
    nextPeriod.setDate(lastPeriod.getDate() + data.cycleLength);
    
    // PMS typically starts 1-2 weeks before period
    const pmsStart = new Date(nextPeriod);
    pmsStart.setDate(nextPeriod.getDate() - 14);
    
    const pmsEnd = new Date(nextPeriod);
    pmsEnd.setDate(nextPeriod.getDate() - 1);
    
    // Calculate days until PMS
    const today = new Date();
    const daysUntilPMS = Math.ceil((pmsStart.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    
    // Analyze symptoms
    const physicalCount = data.physicalSymptoms.length;
    const emotionalCount = data.emotionalSymptoms.length;
    const totalSymptoms = physicalCount + emotionalCount;
    
    // Calculate severity score
    const severityMultiplier = {
      mild: 1,
      moderate: 2,
      severe: 3,
    };
    
    const totalScore = totalSymptoms * severityMultiplier[data.severityLevel] * (data.symptomDuration / 7);
    
    // Assess severity
    let severityAssessment = "";
    if (totalScore < 5) {
      severityAssessment = "Mild PMS symptoms";
    } else if (totalScore < 15) {
      severityAssessment = "Moderate PMS symptoms";
    } else {
      severityAssessment = "Severe PMS symptoms";
    }
    
    // PMDD risk assessment
    let pmddRisk: PMSResult["pmddRisk"];
    const severePsychological = emotionalCount >= 4;
    const severePhysical = physicalCount >= 5;
    const severeOverall = data.severityLevel === "severe" && totalSymptoms >= 8;
    
    if (severeOverall && severePsychological) {
      pmddRisk = {
        risk: "high",
        description: "Your symptoms suggest possible PMDD (Premenstrual Dysphoric Disorder)",
        recommendations: [
          "Consult with a healthcare provider for proper diagnosis",
          "Consider keeping a detailed symptom diary for 2-3 cycles",
          "Discuss treatment options including therapy and medication",
          "Look into cognitive behavioral therapy (CBT)"
        ]
      };
    } else if ((emotionalCount >= 3 && data.severityLevel !== "mild") || severePhysical) {
      pmddRisk = {
        risk: "moderate",
        description: "You may be experiencing moderate to severe PMS",
        recommendations: [
          "Track symptoms for several cycles to identify patterns",
          "Consider lifestyle modifications and stress management",
          "Consult healthcare provider if symptoms worsen",
          "Explore natural remedies and dietary changes"
        ]
      };
    } else {
      pmddRisk = {
        risk: "low",
        description: "Your symptoms appear to be within typical PMS range",
        recommendations: [
          "Continue monitoring symptoms",
          "Maintain healthy lifestyle habits",
          "Use natural management techniques",
          "Seek help if symptoms become more severe"
        ]
      };
    }
    
    // Generate management tips
    const managementTips = {
      dietary: [
        "Reduce caffeine and alcohol intake",
        "Limit salt to reduce bloating",
        "Increase calcium and magnesium intake",
        "Eat complex carbohydrates for stable blood sugar",
        "Stay hydrated with plenty of water",
        "Consider omega-3 supplements"
      ],
      lifestyle: [
        "Regular exercise to boost mood and reduce symptoms",
        "Practice stress reduction techniques like meditation",
        "Maintain consistent sleep schedule",
        "Try relaxation techniques like yoga or deep breathing",
        "Limit stressful activities during PMS week",
        "Plan easier days around expected PMS period"
      ],
      medical: [
        "Consider hormonal birth control for severe symptoms",
        "Discuss anti-inflammatory medications with doctor",
        "Explore antidepressants for severe mood symptoms",
        "Look into hormone therapy options",
        "Consider cognitive behavioral therapy",
        "Ask about prescription pain management options"
      ]
    };
    
    // Create tracking calendar
    const trackingCalendar = [];
    const currentCycleStart = new Date(lastPeriod);
    
    for (let i = 0; i < data.cycleLength; i++) {
      const date = new Date(currentCycleStart);
      date.setDate(currentCycleStart.getDate() + i);
      
      let phase = "";
      let likelihood: "low" | "medium" | "high" = "low";
      let recommendations: string[] = [];
      
      const dayInCycle = i + 1;
      
      if (dayInCycle <= 7) {
        phase = "Menstrual/Post-menstrual";
        likelihood = "low";
        recommendations = ["Focus on iron-rich foods", "Gentle exercise", "Rest as needed"];
      } else if (dayInCycle <= 14) {
        phase = "Follicular phase";
        likelihood = "low";
        recommendations = ["Good time for challenging tasks", "Energy levels rising", "Plan important activities"];
      } else if (dayInCycle <= 21) {
        phase = "Pre-PMS";
        likelihood = "medium";
        recommendations = ["Start stress management", "Monitor mood changes", "Prepare for PMS week"];
      } else {
        phase = "PMS likely";
        likelihood = "high";
        recommendations = ["Extra self-care", "Avoid major decisions", "Use coping strategies"];
      }
      
      trackingCalendar.push({
        date,
        phase,
        likelihood,
        recommendations,
      });
    }

    setResult({
      pmsPhase: {
        start: pmsStart,
        end: pmsEnd,
        daysUntilPMS,
      },
      symptomAnalysis: {
        physicalCount,
        emotionalCount,
        totalScore: Math.round(totalScore * 10) / 10,
        severityAssessment,
      },
      managementTips,
      trackingCalendar,
      pmddRisk,
    });
  };

  const onSubmit = (data: PMSTrackerFormData) => {
    calculatePMS(data);
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <>
      <SEO
        title="PMS Symptoms Tracker - Premenstrual Syndrome Calculator"
        description="Track and analyze your PMS symptoms with our comprehensive tracker. Get personalized management tips and assess your risk for PMDD."
        keywords="PMS tracker, premenstrual syndrome, PMDD calculator, period symptoms, menstrual symptoms tracker"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Header />
        
        <main className="py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Header */}
            <div className="text-center mb-12">
              <div className="flex items-center justify-center mb-4">
                <Thermometer className="h-12 w-12 text-primary mr-4" />
                <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100">
                  PMS Symptoms Tracker
                </h1>
              </div>
              <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                Track and analyze your premenstrual symptoms to better understand your cycle and get personalized management strategies.
              </p>
            </div>

            {/* Calculator */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Track Your PMS Symptoms</CardTitle>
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
                                {...field}
                                onChange={(e) => field.onChange(parseInt(e.target.value) || 28)}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    {/* Physical Symptoms */}
                    <FormField
                      control={form.control}
                      name="physicalSymptoms"
                      render={() => (
                        <FormItem>
                          <FormLabel>Physical Symptoms (Select all that apply)</FormLabel>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {physicalSymptomsOptions.map((symptom) => (
                              <FormField
                                key={symptom.id}
                                control={form.control}
                                name="physicalSymptoms"
                                render={({ field }) => (
                                  <FormItem className="flex items-center space-x-3">
                                    <FormControl>
                                      <Checkbox
                                        checked={field.value?.includes(symptom.id)}
                                        onCheckedChange={(checked) => {
                                          const value = field.value || [];
                                          if (checked) {
                                            field.onChange([...value, symptom.id]);
                                          } else {
                                            field.onChange(value.filter((item) => item !== symptom.id));
                                          }
                                        }}
                                      />
                                    </FormControl>
                                    <FormLabel className="text-sm font-normal">
                                      {symptom.label}
                                    </FormLabel>
                                  </FormItem>
                                )}
                              />
                            ))}
                          </div>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Emotional Symptoms */}
                    <FormField
                      control={form.control}
                      name="emotionalSymptoms"
                      render={() => (
                        <FormItem>
                          <FormLabel>Emotional/Mental Symptoms (Select all that apply)</FormLabel>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {emotionalSymptomsOptions.map((symptom) => (
                              <FormField
                                key={symptom.id}
                                control={form.control}
                                name="emotionalSymptoms"
                                render={({ field }) => (
                                  <FormItem className="flex items-center space-x-3">
                                    <FormControl>
                                      <Checkbox
                                        checked={field.value?.includes(symptom.id)}
                                        onCheckedChange={(checked) => {
                                          const value = field.value || [];
                                          if (checked) {
                                            field.onChange([...value, symptom.id]);
                                          } else {
                                            field.onChange(value.filter((item) => item !== symptom.id));
                                          }
                                        }}
                                      />
                                    </FormControl>
                                    <FormLabel className="text-sm font-normal">
                                      {symptom.label}
                                    </FormLabel>
                                  </FormItem>
                                )}
                              />
                            ))}
                          </div>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="severityLevel"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Overall Symptom Severity</FormLabel>
                            <FormControl>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <SelectTrigger>
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="mild">Mild - Noticeable but manageable</SelectItem>
                                  <SelectItem value="moderate">Moderate - Interferes with daily activities</SelectItem>
                                  <SelectItem value="severe">Severe - Significantly impacts life</SelectItem>
                                </SelectContent>
                              </Select>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="symptomDuration"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Symptom Duration (days before period)</FormLabel>
                            <FormControl>
                              <Input
                                type="number"
                                placeholder="5"
                                {...field}
                                onChange={(e) => field.onChange(parseInt(e.target.value) || 5)}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <Button type="submit" className="w-full" size="lg">
                      Analyze PMS Symptoms
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>

            {/* Ad Space */}
            <AdSenseSlot slot="results" className="mb-8" />

            {/* Results */}
            {result && (
              <div className="space-y-6">
                {/* Symptom Analysis */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Card>
                    <CardContent className="p-6 text-center">
                      <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 rounded-full mb-4">
                        <Activity className="h-8 w-8" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                        Physical Symptoms
                      </h3>
                      <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                        {result.symptomAnalysis.physicalCount}
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6 text-center">
                      <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-400 rounded-full mb-4">
                        <Brain className="h-8 w-8" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                        Emotional Symptoms
                      </h3>
                      <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">
                        {result.symptomAnalysis.emotionalCount}
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6 text-center">
                      <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 dark:bg-orange-900 text-orange-600 dark:text-orange-400 rounded-full mb-4">
                        <TrendingUp className="h-8 w-8" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                        Severity Score
                      </h3>
                      <p className="text-3xl font-bold text-orange-600 dark:text-orange-400">
                        {result.symptomAnalysis.totalScore}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {result.symptomAnalysis.severityAssessment}
                      </p>
                    </CardContent>
                  </Card>
                </div>

                {/* PMS Phase Info */}
                <Card>
                  <CardHeader>
                    <CardTitle>Next PMS Phase</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-pink-50 dark:bg-pink-900 p-6 rounded-lg">
                      <h3 className="font-semibold text-pink-800 dark:text-pink-200 mb-2">
                        Expected PMS Window
                      </h3>
                      <p className="text-pink-700 dark:text-pink-300 mb-2">
                        {formatDate(result.pmsPhase.start)} - {formatDate(result.pmsPhase.end)}
                      </p>
                      <p className="text-pink-600 dark:text-pink-400">
                        {result.pmsPhase.daysUntilPMS > 0 
                          ? `${result.pmsPhase.daysUntilPMS} days until PMS symptoms may begin`
                          : "PMS symptoms may be occurring now"
                        }
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* PMDD Risk Assessment */}
                <Card>
                  <CardHeader>
                    <CardTitle className={`${
                      result.pmddRisk.risk === "high" 
                        ? "text-red-600 dark:text-red-400"
                        : result.pmddRisk.risk === "moderate"
                          ? "text-orange-600 dark:text-orange-400"
                          : "text-green-600 dark:text-green-400"
                    }`}>
                      PMDD Risk Assessment: {result.pmddRisk.risk.toUpperCase()} RISK
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className={`p-4 rounded-lg border ${
                      result.pmddRisk.risk === "high" 
                        ? "bg-red-50 dark:bg-red-900 border-red-200 dark:border-red-700"
                        : result.pmddRisk.risk === "moderate"
                          ? "bg-orange-50 dark:bg-orange-900 border-orange-200 dark:border-orange-700"
                          : "bg-green-50 dark:bg-green-900 border-green-200 dark:border-green-700"
                    }`}>
                      <p className={`mb-4 ${
                        result.pmddRisk.risk === "high" 
                          ? "text-red-800 dark:text-red-200"
                          : result.pmddRisk.risk === "moderate"
                            ? "text-orange-800 dark:text-orange-200"
                            : "text-green-800 dark:text-green-200"
                      }`}>
                        {result.pmddRisk.description}
                      </p>
                      <ul className="space-y-2">
                        {result.pmddRisk.recommendations.map((rec, index) => (
                          <li key={index} className="flex items-start">
                            <div className={`flex-shrink-0 w-2 h-2 rounded-full mt-2 mr-3 ${
                              result.pmddRisk.risk === "high" 
                                ? "bg-red-500"
                                : result.pmddRisk.risk === "moderate"
                                  ? "bg-orange-500"
                                  : "bg-green-500"
                            }`}></div>
                            <span className={`text-sm ${
                              result.pmddRisk.risk === "high" 
                                ? "text-red-700 dark:text-red-300"
                                : result.pmddRisk.risk === "moderate"
                                  ? "text-orange-700 dark:text-orange-300"
                                  : "text-green-700 dark:text-green-300"
                            }`}>
                              {rec}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>

                {/* Management Tips */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Heart className="h-6 w-6 text-red-500 mr-2" />
                        Dietary Tips
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {result.managementTips.dietary.slice(0, 4).map((tip, index) => (
                          <li key={index} className="flex items-start">
                            <div className="flex-shrink-0 w-2 h-2 bg-red-500 rounded-full mt-2 mr-3"></div>
                            <span className="text-gray-600 dark:text-gray-400 text-sm">{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Activity className="h-6 w-6 text-blue-500 mr-2" />
                        Lifestyle Changes
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {result.managementTips.lifestyle.slice(0, 4).map((tip, index) => (
                          <li key={index} className="flex items-start">
                            <div className="flex-shrink-0 w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3"></div>
                            <span className="text-gray-600 dark:text-gray-400 text-sm">{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Thermometer className="h-6 w-6 text-purple-500 mr-2" />
                        Medical Options
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {result.managementTips.medical.slice(0, 4).map((tip, index) => (
                          <li key={index} className="flex items-start">
                            <div className="flex-shrink-0 w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3"></div>
                            <span className="text-gray-600 dark:text-gray-400 text-sm">{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </div>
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
                  <p>Premenstrual Syndrome (PMS) affects up to 85% of menstruating women. Symptoms typically occur 1-2 weeks before menstruation and resolve when bleeding begins.</p>
                  
                  <h4>Common Symptoms</h4>
                  <ul>
                    <li><strong>Physical:</strong> Bloating, breast tenderness, headaches, fatigue</li>
                    <li><strong>Emotional:</strong> Mood swings, irritability, anxiety, depression</li>
                    <li><strong>Behavioral:</strong> Food cravings, sleep changes, social withdrawal</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>PMS vs. PMDD</CardTitle>
                </CardHeader>
                <CardContent className="prose dark:prose-invert max-w-none">
                  <h4>PMDD (Premenstrual Dysphoric Disorder)</h4>
                  <p>PMDD is a severe form of PMS affecting 3-8% of women. It involves severe mood symptoms that significantly impair daily functioning.</p>
                  
                  <h4>Key Differences</h4>
                  <ul>
                    <li><strong>PMS:</strong> Mild to moderate symptoms</li>
                    <li><strong>PMDD:</strong> Severe symptoms affecting work, relationships, daily life</li>
                    <li><strong>PMDD:</strong> Requires professional diagnosis and treatment</li>
                    <li><strong>PMDD:</strong> May benefit from medication and therapy</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}
