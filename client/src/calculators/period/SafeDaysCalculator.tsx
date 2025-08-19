import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import SEO from "@/components/SEO";
import AdSenseSlot from "@/components/AdSenseSlot";
import { Shield, Calendar, Heart, AlertTriangle, Info } from "lucide-react";

interface SafeDaysResult {
  lastPeriod: Date;
  nextPeriod: Date;
  cycleLength: number;
  ovulationDate: Date;
  fertileDays: Date[];
  safeDaysBefore: Date[];
  safeDaysAfter: Date[];
  currentPhase: string;
  reliability: string;
  riskLevel: string;
}

export default function SafeDaysCalculator() {
  const [lastPeriod, setLastPeriod] = useState("");
  const [cycleLength, setCycleLength] = useState("28");
  const [result, setResult] = useState<SafeDaysResult | null>(null);

  const calculateSafeDays = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!lastPeriod) return;

    const lastPeriodDate = new Date(lastPeriod);
    const cycleLengthNum = parseInt(cycleLength);
    
    // Calculate next period
    const nextPeriod = new Date(lastPeriodDate);
    nextPeriod.setDate(lastPeriodDate.getDate() + cycleLengthNum);
    
    // Calculate ovulation (14 days before next period)
    const ovulationDate = new Date(nextPeriod);
    ovulationDate.setDate(nextPeriod.getDate() - 14);
    
    // Calculate fertile window (5 days before ovulation + ovulation day + 1 day after)
    const fertileDays: Date[] = [];
    for (let i = -5; i <= 1; i++) {
      const fertileDay = new Date(ovulationDate);
      fertileDay.setDate(ovulationDate.getDate() + i);
      fertileDays.push(fertileDay);
    }
    
    // Calculate safe days before ovulation (days 1-7 of cycle, avoiding fertile window)
    const safeDaysBefore: Date[] = [];
    for (let i = 0; i < 7; i++) {
      const safeDay = new Date(lastPeriodDate);
      safeDay.setDate(lastPeriodDate.getDate() + i);
      
      // Only include if not in fertile window
      const isInFertileWindow = fertileDays.some(fertileDay => 
        fertileDay.toDateString() === safeDay.toDateString()
      );
      
      if (!isInFertileWindow) {
        safeDaysBefore.push(safeDay);
      }
    }
    
    // Calculate safe days after ovulation (from 3 days post-ovulation to next period)
    const safeDaysAfter: Date[] = [];
    const safeStartAfter = new Date(ovulationDate);
    safeStartAfter.setDate(ovulationDate.getDate() + 3);
    
    let currentDay = new Date(safeStartAfter);
    while (currentDay < nextPeriod) {
      safeDaysAfter.push(new Date(currentDay));
      currentDay.setDate(currentDay.getDate() + 1);
    }
    
    // Determine current phase
    const today = new Date();
    const daysSinceLastPeriod = Math.floor((today.getTime() - lastPeriodDate.getTime()) / (1000 * 60 * 60 * 24));
    const cycleDay = (daysSinceLastPeriod % cycleLengthNum) + 1;
    
    let currentPhase: string;
    let riskLevel: string;
    
    if (cycleDay <= 5) {
      currentPhase = "Menstrual Phase";
      riskLevel = "Low";
    } else if (cycleDay <= 10) {
      currentPhase = "Pre-Ovulatory Safe Period";
      riskLevel = "Low";
    } else if (cycleDay <= 18) {
      currentPhase = "Fertile Window";
      riskLevel = "High";
    } else {
      currentPhase = "Post-Ovulatory Safe Period";
      riskLevel = "Low";
    }
    
    // Determine reliability
    let reliability: string;
    if (cycleLengthNum >= 26 && cycleLengthNum <= 32) {
      reliability = "Moderate";
    } else {
      reliability = "Low";
    }

    setResult({
      lastPeriod: lastPeriodDate,
      nextPeriod,
      cycleLength: cycleLengthNum,
      ovulationDate,
      fertileDays,
      safeDaysBefore,
      safeDaysAfter,
      currentPhase,
      reliability,
      riskLevel
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric'
    });
  };

  const formatLongDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <>
      <SEO
        title="Safe Days Calculator - Natural Family Planning Calendar"
        description="Calculate your safe days for natural family planning. Track fertile and safe periods in your menstrual cycle for natural contraception methods."
        keywords="safe days calculator, natural family planning, fertility awareness, safe period calculator, natural contraception"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <Shield className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              Safe Days Calculator
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Calculate your safe days for natural family planning based on your menstrual cycle
            </p>
          </div>

          {/* Important Notice */}
          <Card className="mb-8 border-yellow-200 dark:border-yellow-800 bg-yellow-50 dark:bg-yellow-900/20">
            <CardContent className="p-6">
              <div className="flex items-start">
                <AlertTriangle className="h-6 w-6 text-yellow-600 dark:text-yellow-400 mt-1 mr-3 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">Important Medical Disclaimer</h3>
                  <p className="text-yellow-700 dark:text-yellow-300 text-sm">
                    This calculator is for educational purposes only and should not be used as the sole method of contraception. The rhythm method has a high failure rate. Always consult with healthcare providers about contraception options.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Calculator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-center">Calculate Your Safe Days</CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <form onSubmit={calculateSafeDays} className="space-y-6">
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
                    <p className="text-xs text-gray-500 mt-1">Most accurate for regular cycles (26-32 days)</p>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-primary-500 hover:bg-primary-600 text-white py-3 rounded-lg font-semibold"
                >
                  Calculate Safe Days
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
              {/* Current Status */}
              <Card className={`border-l-4 ${result.riskLevel === 'High' ? 'border-l-red-500' : 'border-l-green-500'}`}>
                <CardContent className="p-8">
                  <div className="text-center">
                    {result.riskLevel === 'High' ? (
                      <AlertTriangle className="h-16 w-16 text-red-500 mx-auto mb-4" />
                    ) : (
                      <Shield className="h-16 w-16 text-green-500 mx-auto mb-4" />
                    )}
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                      Current Phase: {result.currentPhase}
                    </h2>
                    <p className={`text-xl font-semibold mb-4 ${result.riskLevel === 'High' ? 'text-red-600 dark:text-red-400' : 'text-green-600 dark:text-green-400'}`}>
                      Risk Level: {result.riskLevel}
                    </p>
                    <p className="text-gray-600 dark:text-gray-400">
                      Method Reliability: {result.reliability} (based on cycle regularity)
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Key Dates */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-l-4 border-l-primary-500">
                  <CardContent className="p-6 text-center">
                    <Heart className="h-12 w-12 text-primary-500 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Ovulation Date</h3>
                    <p className="text-xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                      {formatDate(result.ovulationDate)}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Estimated ovulation</p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-purple-500">
                  <CardContent className="p-6 text-center">
                    <Calendar className="h-12 w-12 text-purple-500 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Next Period</h3>
                    <p className="text-xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                      {formatDate(result.nextPeriod)}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Expected date</p>
                  </CardContent>
                </Card>
              </div>

              {/* Safe Days and Fertile Window */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Fertile Days (High Risk) */}
                <Card className="border-l-4 border-l-red-500">
                  <CardHeader>
                    <CardTitle className="text-red-600 dark:text-red-400 flex items-center">
                      <AlertTriangle className="h-5 w-5 mr-2" />
                      High Risk Days
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-red-50 dark:bg-red-900 rounded-lg p-4 mb-4">
                      <h4 className="font-semibold text-red-800 dark:text-red-200 mb-2">Fertile Window</h4>
                      <div className="grid grid-cols-2 gap-2">
                        {result.fertileDays.map((date, index) => (
                          <div key={index} className="text-red-700 dark:text-red-300 text-sm">
                            {formatDate(date)}
                          </div>
                        ))}
                      </div>
                      <p className="text-xs text-red-600 dark:text-red-400 mt-2">
                        Avoid unprotected intercourse during these days
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Safe Days (Low Risk) */}
                <Card className="border-l-4 border-l-green-500">
                  <CardHeader>
                    <CardTitle className="text-green-600 dark:text-green-400 flex items-center">
                      <Shield className="h-5 w-5 mr-2" />
                      Lower Risk Days
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {/* Pre-Ovulatory Safe Days */}
                      {result.safeDaysBefore.length > 0 && (
                        <div className="bg-green-50 dark:bg-green-900 rounded-lg p-4">
                          <h4 className="font-semibold text-green-800 dark:text-green-200 mb-2">Pre-Ovulatory</h4>
                          <div className="grid grid-cols-2 gap-1">
                            {result.safeDaysBefore.map((date, index) => (
                              <div key={index} className="text-green-700 dark:text-green-300 text-sm">
                                {formatDate(date)}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Post-Ovulatory Safe Days */}
                      <div className="bg-green-50 dark:bg-green-900 rounded-lg p-4">
                        <h4 className="font-semibold text-green-800 dark:text-green-200 mb-2">Post-Ovulatory</h4>
                        <div className="grid grid-cols-2 gap-1">
                          {result.safeDaysAfter.slice(0, 8).map((date, index) => (
                            <div key={index} className="text-green-700 dark:text-green-300 text-sm">
                              {formatDate(date)}
                            </div>
                          ))}
                        </div>
                        <p className="text-xs text-green-600 dark:text-green-400 mt-2">
                          Generally more reliable than pre-ovulatory days
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Reliability Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-center">Method Effectiveness & Limitations</CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Effectiveness Rates</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded">
                          <span className="font-medium">Perfect Use:</span>
                          <span className="text-orange-600 dark:text-orange-400">75-80%</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded">
                          <span className="font-medium">Typical Use:</span>
                          <span className="text-red-600 dark:text-red-400">76%</span>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          This means 20-24 out of 100 women using this method will become pregnant each year.
                        </p>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Important Factors</h3>
                      <ul className="space-y-2 text-gray-600 dark:text-gray-400 text-sm">
                        <li>• Cycle regularity greatly affects accuracy</li>
                        <li>• Stress, illness, and lifestyle changes can affect ovulation</li>
                        <li>• Sperm can survive up to 5 days</li>
                        <li>• Ovulation timing can vary</li>
                        <li>• Not effective against STIs</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Educational Content */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Understanding the Rhythm Method</h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">How It Works</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    The rhythm method is based on tracking your menstrual cycle to predict fertile and infertile days. It assumes ovulation occurs 14 days before your next period.
                  </p>
                  
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Who Should Consider This Method</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400">
                    <li>Women with very regular cycles</li>
                    <li>Those who cannot use hormonal methods</li>
                    <li>Couples comfortable with moderate pregnancy risk</li>
                    <li>Those seeking natural family planning methods</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Improving Accuracy</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400 mb-4">
                    <li>Track cycles for 8-12 months before relying on method</li>
                    <li>Combine with basal body temperature tracking</li>
                    <li>Monitor cervical mucus changes</li>
                    <li>Use ovulation predictor kits</li>
                    <li>Avoid during cycle irregularities</li>
                  </ul>
                  
                  <div className="bg-red-50 dark:bg-red-900 border border-red-200 dark:border-red-700 rounded-lg p-4">
                    <p className="text-sm text-red-800 dark:text-red-200">
                      <Info className="h-4 w-4 inline mr-2" />
                      <strong>Remember:</strong> This method has a high failure rate. Consider more reliable contraception if pregnancy prevention is crucial.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
