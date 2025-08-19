import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import SEO from "@/components/SEO";
import AdSenseSlot from "@/components/AdSenseSlot";
import { Heart, Calendar, Baby } from "lucide-react";

interface OvulationResult {
  ovulationDate: Date;
  fertileDays: Date[];
  nextPeriod: Date;
  bestDays: Date[];
  cycleDay: number;
}

export default function OvulationCalculator() {
  const [lastPeriod, setLastPeriod] = useState("");
  const [cycleLength, setCycleLength] = useState("28");
  const [result, setResult] = useState<OvulationResult | null>(null);

  const calculateOvulation = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!lastPeriod) return;

    const lastPeriodDate = new Date(lastPeriod);
    const cycleLengthNum = parseInt(cycleLength);
    
    // Ovulation typically occurs 14 days before the next period
    const ovulationDate = new Date(lastPeriodDate);
    ovulationDate.setDate(lastPeriodDate.getDate() + cycleLengthNum - 14);
    
    // Fertile window is typically 6 days (5 days before ovulation + ovulation day)
    const fertileDays: Date[] = [];
    for (let i = -5; i <= 0; i++) {
      const fertileDay = new Date(ovulationDate);
      fertileDay.setDate(ovulationDate.getDate() + i);
      fertileDays.push(fertileDay);
    }
    
    // Best conception days (2 days before ovulation + ovulation day)
    const bestDays: Date[] = [];
    for (let i = -2; i <= 0; i++) {
      const bestDay = new Date(ovulationDate);
      bestDay.setDate(ovulationDate.getDate() + i);
      bestDays.push(bestDay);
    }
    
    // Next period date
    const nextPeriod = new Date(lastPeriodDate);
    nextPeriod.setDate(lastPeriodDate.getDate() + cycleLengthNum);
    
    // Current cycle day
    const today = new Date();
    const daysDiff = Math.floor((today.getTime() - lastPeriodDate.getTime()) / (1000 * 60 * 60 * 24));
    const cycleDay = daysDiff + 1;

    setResult({
      ovulationDate,
      fertileDays,
      nextPeriod,
      bestDays,
      cycleDay: cycleDay > 0 ? cycleDay : 1
    });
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

  return (
    <>
      <SEO
        title="Ovulation Calculator - Track Your Fertility Window"
        description="Free ovulation calculator to track your fertility window and ovulation dates. Predict your most fertile days to increase chances of conception."
        keywords="ovulation calculator, fertility tracker, conception calculator, fertile days, ovulation prediction"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <Heart className="h-16 w-16 text-primary-500 mx-auto mb-4" />
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              Ovulation Calculator
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Track your fertility window and find your most fertile days to maximize your chances of conception
            </p>
          </div>

          {/* Calculator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-center">Calculate Your Ovulation</CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <form onSubmit={calculateOvulation} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Last Period Date */}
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
                    <p className="text-xs text-gray-500 mt-1">Typical range: 21-35 days (average 28 days)</p>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-primary-500 hover:bg-primary-600 text-white py-3 rounded-lg font-semibold"
                >
                  Calculate Ovulation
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
              {/* Main Results */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="border-l-4 border-l-primary-500">
                  <CardContent className="p-6 text-center">
                    <Heart className="h-12 w-12 text-primary-500 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Ovulation Day</h3>
                    <p className="text-xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                      {formatShortDate(result.ovulationDate)}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Most likely day</p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-green-500">
                  <CardContent className="p-6 text-center">
                    <Calendar className="h-12 w-12 text-green-500 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Current Cycle Day</h3>
                    <p className="text-xl font-bold text-green-600 dark:text-green-400 mb-2">
                      Day {result.cycleDay}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Of {cycleLength} day cycle</p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-purple-500">
                  <CardContent className="p-6 text-center">
                    <Baby className="h-12 w-12 text-purple-500 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Next Period</h3>
                    <p className="text-xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                      {formatShortDate(result.nextPeriod)}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Expected date</p>
                  </CardContent>
                </Card>
              </div>

              {/* Fertile Window */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-center">Your Fertility Window</CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Best Days for Conception */}
                    <div className="text-center">
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                        Best Days for Conception
                      </h3>
                      <div className="bg-green-50 dark:bg-green-900 rounded-lg p-6">
                        <div className="space-y-2">
                          {result.bestDays.map((date, index) => (
                            <div key={index} className="text-green-700 dark:text-green-300 font-medium">
                              {formatDate(date)}
                            </div>
                          ))}
                        </div>
                        <p className="text-sm text-green-600 dark:text-green-400 mt-4">
                          Highest chance of conception
                        </p>
                      </div>
                    </div>

                    {/* Fertile Days */}
                    <div className="text-center">
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                        All Fertile Days
                      </h3>
                      <div className="bg-yellow-50 dark:bg-yellow-900 rounded-lg p-6">
                        <div className="space-y-1">
                          {result.fertileDays.map((date, index) => (
                            <div key={index} className="text-yellow-700 dark:text-yellow-300 text-sm">
                              {formatShortDate(date)}
                            </div>
                          ))}
                        </div>
                        <p className="text-sm text-yellow-600 dark:text-yellow-400 mt-4">
                          6-day fertility window
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Calendar Visualization */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-center">Cycle Calendar</CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="text-center">
                    <div className="inline-flex items-center space-x-8 text-sm">
                      <div className="flex items-center">
                        <div className="w-4 h-4 bg-red-500 rounded mr-2"></div>
                        <span>Period</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-4 h-4 bg-yellow-500 rounded mr-2"></div>
                        <span>Fertile Days</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-4 h-4 bg-green-500 rounded mr-2"></div>
                        <span>Best Days</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-4 h-4 bg-primary-500 rounded mr-2"></div>
                        <span>Ovulation</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Educational Content */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Understanding Ovulation</h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">What is Ovulation?</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Ovulation is when a mature egg is released from the ovary and travels down the fallopian tube, where it can be fertilized by sperm.
                  </p>
                  
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Signs of Ovulation</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400">
                    <li>Change in cervical mucus (clearer, stretchy)</li>
                    <li>Slight increase in basal body temperature</li>
                    <li>Mild pelvic or abdominal pain</li>
                    <li>Breast tenderness</li>
                    <li>Increased sex drive</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Maximizing Conception</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400 mb-4">
                    <li>Have intercourse every other day during fertile window</li>
                    <li>Focus on the 2-3 days before ovulation</li>
                    <li>Maintain a healthy lifestyle</li>
                    <li>Track your cycle for several months</li>
                    <li>Consider ovulation predictor kits</li>
                  </ul>
                  
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Important Notes</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400">
                    <li>This is an estimate based on average cycles</li>
                    <li>Actual ovulation may vary by 1-2 days</li>
                    <li>Stress and illness can affect timing</li>
                    <li>Consult a doctor if trying for over 12 months</li>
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
