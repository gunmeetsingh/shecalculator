import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import SEO from "@/components/SEO";
import AdSenseSlot from "@/components/AdSenseSlot";
import { Clock, Plus, Minus, TrendingUp, Calendar } from "lucide-react";

interface CycleData {
  date: string;
  length: number;
}

interface CycleLengthResult {
  averageLength: number;
  shortestCycle: number;
  longestCycle: number;
  variability: number;
  regularity: string;
  nextPeriodPrediction: Date;
  recommendations: string[];
}

export default function CycleLengthCalculator() {
  const [cycles, setCycles] = useState<CycleData[]>([
    { date: "", length: 0 }
  ]);
  const [result, setResult] = useState<CycleLengthResult | null>(null);

  const addCycle = () => {
    setCycles([...cycles, { date: "", length: 0 }]);
  };

  const removeCycle = (index: number) => {
    if (cycles.length > 1) {
      setCycles(cycles.filter((_, i) => i !== index));
    }
  };

  const updateCycle = (index: number, field: keyof CycleData, value: string | number) => {
    const newCycles = [...cycles];
    newCycles[index] = { ...newCycles[index], [field]: value };
    setCycles(newCycles);
  };

  const calculateCycleLength = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Filter out empty cycles
    const validCycles = cycles.filter(cycle => cycle.date && cycle.length > 0);
    
    if (validCycles.length < 2) return;

    // Calculate statistics
    const lengths = validCycles.map(cycle => cycle.length);
    const averageLength = lengths.reduce((sum, length) => sum + length, 0) / lengths.length;
    const shortestCycle = Math.min(...lengths);
    const longestCycle = Math.max(...lengths);
    
    // Calculate variability (standard deviation)
    const variance = lengths.reduce((sum, length) => sum + Math.pow(length - averageLength, 2), 0) / lengths.length;
    const variability = Math.sqrt(variance);
    
    // Determine regularity
    let regularity: string;
    if (variability <= 2) {
      regularity = "Very Regular";
    } else if (variability <= 5) {
      regularity = "Regular";
    } else if (variability <= 7) {
      regularity = "Somewhat Irregular";
    } else {
      regularity = "Irregular";
    }
    
    // Predict next period (based on last cycle date + average length)
    const lastCycleDate = new Date(validCycles[validCycles.length - 1].date);
    const nextPeriodPrediction = new Date(lastCycleDate);
    nextPeriodPrediction.setDate(lastCycleDate.getDate() + Math.round(averageLength));
    
    // Generate recommendations
    const recommendations: string[] = [];
    
    if (averageLength < 21) {
      recommendations.push("Your cycles are shorter than average. Consider consulting a healthcare provider.");
    } else if (averageLength > 35) {
      recommendations.push("Your cycles are longer than average. This may be normal for you, but consider discussing with a doctor.");
    }
    
    if (variability > 7) {
      recommendations.push("Your cycles show high variability. Track factors like stress, diet, and exercise that might affect regularity.");
    }
    
    if (longestCycle - shortestCycle > 20) {
      recommendations.push("There's a significant difference between your shortest and longest cycles. Consider keeping a detailed symptom diary.");
    }
    
    if (recommendations.length === 0) {
      recommendations.push("Your cycles appear to be within normal ranges. Continue tracking for optimal health awareness.");
    }
    
    setResult({
      averageLength: Math.round(averageLength * 10) / 10,
      shortestCycle,
      longestCycle,
      variability: Math.round(variability * 10) / 10,
      regularity,
      nextPeriodPrediction,
      recommendations
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <>
      <SEO
        title="Menstrual Cycle Length Calculator - Track Your Average Cycle"
        description="Calculate your average menstrual cycle length and track cycle regularity. Analyze your cycle patterns and get personalized recommendations."
        keywords="cycle length calculator, menstrual cycle tracking, cycle regularity, period length, cycle analysis"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <Clock className="h-16 w-16 text-primary-500 mx-auto mb-4" />
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              Cycle Length Calculator
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Calculate your average menstrual cycle length and analyze your cycle patterns for better health tracking
            </p>
          </div>

          {/* Calculator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-center">Enter Your Cycle Data</CardTitle>
              <p className="text-center text-sm text-gray-600 dark:text-gray-400">
                Enter at least 2-3 recent cycles for accurate results
              </p>
            </CardHeader>
            <CardContent className="p-8">
              <form onSubmit={calculateCycleLength} className="space-y-6">
                <div className="space-y-4">
                  {cycles.map((cycle, index) => (
                    <div key={index} className="flex items-end gap-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <div className="flex-1">
                        <Label htmlFor={`date-${index}`} className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                          Period Start Date {index + 1}
                        </Label>
                        <Input
                          type="date"
                          id={`date-${index}`}
                          value={cycle.date}
                          onChange={(e) => updateCycle(index, 'date', e.target.value)}
                          required
                          max={new Date().toISOString().split('T')[0]}
                        />
                      </div>
                      
                      <div className="flex-1">
                        <Label htmlFor={`length-${index}`} className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                          Cycle Length (days)
                        </Label>
                        <Input
                          type="number"
                          id={`length-${index}`}
                          value={cycle.length || ""}
                          onChange={(e) => updateCycle(index, 'length', parseInt(e.target.value) || 0)}
                          min="15"
                          max="50"
                          placeholder="e.g., 28"
                          required
                        />
                      </div>
                      
                      <div className="flex gap-2">
                        {cycles.length > 1 && (
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => removeCycle(index)}
                            className="text-red-600 border-red-600 hover:bg-red-50"
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex justify-center">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={addCycle}
                    className="flex items-center"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Another Cycle
                  </Button>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-primary-500 hover:bg-primary-600 text-white py-3 rounded-lg font-semibold"
                >
                  Calculate Average Cycle Length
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
              {/* Main Statistics */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="border-l-4 border-l-primary-500">
                  <CardContent className="p-6 text-center">
                    <TrendingUp className="h-12 w-12 text-primary-500 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Average Length</h3>
                    <p className="text-2xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                      {result.averageLength} days
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Your cycle average</p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-blue-500">
                  <CardContent className="p-6 text-center">
                    <Clock className="h-12 w-12 text-blue-500 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Shortest Cycle</h3>
                    <p className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                      {result.shortestCycle} days
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Minimum length</p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-green-500">
                  <CardContent className="p-6 text-center">
                    <Clock className="h-12 w-12 text-green-500 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Longest Cycle</h3>
                    <p className="text-2xl font-bold text-green-600 dark:text-green-400 mb-2">
                      {result.longestCycle} days
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Maximum length</p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-purple-500">
                  <CardContent className="p-6 text-center">
                    <Calendar className="h-12 w-12 text-purple-500 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Regularity</h3>
                    <p className="text-lg font-bold text-purple-600 dark:text-purple-400 mb-2">
                      {result.regularity}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">±{result.variability} days</p>
                  </CardContent>
                </Card>
              </div>

              {/* Next Period Prediction */}
              <Card className="border-l-4 border-l-primary-500">
                <CardContent className="p-8">
                  <div className="text-center">
                    <Calendar className="h-16 w-16 text-primary-500 mx-auto mb-4" />
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                      Next Period Prediction
                    </h2>
                    <p className="text-xl text-primary-600 dark:text-primary-400 mb-4">
                      {formatDate(result.nextPeriodPrediction)}
                    </p>
                    <p className="text-gray-600 dark:text-gray-400">
                      Based on your average cycle length of {result.averageLength} days
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Cycle Analysis */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-center">Cycle Analysis & Recommendations</CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Cycle Ranges */}
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                        Cycle Length Ranges
                      </h3>
                      <div className="space-y-3">
                        <div className={`p-3 rounded-lg ${
                          result.averageLength >= 21 && result.averageLength <= 35 
                            ? 'bg-green-50 dark:bg-green-900 border border-green-200 dark:border-green-700' 
                            : 'bg-gray-50 dark:bg-gray-800'
                        }`}>
                          <div className="flex justify-between items-center">
                            <span className="font-medium text-gray-900 dark:text-gray-100">Normal Range:</span>
                            <span className="text-green-600 dark:text-green-400">21-35 days</span>
                          </div>
                        </div>
                        
                        <div className={`p-3 rounded-lg ${
                          result.averageLength < 21
                            ? 'bg-blue-50 dark:bg-blue-900 border border-blue-200 dark:border-blue-700' 
                            : 'bg-gray-50 dark:bg-gray-800'
                        }`}>
                          <div className="flex justify-between items-center">
                            <span className="font-medium text-gray-900 dark:text-gray-100">Short Cycles:</span>
                            <span className="text-blue-600 dark:text-blue-400">Less than 21 days</span>
                          </div>
                        </div>
                        
                        <div className={`p-3 rounded-lg ${
                          result.averageLength > 35
                            ? 'bg-orange-50 dark:bg-orange-900 border border-orange-200 dark:border-orange-700' 
                            : 'bg-gray-50 dark:bg-gray-800'
                        }`}>
                          <div className="flex justify-between items-center">
                            <span className="font-medium text-gray-900 dark:text-gray-100">Long Cycles:</span>
                            <span className="text-orange-600 dark:text-orange-400">More than 35 days</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900 rounded-lg">
                        <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">
                          Your Cycle: {result.averageLength} days
                        </h4>
                        <p className="text-sm text-blue-700 dark:text-blue-300">
                          Variability: ±{result.variability} days ({result.regularity})
                        </p>
                      </div>
                    </div>

                    {/* Recommendations */}
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                        Personalized Recommendations
                      </h3>
                      <div className="space-y-3">
                        {result.recommendations.map((recommendation, index) => (
                          <div key={index} className="p-3 bg-yellow-50 dark:bg-yellow-900 rounded-lg border border-yellow-200 dark:border-yellow-700">
                            <p className="text-sm text-yellow-800 dark:text-yellow-200">
                              {recommendation}
                            </p>
                          </div>
                        ))}
                      </div>
                      
                      <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                          Continue Tracking
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Keep recording your cycles for 3-6 months to get the most accurate picture of your menstrual health.
                        </p>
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
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Understanding Cycle Length</h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">What is Cycle Length?</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Menstrual cycle length is counted from the first day of your period to the day before your next period starts. The average cycle is 28 days, but normal cycles can range from 21 to 35 days.
                  </p>
                  
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Factors That Affect Cycle Length</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400">
                    <li>Age and life stage</li>
                    <li>Stress levels</li>
                    <li>Weight changes</li>
                    <li>Exercise intensity</li>
                    <li>Hormonal changes</li>
                    <li>Medical conditions</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Why Track Cycle Length?</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400 mb-4">
                    <li>Predict future periods</li>
                    <li>Identify irregularities early</li>
                    <li>Plan for fertility or contraception</li>
                    <li>Monitor overall health</li>
                    <li>Prepare for doctor visits</li>
                  </ul>
                  
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">When to See a Doctor</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400">
                    <li>Sudden changes in cycle length</li>
                    <li>Cycles consistently shorter than 21 days</li>
                    <li>Cycles consistently longer than 35 days</li>
                    <li>Irregular cycles for several months</li>
                    <li>Severe pain or unusual symptoms</li>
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
