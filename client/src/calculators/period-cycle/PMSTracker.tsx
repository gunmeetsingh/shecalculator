import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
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
import { Brain, Heart, Zap, AlertTriangle, Info, Calendar } from "lucide-react";

const pmsSchema = z.object({
  lastPeriodDate: z.string().min(1, "Please select your last period date"),
  cycleLength: z.number().min(21, "Cycle length must be at least 21 days").max(35, "Cycle length must be less than 35 days"),
  physicalSymptoms: z.array(z.string()),
  emotionalSymptoms: z.array(z.string()),
  symptomSeverity: z.enum(["mild", "moderate", "severe"]),
});

type PMSForm = z.infer<typeof pmsSchema>;

interface PMSResult {
  pmsStartDate: Date;
  pmsEndDate: Date;
  nextPeriodDate: Date;
  symptomCount: number;
  severityLevel: string;
  recommendations: string[];
  seekHelp: boolean;
}

const physicalSymptoms = [
  "Breast tenderness",
  "Bloating",
  "Abdominal cramps",
  "Headaches",
  "Fatigue",
  "Food cravings",
  "Joint or muscle pain",
  "Acne breakouts",
  "Changes in appetite",
  "Sleep disturbances"
];

const emotionalSymptoms = [
  "Mood swings",
  "Irritability",
  "Anxiety",
  "Depression",
  "Crying spells",
  "Tension or stress",
  "Anger outbursts",
  "Difficulty concentrating",
  "Social withdrawal",
  "Feeling overwhelmed"
];

