import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import SEO from "@/components/SEO";
import AdSenseSlot from "@/components/AdSenseSlot";
import { Calendar, Heart, Droplets, Moon, Sun } from "lucide-react";

interface PeriodData {
  lastPeriod: Date;
  cycleLength: number;
  periodLength: number;
  nextPeriod: Date;
  ovulationDate: Date;
  fertileDays: Date[];
  cycleDay: number;
  phase: string;
  phaseDescription: string;
}

interface Symptoms {
  cramps: boolean;
  bloating: boolean;
  moodSwings: boolean;
  headache: boolean;
  breastTenderness: boolean;
  fatigue: boolean;
  acne: boolean;
  foodCravings: boolean;
}

export default function PeriodTrackerCalculator() {
  const [lastPeriod, setLastPeriod] = useState("");
  const [cycleLength, setCycleLength] = useState("28");
  const [periodLength, setPeriodLength] = useState("5");
  const [flow, setFlow] = useState("medium");
  const [symptoms, setSymptoms] = useState<Symptoms>({
    cramps: false,
    bloating: false,
    moodSwings: false,
    headache: false,
    breastTenderness: false,
    fatigue: false,
    acne: false,
    foodCravings: false
  });
  const [result, setResult] = useState<PeriodData | null>(null);

  const calculatePeriodData = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!lastPeriod) return;

    const lastPeriodDate = new Date(lastPeriod);
    const cycleLengthNum = parseInt(cycleLength);
    const periodLengthNum = parseInt(periodLength);
    
    // Calculate next period
    const nextPeriod = new Date(lastPeriodDate);
    nextPeriod.setDate(lastPeriodDate.getDate() + cycleLengthNum);
    
    // Calculate ovulation (typically 14 days before next period)
    const ovulationDate = new Date(nextPeriod);
    ovulationDate.setDate(nextPeriod.getDate() - 14);
    
    // Calculate fertile window (5 days before + ovulation day)
    const fertileDays: Date[] = [];
    for (let i = -5; i <= 0; i++) {
      const fertileDay = new Date(ovulationDate);
      fertileDay.setDate(ovulationDate.getDate() + i);
      fertileDays.push(fertileDay);
    }
    
    // Calculate current cycle day
    const today = new Date();
    const daysDiff = Math.floor((today.getTime() - lastPeriodDate.getTime()) / (1000 * 60 * 60 * 24));
    const cycleDay = (daysDiff % cycleLengthNum) + 1;
    
    // Determine current phase
    let phase: string;
    let phaseDescription: string;
    
    if (cycleDay <= periodLengthNum) {
      phase = "Menstrual";
      phaseDescription = "Your period is here. Focus on rest and self-care.";
    } else if (cycleDay <= 13) {
      phase = "Follicular";
      phaseDescription = "Your body is preparing for ovulation. Energy levels may be rising.";
    } else if (cycleDay <= 16) {
      phase = "Ovulation";
      phaseDescription = "You're in your fertile window. Prime time for conception.";
    } else {
      phase = "Luteal";
      phaseDescription = "Post-ovulation phase. You may experience PMS symptoms.";
    }

    setResult({
      lastPeriod: lastPeriodDate,
      cycleLength: cycleLengthNum,
      periodLength: periodLengthNum,
      nextPeriod,
      ovulationDate,
      fertileDays,
      cycleDay: Math.max(1, cycleDay),
      phase,
      phaseDescription
    });
  };

  const handleSymptomChange = (symptom: keyof Symptoms, checked: boolean) => {
    setSymptoms(prev => ({ ...prev, [symptom]: checked }));
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const formatShortDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric'
    });
  };

  const getPhaseIcon = (phase: string) => {
    switch (phase) {
      case "Menstrual": return Droplets;
      case "Follicular": return Sun;
      case "Ovulation": return Heart;
      case "Luteal": return Moon;
      default: return Calendar;
    }
  };

  const getPhaseColor = (phase: string) => {
    switch (phase) {
      case "Menstrual": return "text-red-500";
      case "Follicular": return "text-yellow-500";
      case "Ovulation": return "text-primary-500";
      case "Luteal": return "text-purple-500";
      default: return "text-gray-500";
    }
  };

  return (
    <>
      <SEO
        title="Period Tracker Calculator - Track Your Menstrual Cycle"
        description="Track your menstrual cycle, predict periods, ovulation, and fertile days. Monitor symptoms and understand your cycle patterns with our period tracker."
        keywords="period tracker, menstrual cycle calculator, ovulation tracker, fertility calendar, cycle tracking"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <Calendar className="h-16 w-16 text-primary-500 mx-auto mb-4" />
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              Period Tracker Calculator
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Track your menstrual cycle, predict future periods, and monitor your fertility window
            </p>
          </div>

          {/* Tracker Form */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-center">Track Your Cycle</CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <form onSubmit={calculatePeriodData} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Last Period */}
                  <div>
                    <Label htmlFor="lastPeriod" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Last Period Start Date *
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

                  {/* Cycle Length */}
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

                  {/* Period Length */}
                  <div>
                    <Label htmlFor="periodLength" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Period Length (days)
                    </Label>
                    <Input
                      type="number"
                      id="periodLength"
                      value={periodLength}
                      onChange={(e) => setPeriodLength(e.target.value)}
                      min="2"
                      max="10"
                      required
                    />
                  </div>
                </div>

                {/* Flow Intensity */}
                <div>
                  <Label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Flow Intensity
                  </Label>
                  <Select value={flow} onValueChange={setFlow}>
                    <SelectTrigger className="max-w-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="light">Light</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="heavy">Heavy</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Symptoms Tracking */}
                <div>
                  <Label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">
                    Current Symptoms (check all that apply)
                  </Label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {Object.entries(symptoms).map(([symptom, checked]) => (
                      <div key={symptom} className="flex items-center space-x-2">
                        <Checkbox
                          id={symptom}
                          checked={checked}
                          onCheckedChange={(checked) => handleSymptomChange(symptom as keyof Symptoms, checked as boolean)}
                        />
                        <Label htmlFor={symptom} className="text-sm capitalize">
                          {symptom.replace(/([A-Z])/g, ' $1').trim()}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-primary-500 hover:bg-primary-600 text-white py-3 rounded-lg font-semibold"
                >
                  Track My Cycle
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
              {/* Current Phase */}
              <Card className="border-l-4 border-l-primary-500">
                <CardContent className="p-8">
                  <div className="text-center">
                    {(() => {
                      const PhaseIcon = getPhaseIcon(result.phase);
                      return <PhaseIcon className={`h-16 w-16 mx-auto mb-4 ${getPhaseColor(result.phase)}`} />;
                    })()}
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                      Day {result.cycleDay} - {result.phase} Phase
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-400">
                      {result.phaseDescription}
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Key Dates */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-l-4 border-l-red-500">
                  <CardContent className="p-6 text-center">
                    <Droplets className="h-12 w-12 text-red-500 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Next Period</h3>
                    <p className="text-xl font-bold text-red-600 dark:text-red-400 mb-2">
                      {formatShortDate(result.nextPeriod)}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Expected start date</p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-primary-500">
                  <CardContent className="p-6 text-center">
                    <Heart className="h-12 w-12 text-primary-500 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Ovulation Date</h3>
                    <p className="text-xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                      {formatShortDate(result.ovulationDate)}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Most fertile day</p>
                  </CardContent>
                </Card>
              </div>

              {/* Fertile Window */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-center">Your Fertility Window</CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="text-center">
                    <div className="bg-primary-50 dark:bg-primary-900 rounded-lg p-6 mb-6">
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                        Fertile Days
                      </h3>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                        {result.fertileDays.map((date, index) => (
                          <div key={index} className="text-primary-700 dark:text-primary-300 font-medium">
                            {formatShortDate(date)}
                          </div>
                        ))}
                      </div>
                      <p className="text-sm text-primary-600 dark:text-primary-400 mt-4">
                        Highest chance of conception during these days
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Symptoms Summary */}
              {Object.values(symptoms).some(s => s) && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-center">Current Symptoms</CardTitle>
                  </CardHeader>
                  <CardContent className="p-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {Object.entries(symptoms)
                        .filter(([_, checked]) => checked)
                        .map(([symptom]) => (
                          <div key={symptom} className="bg-gray-100 dark:bg-gray-800 rounded-lg p-3 text-center">
                            <p className="text-sm font-medium text-gray-900 dark:text-gray-100 capitalize">
                              {symptom.replace(/([A-Z])/g, ' $1').trim()}
                            </p>
                          </div>
                        ))}
                    </div>
                    
                    <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900 rounded-lg">
                      <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">
                        Tips for {result.phase} Phase:
                      </h4>
                      {result.phase === "Menstrual" && (
                        <ul className="text-sm text-blue-700 dark:text-blue-300 list-disc list-inside">
                          <li>Stay hydrated and rest when needed</li>
                          <li>Use heat therapy for cramps</li>
                          <li>Eat iron-rich foods</li>
                        </ul>
                      )}
                      {result.phase === "Follicular" && (
                        <ul className="text-sm text-blue-700 dark:text-blue-300 list-disc list-inside">
                          <li>Great time to start new projects</li>
                          <li>Energy levels are rising</li>
                          <li>Perfect for intense workouts</li>
                        </ul>
                      )}
                      {result.phase === "Ovulation" && (
                        <ul className="text-sm text-blue-700 dark:text-blue-300 list-disc list-inside">
                          <li>Peak fertility time</li>
                          <li>You may feel more social and confident</li>
                          <li>Good time for important conversations</li>
                        </ul>
                      )}
                      {result.phase === "Luteal" && (
                        <ul className="text-sm text-blue-700 dark:text-blue-300 list-disc list-inside">
                          <li>Focus on self-care and relaxation</li>
                          <li>Limit caffeine to reduce mood swings</li>
                          <li>Practice stress management techniques</li>
                        </ul>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          )}

          {/* Educational Content */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Understanding Your Menstrual Cycle</h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">The Four Phases</h3>
                  <div className="space-y-4">
                    <div className="flex items-start">
                      <Droplets className="h-6 w-6 text-red-500 mt-1 mr-3" />
                      <div>
                        <p className="font-medium text-gray-900 dark:text-gray-100">Menstrual (Days 1-5)</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Uterine lining sheds</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <Sun className="h-6 w-6 text-yellow-500 mt-1 mr-3" />
                      <div>
                        <p className="font-medium text-gray-900 dark:text-gray-100">Follicular (Days 1-13)</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Egg matures in ovary</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <Heart className="h-6 w-6 text-primary-500 mt-1 mr-3" />
                      <div>
                        <p className="font-medium text-gray-900 dark:text-gray-100">Ovulation (Day 14)</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Egg is released</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <Moon className="h-6 w-6 text-purple-500 mt-1 mr-3" />
                      <div>
                        <p className="font-medium text-gray-900 dark:text-gray-100">Luteal (Days 15-28)</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Uterine lining thickens</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Tracking Benefits</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400 mb-4">
                    <li>Predict period and ovulation dates</li>
                    <li>Identify fertility windows</li>
                    <li>Monitor cycle irregularities</li>
                    <li>Plan activities around your cycle</li>
                    <li>Better understand mood and energy changes</li>
                  </ul>
                  
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">When to See a Doctor</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400">
                    <li>Cycles shorter than 21 or longer than 35 days</li>
                    <li>Severe pain or heavy bleeding</li>
                    <li>Irregular cycles for several months</li>
                    <li>Missed periods (not due to pregnancy)</li>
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
