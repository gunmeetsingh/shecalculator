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
import { Heart, AlertCircle, CheckCircle, TrendingUp } from "lucide-react";
import AdSenseSlot from "@/components/AdSenseSlot";

const pmsSchema = z.object({
  lastPeriodDate: z.string().min(1, "Last period date is required"),
  cycleLength: z.number().min(21).max(40),
  symptoms: z.array(z.string()),
  severityRatings: z.record(z.number().min(1).max(5)),
  age: z.number().min(15).max(55),
  lifestyle: z.object({
    exerciseFrequency: z.enum(["none", "occasional", "regular", "daily"]),
    stressLevel: z.enum(["low", "moderate", "high", "very-high"]),
    sleepQuality: z.enum(["poor", "fair", "good", "excellent"]),
    diet: z.enum(["poor", "average", "good", "excellent"]),
  }),
});

type PMSFormData = z.infer<typeof pmsSchema>;

interface PMSResult {
  severity: "mild" | "moderate" | "severe";
  totalScore: number;
  categoryScores: {
    physical: number;
    emotional: number;
    behavioral: number;
  };
  riskFactors: string[];
  recommendations: string[];
  nextPMSWindow: { start: Date; end: Date };
  needsMedicalAttention: boolean;
}

const pmsSymptoms = [
  // Physical symptoms
  { id: "bloating", label: "Bloating", category: "physical" },
  { id: "breast_tenderness", label: "Breast tenderness", category: "physical" },
  { id: "headaches", label: "Headaches", category: "physical" },
  { id: "cramps", label: "Abdominal cramps", category: "physical" },
  { id: "back_pain", label: "Back pain", category: "physical" },
  { id: "joint_pain", label: "Joint or muscle pain", category: "physical" },
  { id: "fatigue", label: "Fatigue", category: "physical" },
  { id: "nausea", label: "Nausea", category: "physical" },
  { id: "acne", label: "Acne breakouts", category: "physical" },
  
  // Emotional symptoms
  { id: "mood_swings", label: "Mood swings", category: "emotional" },
  { id: "irritability", label: "Irritability", category: "emotional" },
  { id: "anxiety", label: "Anxiety", category: "emotional" },
  { id: "depression", label: "Feelings of sadness/depression", category: "emotional" },
  { id: "emotional_sensitivity", label: "Emotional sensitivity", category: "emotional" },
  { id: "crying_spells", label: "Crying spells", category: "emotional" },
  
  // Behavioral symptoms
  { id: "food_cravings", label: "Food cravings", category: "behavioral" },
  { id: "sleep_changes", label: "Sleep disturbances", category: "behavioral" },
  { id: "concentration", label: "Difficulty concentrating", category: "behavioral" },
  { id: "social_withdrawal", label: "Social withdrawal", category: "behavioral" },
  { id: "appetite_changes", label: "Appetite changes", category: "behavioral" },
];