export default function PMSTracker() {
  const [result, setResult] = useState<PMSResult | null>(null);
  const [showResult, setShowResult] = useState(false);

  const form = useForm<PMSForm>({
    resolver: zodResolver(pmsSchema),
    defaultValues: {
      lastPeriodDate: "",
      cycleLength: 28,
      physicalSymptoms: [],
      emotionalSymptoms: [],
      symptomSeverity: "mild",
    },
  });

  const onSubmit = (data: PMSForm) => {
    const lastPeriod = new Date(data.lastPeriodDate);
    
    // Calculate next period
    const nextPeriodDate = new Date(lastPeriod);
    nextPeriodDate.setDate(nextPeriodDate.getDate() + data.cycleLength);
    
    // PMS typically starts 7-14 days before period
    const pmsStartDate = new Date(nextPeriodDate);
    pmsStartDate.setDate(pmsStartDate.getDate() - 14);
    
    // PMS usually ends when period starts
    const pmsEndDate = new Date(nextPeriodDate);
    
    const symptomCount = data.physicalSymptoms.length + data.emotionalSymptoms.length;
    
    // Determine severity and recommendations
    let severityLevel = "";
    let recommendations: string[] = [];
    let seekHelp = false;
    
    if (data.symptomSeverity === "mild" && symptomCount <= 5) {
      severityLevel = "Mild PMS";
      recommendations = [
        "Regular exercise and stress management",
        "Balanced diet with reduced salt and caffeine",
        "Adequate sleep (7-9 hours)",
        "Stay hydrated",
        "Consider calcium and magnesium supplements"
      ];
    } else if (data.symptomSeverity === "moderate" || (data.symptomSeverity === "mild" && symptomCount > 5)) {
      severityLevel = "Moderate PMS";
      recommendations = [
        "Track symptoms for pattern identification",
        "Regular aerobic exercise",
        "Stress reduction techniques (yoga, meditation)",
        "Consider vitamin B6 and magnesium supplements",
        "Limit alcohol and refined sugars",
        "Talk to healthcare provider about treatment options"
      ];
    } else {
      severityLevel = "Severe PMS/PMDD";
      seekHelp = true;
      recommendations = [
        "Consult healthcare provider immediately",
        "Consider counseling or therapy",
        "Discuss medication options",
        "Implement strict lifestyle modifications",
        "Keep detailed symptom diary",
        "Consider support groups"
      ];
    }

    setResult({
      pmsStartDate,
      pmsEndDate,
      nextPeriodDate,
      symptomCount,
      severityLevel,
      recommendations,
      seekHelp,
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
    if (diffDays > 0) return `In ${diffDays} days`;
    return `${Math.abs(diffDays)} days ago`;
  };

  const getSeverityColor = (severity: string) => {
    if (severity.includes("Mild")) return "text-green-600 dark:text-green-400";
    if (severity.includes("Moderate")) return "text-yellow-600 dark:text-yellow-400";
    return "text-red-600 dark:text-red-400";
  };

  return (
    <>
      <SEO
        title="PMS Tracker - Track Premenstrual Symptoms | SheCalculator"
        description="Track and understand your PMS symptoms. Get personalized recommendations for managing premenstrual syndrome and improve your quality of life."
        keywords="PMS tracker, premenstrual syndrome, PMS symptoms, PMDD tracker, menstrual symptoms tracker"
      />

      <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <Brain className="h-12 w-12 text-purple-500 mr-3" />
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-gray-100">
                PMS Tracker
              </h1>
            </div>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Track your premenstrual symptoms and get personalized management recommendations.
            </p>
          </div>

          {/* Calculator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="h-5 w-5 mr-2 text-purple-500" />
                Track Your PMS Symptoms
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
                              placeholder="Enter your cycle length"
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
                        <FormLabel className="flex items-center">
                          <Zap className="h-4 w-4 mr-2" />
                          Physical Symptoms
                        </FormLabel>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {physicalSymptoms.map((symptom) => (
                            <FormField
                              key={symptom}
                              control={form.control}
                              name="physicalSymptoms"
                              render={({ field }) => (
                                <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                                  <FormControl>
                                    <Checkbox
                                      checked={field.value?.includes(symptom)}
                                      onCheckedChange={(checked) => {
                                        return checked
                                          ? field.onChange([...field.value, symptom])
                                          : field.onChange(
                                              field.value?.filter(
                                                (value) => value !== symptom
                                              )
                                            )
                                      }}
                                    />
                                  </FormControl>
                                  <FormLabel className="text-sm font-normal">
                                    {symptom}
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
                        <FormLabel className="flex items-center">
                          <Heart className="h-4 w-4 mr-2" />
                          Emotional/Mental Symptoms
                        </FormLabel>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {emotionalSymptoms.map((symptom) => (
                            <FormField
                              key={symptom}
                              control={form.control}
                              name="emotionalSymptoms"
                              render={({ field }) => (
                                <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                                  <FormControl>
                                    <Checkbox
                                      checked={field.value?.includes(symptom)}
                                      onCheckedChange={(checked) => {
                                        return checked
                                          ? field.onChange([...field.value, symptom])
                                          : field.onChange(
                                              field.value?.filter(
                                                (value) => value !== symptom
                                              )
                                            )
                                      }}
                                    />
                                  </FormControl>
                                  <FormLabel className="text-sm font-normal">
                                    {symptom}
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

                  {/* Severity Level */}
                  <FormField
                    control={form.control}
                    name="symptomSeverity"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Overall Symptom Severity</FormLabel>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          {[
                            { value: "mild", label: "Mild", description: "Noticeable but manageable" },
                            { value: "moderate", label: "Moderate", description: "Interferes with daily activities" },
                            { value: "severe", label: "Severe", description: "Significantly impacts daily life" },
                          ].map((option) => (
                            <div key={option.value} className="relative">
                              <input
                                type="radio"
                                id={option.value}
                                value={option.value}
                                checked={field.value === option.value}
                                onChange={() => field.onChange(option.value)}
                                className="sr-only"
                              />
                              <label
                                htmlFor={option.value}
                                className={`block p-4 border rounded-lg cursor-pointer transition-colors ${
                                  field.value === option.value
                                    ? 'border-purple-500 bg-purple-50 dark:bg-purple-900'
                                    : 'border-gray-200 dark:border-gray-700 hover:border-purple-300'
                                }`}
                              >
                                <div className="font-semibold text-gray-900 dark:text-gray-100">{option.label}</div>
                                <div className="text-sm text-gray-600 dark:text-gray-400">{option.description}</div>
                              </label>
                            </div>
                          ))}
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button type="submit" size="lg" className="w-full bg-purple-500 hover:bg-purple-600">
                    Analyze PMS Symptoms
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          {/* Results */}
          {showResult && result && (
            <Card className="mb-8 border-l-4 border-purple-500">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-400 rounded-full mb-4">
                    <Brain className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                    Your PMS Analysis
                  </h3>
                  <Badge className={`${getSeverityColor(result.severityLevel)} bg-transparent border`}>
                    {result.severityLevel}
                  </Badge>
                </div>

                {result.seekHelp && (
                  <Alert className="mb-6 border-red-500">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription>
                      <strong>Important:</strong> Your symptoms suggest severe PMS or PMDD. Please consult a healthcare provider for proper evaluation and treatment options.
                    </AlertDescription>
                  </Alert>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  <div className="bg-purple-50 dark:bg-purple-900 rounded-lg p-6 text-center">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">PMS Window Start</h4>
                    <p className="text-purple-600 dark:text-purple-400 font-medium">
                      {formatDate(result.pmsStartDate)}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {getDaysUntil(result.pmsStartDate)}
                    </p>
                  </div>

                  <div className="bg-pink-50 dark:bg-pink-900 rounded-lg p-6 text-center">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Next Period</h4>
                    <p className="text-pink-600 dark:text-pink-400 font-medium">
                      {formatDate(result.nextPeriodDate)}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {getDaysUntil(result.nextPeriodDate)}
                    </p>
                  </div>

                  <div className="bg-blue-50 dark:bg-blue-900 rounded-lg p-6 text-center">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Symptoms Reported</h4>
                    <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{result.symptomCount}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Total symptoms</p>
                  </div>
                </div>

                <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
                  <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">Recommended Management Strategies</h4>
                  <ul className="space-y-2">
                    {result.recommendations.map((rec, index) => (
                      <li key={index} className="flex items-start">
                        <span className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span className="text-gray-700 dark:text-gray-300">{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          )}

          {/* SEO Content */}
          <div className="prose prose-lg max-w-none dark:prose-invert">
            <h2>Understanding Premenstrual Syndrome (PMS)</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h3>What is PMS?</h3>
                <p>
                  Premenstrual Syndrome (PMS) refers to a combination of physical and emotional symptoms that occur in the luteal phase of the menstrual cycle, typically 1-2 weeks before menstruation begins.
                </p>
                
                <h3>Common PMS Symptoms</h3>
                <ul>
                  <li><strong>Physical:</strong> Bloating, breast tenderness, headaches, fatigue</li>
                  <li><strong>Emotional:</strong> Mood swings, irritability, anxiety, depression</li>
                  <li><strong>Behavioral:</strong> Food cravings, sleep changes, concentration issues</li>
                </ul>
              </div>
              
              <div>
                <h3>PMS vs. PMDD</h3>
                <p>
                  Premenstrual Dysphoric Disorder (PMDD) is a severe form of PMS that significantly interferes with daily life, work, and relationships. About 3-8% of women experience PMDD.
                </p>
                
                <h3>When PMS Typically Occurs</h3>
                <ul>
                  <li><strong>Timing:</strong> 7-14 days before period</li>
                  <li><strong>Duration:</strong> Usually resolves when period starts</li>
                  <li><strong>Frequency:</strong> Most cycles in reproductive years</li>
                  <li><strong>Pattern:</strong> Symptoms follow a predictable pattern</li>
                </ul>
              </div>
            </div>

            <h3>Causes of PMS</h3>
            <p>
              While the exact cause isn't fully understood, PMS is likely related to:
            </p>
            <ul>
              <li><strong>Hormonal fluctuations:</strong> Changes in estrogen and progesterone</li>
              <li><strong>Neurotransmitter changes:</strong> Serotonin levels affected by hormones</li>
              <li><strong>Brain chemistry:</strong> How the brain responds to hormone changes</li>
              <li><strong>Genetics:</strong> Family history of PMS or mood disorders</li>
              <li><strong>Lifestyle factors:</strong> Stress, diet, exercise, sleep patterns</li>
            </ul>

            <h3>Natural Management Strategies</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
              <div className="bg-green-50 dark:bg-green-900 p-4 rounded-lg">
                <h4 className="font-semibold text-green-700 dark:text-green-300">Lifestyle Changes</h4>
                <ul className="text-sm mt-2 text-gray-700 dark:text-gray-300">
                  <li>Regular aerobic exercise</li>
                  <li>Stress management techniques</li>
                  <li>Adequate sleep (7-9 hours)</li>
                  <li>Limit caffeine and alcohol</li>
                  <li>Stay hydrated</li>
                </ul>
              </div>
              <div className="bg-blue-50 dark:bg-blue-900 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-700 dark:text-blue-300">Dietary Approaches</h4>
                <ul className="text-sm mt-2 text-gray-700 dark:text-gray-300">
                  <li>Reduce salt and sugar intake</li>
                  <li>Increase complex carbohydrates</li>
                  <li>Eat frequent, small meals</li>
                  <li>Include calcium-rich foods</li>
                  <li>Consider magnesium supplements</li>
                </ul>
              </div>
            </div>

            <h3>Medical Treatment Options</h3>
            <p>
              If lifestyle changes aren't enough, medical treatments may include:
            </p>
            <ul>
              <li><strong>Hormonal treatments:</strong> Birth control pills, hormone therapy</li>
              <li><strong>Antidepressants:</strong> SSRIs for mood symptoms</li>
              <li><strong>Pain relievers:</strong> NSAIDs for physical symptoms</li>
              <li><strong>Diuretics:</strong> For bloating and water retention</li>
              <li><strong>Alternative therapies:</strong> Acupuncture, herbal remedies</li>
            </ul>

            <h3>When to Seek Professional Help</h3>
            <Alert className="my-6">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                <strong>Consult a healthcare provider if:</strong>
                <ul className="mt-2 ml-4">
                  <li>• Symptoms significantly interfere with daily life</li>
                  <li>• You experience severe depression or anxiety</li>
                  <li>• Symptoms persist throughout your cycle</li>
                  <li>• Self-care strategies aren't helping</li>
                  <li>• You have thoughts of self-harm</li>
                  <li>• Relationships are severely affected</li>
                </ul>
              </AlertDescription>
            </Alert>

            <h3>Tracking for Better Management</h3>
            <div className="bg-purple-50 dark:bg-purple-900 p-6 rounded-lg">
              <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">Keep a Symptom Diary</h4>
              <p className="text-gray-700 dark:text-gray-300 mb-3">
                Tracking symptoms for 2-3 cycles can help identify patterns and triggers:
              </p>
              <ul className="text-gray-700 dark:text-gray-300">
                <li>Daily symptom severity (1-10 scale)</li>
                <li>Mood and emotional changes</li>
                <li>Physical symptoms and their intensity</li>
                <li>Sleep quality and duration</li>
                <li>Diet, exercise, and stress levels</li>
                <li>Menstrual cycle dates</li>
              </ul>
            </div>

            <h3>Supporting Someone with PMS</h3>
            <p>
              If you're supporting someone with PMS:
            </p>
            <ul>
              <li>Be understanding and patient</li>
              <li>Learn about PMS and its effects</li>
              <li>Encourage healthy lifestyle habits</li>
              <li>Help with stress management</li>
              <li>Support professional treatment if needed</li>
              <li>Don't dismiss symptoms as "just PMS"</li>
            </ul>

            <Alert className="mt-6">
              <Info className="h-4 w-4" />
              <AlertDescription>
                <strong>Remember:</strong> PMS is a real medical condition that affects millions of women. There's no need to suffer in silence - effective treatments are available. This tracker helps you understand your patterns, but professional medical advice is essential for severe symptoms.
              </AlertDescription>
            </Alert>
          </div>
        </div>
      </div>
    </>
  );
}
