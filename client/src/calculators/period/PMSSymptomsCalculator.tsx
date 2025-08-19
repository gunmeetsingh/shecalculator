import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import SEO from "@/components/SEO";
import AdSenseSlot from "@/components/AdSenseSlot";
import { AlertCircle, Calendar, Heart, Brain, PersonStanding, Utensils, TrendingUp } from "lucide-react";

interface PMSSymptoms {
  // Physical symptoms
  cramps: boolean;
  bloating: boolean;
  breastTenderness: boolean;
  headache: boolean;
  fatigue: boolean;
  acne: boolean;
  weightGain: boolean;
  jointPain: boolean;
  backPain: boolean;
  
  // Emotional symptoms
  moodSwings: boolean;
  irritability: boolean;
  anxiety: boolean;
  depression: boolean;
  crying: boolean;
  
  // Behavioral symptoms
  foodCravings: boolean;
  sleepProblems: boolean;
  concentrationIssues: boolean;
  socialWithdrawal: boolean;
}

interface PMSResult {
  totalSymptoms: number;
  physicalScore: number;
  emotionalScore: number;
  behavioralScore: number;
  severity: string;
  severityColor: string;
  recommendations: string[];
  nextPeriod: Date;
  pmsStartDate: Date;
}

export default function PMSSymptomsCalculator() {
  const [lastPeriod, setLastPeriod] = useState("");
  const [cycleLength, setCycleLength] = useState("28");
  const [symptoms, setSymptoms] = useState<PMSSymptoms>({
    // Physical
    cramps: false,
    bloating: false,
    breastTenderness: false,
    headache: false,
    fatigue: false,
    acne: false,
    weightGain: false,
    jointPain: false,
    backPain: false,
    
    // Emotional
    moodSwings: false,
    irritability: false,
    anxiety: false,
    depression: false,
    crying: false,
    
    // Behavioral
    foodCravings: false,
    sleepProblems: false,
    concentrationIssues: false,
    socialWithdrawal: false
  });
  const [result, setResult] = useState<PMSResult | null>(null);

  const handleSymptomChange = (symptom: keyof PMSSymptoms, checked: boolean) => {
    setSymptoms(prev => ({ ...prev, [symptom]: checked }));
  };

  const calculatePMSScore = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!lastPeriod) return;

    const lastPeriodDate = new Date(lastPeriod);
    const cycleLengthNum = parseInt(cycleLength);
    
    // Calculate next period and PMS start date
    const nextPeriod = new Date(lastPeriodDate);
    nextPeriod.setDate(lastPeriodDate.getDate() + cycleLengthNum);
    
    const pmsStartDate = new Date(nextPeriod);
    pmsStartDate.setDate(nextPeriod.getDate() - 14); // PMS typically starts 14 days before period
    
    // Count symptoms by category
    const physicalSymptoms = ['cramps', 'bloating', 'breastTenderness', 'headache', 'fatigue', 'acne', 'weightGain', 'jointPain', 'backPain'];
    const emotionalSymptoms = ['moodSwings', 'irritability', 'anxiety', 'depression', 'crying'];
    const behavioralSymptoms = ['foodCravings', 'sleepProblems', 'concentrationIssues', 'socialWithdrawal'];
    
    const physicalScore = physicalSymptoms.reduce((count, symptom) => 
      count + (symptoms[symptom as keyof PMSSymptoms] ? 1 : 0), 0
    );
    
    const emotionalScore = emotionalSymptoms.reduce((count, symptom) => 
      count + (symptoms[symptom as keyof PMSSymptoms] ? 1 : 0), 0
    );
    
    const behavioralScore = behavioralSymptoms.reduce((count, symptom) => 
      count + (symptoms[symptom as keyof PMSSymptoms] ? 1 : 0), 0
    );
    
    const totalSymptoms = physicalScore + emotionalScore + behavioralScore;
    
    // Determine severity
    let severity: string;
    let severityColor: string;
    
    if (totalSymptoms <= 3) {
      severity = "Mild PMS";
      severityColor = "text-green-600 dark:text-green-400";
    } else if (totalSymptoms <= 7) {
      severity = "Moderate PMS";
      severityColor = "text-yellow-600 dark:text-yellow-400";
    } else if (totalSymptoms <= 12) {
      severity = "Severe PMS";
      severityColor = "text-orange-600 dark:text-orange-400";
    } else {
      severity = "Very Severe PMS";
      severityColor = "text-red-600 dark:text-red-400";
    }
    
    // Generate personalized recommendations
    const recommendations: string[] = [];
    
    if (physicalScore >= 3) {
      recommendations.push("Consider regular exercise, anti-inflammatory foods, and adequate hydration for physical symptoms.");
    }
    
    if (emotionalScore >= 2) {
      recommendations.push("Practice stress management techniques like meditation, yoga, or counseling for emotional symptoms.");
    }
    
    if (behavioralScore >= 2) {
      recommendations.push("Maintain consistent sleep schedule and practice mindfulness for behavioral symptoms.");
    }
    
    if (symptoms.foodCravings) {
      recommendations.push("Focus on complex carbohydrates and limit sugar/caffeine to manage cravings.");
    }
    
    if (symptoms.bloating) {
      recommendations.push("Reduce sodium intake and increase fiber gradually to minimize bloating.");
    }
    
    if (symptoms.moodSwings || symptoms.irritability) {
      recommendations.push("Consider calcium and magnesium supplements (consult your doctor first).");
    }
    
    if (totalSymptoms >= 8) {
      recommendations.push("Consider discussing hormonal treatments or other medical interventions with your healthcare provider.");
    }
    
    if (recommendations.length === 0) {
      recommendations.push("Continue monitoring your symptoms and maintain healthy lifestyle habits.");
    }

    setResult({
      totalSymptoms,
      physicalScore,
      emotionalScore,
      behavioralScore,
      severity,
      severityColor,
      recommendations,
      nextPeriod,
      pmsStartDate
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const physicalSymptoms = [
    { key: 'cramps' as const, label: 'Menstrual Cramps' },
    { key: 'bloating' as const, label: 'Bloating' },
    { key: 'breastTenderness' as const, label: 'Breast Tenderness' },
    { key: 'headache' as const, label: 'Headaches' },
    { key: 'fatigue' as const, label: 'Fatigue' },
    { key: 'acne' as const, label: 'Acne Breakouts' },
    { key: 'weightGain' as const, label: 'Water Retention/Weight Gain' },
    { key: 'jointPain' as const, label: 'Joint Pain' },
    { key: 'backPain' as const, label: 'Back Pain' }
  ];

  const emotionalSymptoms = [
    { key: 'moodSwings' as const, label: 'Mood Swings' },
    { key: 'irritability' as const, label: 'Irritability' },
    { key: 'anxiety' as const, label: 'Anxiety' },
    { key: 'depression' as const, label: 'Depression/Sadness' },
    { key: 'crying' as const, label: 'Crying Spells' }
  ];

  const behavioralSymptoms = [
    { key: 'foodCravings' as const, label: 'Food Cravings' },
    { key: 'sleepProblems' as const, label: 'Sleep Problems' },
    { key: 'concentrationIssues' as const, label: 'Difficulty Concentrating' },
    { key: 'socialWithdrawal' as const, label: 'Social Withdrawal' }
  ];

  return (
    <>
      <SEO
        title="PMS Symptoms Tracker - Monitor Premenstrual Syndrome"
        description="Track and analyze your PMS symptoms. Get personalized recommendations for managing physical, emotional, and behavioral premenstrual symptoms."
        keywords="PMS tracker, premenstrual syndrome, PMS symptoms, menstrual health, period symptoms tracker"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <AlertCircle className="h-16 w-16 text-primary-500 mx-auto mb-4" />
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              PMS Symptoms Tracker
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Track and analyze your premenstrual syndrome symptoms to better understand and manage your cycle
            </p>
          </div>

          {/* Symptom Tracker */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-center">Track Your PMS Symptoms</CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <form onSubmit={calculatePMSScore} className="space-y-8">
                {/* Cycle Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="lastPeriod" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      First Day of Last Period *
                    </Label>
                    <Input
                      type="date"
                      id="lastPeriod"
                      value={lastPeriod}
                      onChange={(e) => setLastPeriod(e.target.value)}
                      required
                      max={new Date().toISOString().split('T')[0]}
                    />
                  </div>

                  <div>
                    <Label htmlFor="cycleLength" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Average Cycle Length (days)
                    </Label>
                    <Input
                      type="number"
                      id="cycleLength"
                      value={cycleLength}
                      onChange={(e) => setCycleLength(e.target.value)}
                      min="21"
                      max="40"
                      required
                    />
                  </div>
                </div>

                {/* Physical Symptoms */}
                <div>
                  <div className="flex items-center mb-4">
                    <PersonStanding className="h-5 w-5 text-blue-500 mr-2" />
                    <Label className="text-lg font-semibold text-gray-700 dark:text-gray-300">
                      Physical Symptoms
                    </Label>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {physicalSymptoms.map(({ key, label }) => (
                      <div key={key} className="flex items-center space-x-2">
                        <Checkbox
                          id={key}
                          checked={symptoms[key]}
                          onCheckedChange={(checked) => handleSymptomChange(key, checked as boolean)}
                        />
                        <Label htmlFor={key} className="text-sm">{label}</Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Emotional Symptoms */}
                <div>
                  <div className="flex items-center mb-4">
                    <Brain className="h-5 w-5 text-purple-500 mr-2" />
                    <Label className="text-lg font-semibold text-gray-700 dark:text-gray-300">
                      Emotional Symptoms
                    </Label>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {emotionalSymptoms.map(({ key, label }) => (
                      <div key={key} className="flex items-center space-x-2">
                        <Checkbox
                          id={key}
                          checked={symptoms[key]}
                          onCheckedChange={(checked) => handleSymptomChange(key, checked as boolean)}
                        />
                        <Label htmlFor={key} className="text-sm">{label}</Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Behavioral Symptoms */}
                <div>
                  <div className="flex items-center mb-4">
                    <Utensils className="h-5 w-5 text-green-500 mr-2" />
                    <Label className="text-lg font-semibold text-gray-700 dark:text-gray-300">
                      Behavioral Symptoms
                    </Label>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {behavioralSymptoms.map(({ key, label }) => (
                      <div key={key} className="flex items-center space-x-2">
                        <Checkbox
                          id={key}
                          checked={symptoms[key]}
                          onCheckedChange={(checked) => handleSymptomChange(key, checked as boolean)}
                        />
                        <Label htmlFor={key} className="text-sm">{label}</Label>
                      </div>
                    ))}
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-primary-500 hover:bg-primary-600 text-white py-3 rounded-lg font-semibold"
                >
                  Analyze My PMS Symptoms
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Adsense Results Area */}
          <div className="mb-8">
            <AdSenseSlot slot="results" className="flex justify-center" />
          </div>

          {/* Results */}
          {result && (
            <div className="space-y-6 mb-8">
              {/* Overall Assessment */}
              <Card className="border-l-4 border-l-primary-500">
                <CardContent className="p-8">
                  <div className="text-center">
                    <TrendingUp className={`h-16 w-16 mx-auto mb-4 ${result.severityColor.replace('text-', '')}`} />
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                      PMS Assessment: <span className={result.severityColor}>{result.severity}</span>
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-400">
                      Total Symptoms: {result.totalSymptoms}/19
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Symptom Breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="border-l-4 border-l-blue-500">
                  <CardContent className="p-6 text-center">
                    <PersonStanding className="h-12 w-12 text-blue-500 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Physical</h3>
                    <p className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                      {result.physicalScore}/9
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">symptoms reported</p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-purple-500">
                  <CardContent className="p-6 text-center">
                    <Brain className="h-12 w-12 text-purple-500 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Emotional</h3>
                    <p className="text-2xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                      {result.emotionalScore}/5
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">symptoms reported</p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-green-500">
                  <CardContent className="p-6 text-center">
                    <Utensils className="h-12 w-12 text-green-500 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Behavioral</h3>
                    <p className="text-2xl font-bold text-green-600 dark:text-green-400 mb-2">
                      {result.behavioralScore}/4
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">symptoms reported</p>
                  </CardContent>
                </Card>
              </div>

              {/* Timeline */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-center">PMS Timeline</CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="text-center">
                      <Calendar className="h-12 w-12 text-orange-500 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                        Expected PMS Start
                      </h3>
                      <p className="text-xl font-bold text-orange-600 dark:text-orange-400">
                        {formatDate(result.pmsStartDate)}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                        Symptoms typically begin 7-14 days before period
                      </p>
                    </div>

                    <div className="text-center">
                      <Heart className="h-12 w-12 text-red-500 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                        Next Period
                      </h3>
                      <p className="text-xl font-bold text-red-600 dark:text-red-400">
                        {formatDate(result.nextPeriod)}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                        Symptoms usually resolve when period starts
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Personalized Recommendations */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-center">Personalized Recommendations</CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-4">
                    {result.recommendations.map((recommendation, index) => (
                      <div key={index} className="p-4 bg-blue-50 dark:bg-blue-900 rounded-lg border border-blue-200 dark:border-blue-700">
                        <p className="text-blue-800 dark:text-blue-200">
                          {recommendation}
                        </p>
                      </div>
                    ))}
                  </div>

                  {result.totalSymptoms >= 8 && (
                    <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900 border border-yellow-200 dark:border-yellow-700 rounded-lg">
                      <p className="text-yellow-800 dark:text-yellow-200 font-medium">
                        Consider keeping a detailed symptom diary for 2-3 cycles and discuss your symptoms with a healthcare provider.
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}

          {/* Educational Content */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Understanding PMS</h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">What is PMS?</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Premenstrual Syndrome (PMS) refers to a group of physical, emotional, and behavioral symptoms that occur in the luteal phase of the menstrual cycle, typically 7-14 days before menstruation.
                  </p>
                  
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Common Causes</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400">
                    <li>Hormonal fluctuations (estrogen and progesterone)</li>
                    <li>Neurotransmitter changes (serotonin)</li>
                    <li>Genetic factors</li>
                    <li>Lifestyle factors (stress, diet, sleep)</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Management Strategies</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400 mb-4">
                    <li>Regular exercise and physical activity</li>
                    <li>Balanced diet with complex carbohydrates</li>
                    <li>Stress management and relaxation techniques</li>
                    <li>Adequate sleep (7-9 hours per night)</li>
                    <li>Limit caffeine, alcohol, and processed foods</li>
                    <li>Consider supplements (calcium, magnesium, B6)</li>
                  </ul>
                  
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">When to Seek Help</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400">
                    <li>Symptoms interfere with daily activities</li>
                    <li>Severe mood changes or depression</li>
                    <li>Symptoms don't improve with lifestyle changes</li>
                    <li>Suspected PMDD (severe form of PMS)</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