export default function PMSSymptomsCalculator() {
  const [result, setResult] = useState<PMSResult | null>(null);

  const form = useForm<PMSFormData>({
    resolver: zodResolver(pmsSchema),
    defaultValues: {
      cycleLength: 28,
      symptoms: [],
      severityRatings: {},
      lifestyle: {
        exerciseFrequency: "occasional",
        stressLevel: "moderate",
        sleepQuality: "fair",
        diet: "average",
      },
    },
  });

  const watchedSymptoms = form.watch("symptoms");

  const calculatePMSAnalysis = (data: PMSFormData) => {
    // Calculate scores by category
    let physicalScore = 0;
    let emotionalScore = 0;
    let behavioralScore = 0;
    let totalSymptoms = 0;

    data.symptoms.forEach(symptomId => {
      const symptom = pmsSymptoms.find(s => s.id === symptomId);
      const severity = data.severityRatings[symptomId] || 1;
      
      if (symptom) {
        totalSymptoms++;
        switch (symptom.category) {
          case "physical":
            physicalScore += severity;
            break;
          case "emotional":
            emotionalScore += severity;
            break;
          case "behavioral":
            behavioralScore += severity;
            break;
        }
      }
    });

    const totalScore = physicalScore + emotionalScore + behavioralScore;

    // Determine severity
    let severity: "mild" | "moderate" | "severe" = "mild";
    if (totalScore >= 30 || totalSymptoms >= 8) {
      severity = "severe";
    } else if (totalScore >= 15 || totalSymptoms >= 5) {
      severity = "moderate";
    }

    // Calculate next PMS window
    const lastPeriod = new Date(data.lastPeriodDate);
    const nextPeriod = new Date(lastPeriod);
    nextPeriod.setDate(lastPeriod.getDate() + data.cycleLength);
    
    const pmsStart = new Date(nextPeriod);
    pmsStart.setDate(nextPeriod.getDate() - 14); // PMS typically starts 10-14 days before period
    
    const pmsEnd = new Date(nextPeriod);
    pmsEnd.setDate(nextPeriod.getDate() - 1);

    // Identify risk factors
    const riskFactors = [];
    if (data.lifestyle.stressLevel === "high" || data.lifestyle.stressLevel === "very-high") {
      riskFactors.push("High stress levels");
    }
    if (data.lifestyle.exerciseFrequency === "none") {
      riskFactors.push("Sedentary lifestyle");
    }
    if (data.lifestyle.sleepQuality === "poor") {
      riskFactors.push("Poor sleep quality");
    }
    if (data.lifestyle.diet === "poor") {
      riskFactors.push("Poor diet quality");
    }
    if (data.age >= 30) {
      riskFactors.push("Age-related hormonal changes");
    }

    // Generate recommendations
    const recommendations = [];
    
    if (severity === "severe") {
      recommendations.push("Consider consulting a healthcare provider about your symptoms");
      recommendations.push("Keep a detailed symptom diary for at least 2-3 cycles");
    }
    
    if (physicalScore > emotionalScore && physicalScore > behavioralScore) {
      recommendations.push("Focus on physical symptom management with exercise and nutrition");
      recommendations.push("Consider anti-inflammatory foods and supplements");
    } else if (emotionalScore >= physicalScore) {
      recommendations.push("Practice stress management and mindfulness techniques");
      recommendations.push("Consider talking therapy or counseling if symptoms are severe");
    }

    if (data.lifestyle.exerciseFrequency === "none" || data.lifestyle.exerciseFrequency === "occasional") {
      recommendations.push("Regular exercise can significantly reduce PMS symptoms");
    }
    
    if (data.lifestyle.stressLevel === "high" || data.lifestyle.stressLevel === "very-high") {
      recommendations.push("Stress reduction is crucial for managing PMS symptoms");
    }

    recommendations.push(
      "Maintain a balanced diet rich in complex carbohydrates and omega-3 fatty acids",
      "Limit caffeine, alcohol, and high-sodium foods during PMS phase",
      "Ensure adequate sleep (7-9 hours per night)",
      "Consider calcium and magnesium supplements"
    );

    const needsMedicalAttention = severity === "severe" || 
      data.symptoms.includes("depression") && data.severityRatings["depression"] >= 4 ||
      totalScore >= 35;

    return {
      severity,
      totalScore,
      categoryScores: {
        physical: physicalScore,
        emotional: emotionalScore,
        behavioral: behavioralScore,
      },
      riskFactors,
      recommendations: recommendations.slice(0, 8),
      nextPMSWindow: { start: pmsStart, end: pmsEnd },
      needsMedicalAttention
    };
  };

  const onSubmit = (data: PMSFormData) => {
    const result = calculatePMSAnalysis(data);
    setResult(result);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "mild": return "text-green-600 dark:text-green-400";
      case "moderate": return "text-yellow-600 dark:text-yellow-400";
      case "severe": return "text-red-600 dark:text-red-400";
      default: return "text-gray-600 dark:text-gray-400";
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <>
      <SEO
        title="PMS Symptoms Tracker - Premenstrual Syndrome Assessment"
        description="Track and analyze your PMS symptoms. Get personalized recommendations for managing premenstrual syndrome and improving quality of life."
        keywords="PMS tracker, premenstrual syndrome, PMS symptoms, menstrual health, period symptoms tracker"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <Heart className="h-12 w-12 text-primary mr-4" />
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100">
                PMS Symptoms Tracker
              </h1>
            </div>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Track and analyze your PMS symptoms to better understand and manage your cycle
            </p>
          </div>

          {/* Assessment Form */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>PMS Symptom Assessment</CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="age"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Age</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              placeholder="28"
                              {...field}
                              onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  {/* Symptoms Selection */}
                  <FormField
                    control={form.control}
                    name="symptoms"
                    render={() => (
                      <FormItem>
                        <FormLabel>Select Your PMS Symptoms</FormLabel>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {pmsSymptoms.map((symptom) => (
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

                  {/* Severity Ratings */}
                  {watchedSymptoms.length > 0 && (
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                        Rate Symptom Severity (1 = Mild, 5 = Severe)
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {watchedSymptoms.map((symptomId) => {
                          const symptom = pmsSymptoms.find(s => s.id === symptomId);
                          return (
                            <FormField
                              key={symptomId}
                              control={form.control}
                              name={`severityRatings.${symptomId}`}
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>{symptom?.label}</FormLabel>
                                  <FormControl>
                                    <Select onValueChange={(value) => field.onChange(parseInt(value))}>
                                      <SelectTrigger>
                                        <SelectValue placeholder="Select severity" />
                                      </SelectTrigger>
                                      <SelectContent>
                                        <SelectItem value="1">1 - Mild</SelectItem>
                                        <SelectItem value="2">2 - Moderate</SelectItem>
                                        <SelectItem value="3">3 - Noticeable</SelectItem>
                                        <SelectItem value="4">4 - Severe</SelectItem>
                                        <SelectItem value="5">5 - Very Severe</SelectItem>
                                      </SelectContent>
                                    </Select>
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Lifestyle Factors */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                      Lifestyle Factors
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="lifestyle.exerciseFrequency"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Exercise Frequency</FormLabel>
                            <FormControl>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <SelectTrigger>
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="none">None</SelectItem>
                                  <SelectItem value="occasional">Occasional (1-2 times/week)</SelectItem>
                                  <SelectItem value="regular">Regular (3-4 times/week)</SelectItem>
                                  <SelectItem value="daily">Daily</SelectItem>
                                </SelectContent>
                              </Select>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="lifestyle.stressLevel"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Stress Level</FormLabel>
                            <FormControl>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <SelectTrigger>
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="low">Low</SelectItem>
                                  <SelectItem value="moderate">Moderate</SelectItem>
                                  <SelectItem value="high">High</SelectItem>
                                  <SelectItem value="very-high">Very High</SelectItem>
                                </SelectContent>
                              </Select>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="lifestyle.sleepQuality"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Sleep Quality</FormLabel>
                            <FormControl>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <SelectTrigger>
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="poor">Poor</SelectItem>
                                  <SelectItem value="fair">Fair</SelectItem>
                                  <SelectItem value="good">Good</SelectItem>
                                  <SelectItem value="excellent">Excellent</SelectItem>
                                </SelectContent>
                              </Select>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="lifestyle.diet"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Diet Quality</FormLabel>
                            <FormControl>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <SelectTrigger>
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="poor">Poor</SelectItem>
                                  <SelectItem value="average">Average</SelectItem>
                                  <SelectItem value="good">Good</SelectItem>
                                  <SelectItem value="excellent">Excellent</SelectItem>
                                </SelectContent>
                              </Select>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>

                  <Button type="submit" className="w-full" size="lg">
                    Analyze PMS Symptoms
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
              {/* Main Assessment */}
              <Card>
                <CardContent className="p-8 text-center">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-primary-100 dark:bg-primary-900 text-primary rounded-full mb-6">
                    <TrendingUp className="h-10 w-10" />
                  </div>
                  <h3 className={`text-3xl font-bold mb-2 ${getSeverityColor(result.severity)}`}>
                    {result.severity.charAt(0).toUpperCase() + result.severity.slice(1)} PMS
                  </h3>
                  <p className="text-xl text-gray-600 dark:text-gray-400 mb-6">
                    Total symptom score: {result.totalScore}
                  </p>
                  
                  {result.needsMedicalAttention && (
                    <div className="bg-red-50 dark:bg-red-900 border border-red-200 dark:border-red-700 rounded-lg p-4 mb-6">
                      <div className="flex items-center justify-center">
                        <AlertCircle className="h-5 w-5 text-red-600 mr-2" />
                        <span className="text-red-800 dark:text-red-200 font-medium">
                          Consider consulting a healthcare provider about your symptoms
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="bg-white dark:bg-gray-800 rounded-lg p-4 max-w-md mx-auto">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Next PMS Window:</p>
                    <p className="font-semibold text-gray-900 dark:text-gray-100">
                      {formatDate(result.nextPMSWindow.start)} - {formatDate(result.nextPMSWindow.end)}
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Symptom Breakdown */}
              <Card>
                <CardHeader>
                  <CardTitle>Symptom Category Breakdown</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-red-50 dark:bg-red-900 p-6 rounded-lg text-center">
                      <h4 className="font-semibold text-red-800 dark:text-red-200 mb-2">Physical Symptoms</h4>
                      <p className="text-2xl font-bold text-red-600 dark:text-red-400">{result.categoryScores.physical}</p>
                      <p className="text-sm text-red-700 dark:text-red-300">Bloating, cramps, headaches</p>
                    </div>

                    <div className="bg-blue-50 dark:bg-blue-900 p-6 rounded-lg text-center">
                      <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">Emotional Symptoms</h4>
                      <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{result.categoryScores.emotional}</p>
                      <p className="text-sm text-blue-700 dark:text-blue-300">Mood swings, anxiety, irritability</p>
                    </div>

                    <div className="bg-green-50 dark:bg-green-900 p-6 rounded-lg text-center">
                      <h4 className="font-semibold text-green-800 dark:text-green-200 mb-2">Behavioral Symptoms</h4>
                      <p className="text-2xl font-bold text-green-600 dark:text-green-400">{result.categoryScores.behavioral}</p>
                      <p className="text-sm text-green-700 dark:text-green-300">Sleep changes, cravings, concentration</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Risk Factors */}
              {result.riskFactors.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle>Identified Risk Factors</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {result.riskFactors.map((factor, index) => (
                        <li key={index} className="flex items-center">
                          <AlertCircle className="h-4 w-4 text-yellow-500 mr-2" />
                          <span className="text-gray-600 dark:text-gray-400">{factor}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}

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
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Premenstrual Syndrome (PMS) affects up to 85% of menstruating women. Symptoms typically occur 1-2 weeks before menstruation.
                </p>
                <h4>Common PMS Symptoms:</h4>
                <ul>
                  <li><strong>Physical:</strong> Bloating, breast tenderness, headaches</li>
                  <li><strong>Emotional:</strong> Mood swings, irritability, anxiety</li>
                  <li><strong>Behavioral:</strong> Food cravings, sleep changes</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>When to Seek Help</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <h4>Consult a healthcare provider if you experience:</h4>
                <ul>
                  <li>Severe symptoms that interfere with daily life</li>
                  <li>Symptoms that don't improve with lifestyle changes</li>
                  <li>Severe depression or suicidal thoughts</li>
                  <li>Symptoms lasting more than 2 weeks per cycle</li>
                </ul>
                <div className="bg-blue-50 dark:bg-blue-900 border border-blue-200 dark:border-blue-700 rounded-lg p-4 mt-4">
                  <p className="text-sm text-blue-800 dark:text-blue-200 m-0">
                    <strong>PMDD:</strong> Severe PMS symptoms may indicate Premenstrual Dysphoric Disorder, which requires medical treatment.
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
