import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import SEO from "@/components/SEO";
import AdSenseSlot from "@/components/AdSenseSlot";
import { Baby, Calendar, Clock, Info } from "lucide-react";

interface DueDateResult {
  dueDate: Date;
  conceptionDate: Date;
  currentWeek: number;
  currentDay: number;
  trimester: number;
  milestones: {
    week: number;
    date: Date;
    event: string;
  }[];
}

export default function DueDateCalculator() {
  const [lastPeriod, setLastPeriod] = useState("");
  const [cycleLength, setCycleLength] = useState("28");
  const [calculationType, setCalculationType] = useState("lmp");
  const [conceptionDate, setConceptionDate] = useState("");
  const [result, setResult] = useState<DueDateResult | null>(null);

  const calculateDueDate = (e: React.FormEvent) => {
    e.preventDefault();
    
    let estimatedDueDate: Date;
    let estimatedConceptionDate: Date;

    if (calculationType === "lmp" && lastPeriod) {
      const lmpDate = new Date(lastPeriod);
      // Naegele's rule: LMP + 280 days (40 weeks)
      estimatedDueDate = new Date(lmpDate);
      estimatedDueDate.setDate(lmpDate.getDate() + 280);
      
      // Conception typically occurs 14 days after LMP
      estimatedConceptionDate = new Date(lmpDate);
      estimatedConceptionDate.setDate(lmpDate.getDate() + 14);
    } else if (calculationType === "conception" && conceptionDate) {
      estimatedConceptionDate = new Date(conceptionDate);
      // Due date is 266 days from conception
      estimatedDueDate = new Date(estimatedConceptionDate);
      estimatedDueDate.setDate(estimatedConceptionDate.getDate() + 266);
    } else {
      return;
    }

    // Calculate current week and day
    const today = new Date();
    const daysSinceConception = Math.floor((today.getTime() - estimatedConceptionDate.getTime()) / (1000 * 60 * 60 * 24));
    const currentWeek = Math.floor(daysSinceConception / 7) + 1;
    const currentDay = (daysSinceConception % 7) + 1;
    
    // Determine trimester
    let trimester = 1;
    if (currentWeek > 12) trimester = 2;
    if (currentWeek > 28) trimester = 3;

    // Important milestones
    const milestones = [
      { week: 4, event: "Missed period" },
      { week: 6, event: "Heartbeat detectable" },
      { week: 8, event: "First prenatal visit" },
      { week: 12, event: "End of first trimester" },
      { week: 16, event: "Gender may be determined" },
      { week: 20, event: "Anatomy scan" },
      { week: 24, event: "Viability milestone" },
      { week: 28, event: "Third trimester begins" },
      { week: 32, event: "Baby's bones hardening" },
      { week: 36, event: "Baby considered full-term soon" },
      { week: 40, event: "Due date" }
    ].map(milestone => {
      const milestoneDate = new Date(estimatedConceptionDate);
      milestoneDate.setDate(estimatedConceptionDate.getDate() + (milestone.week * 7));
      return {
        ...milestone,
        date: milestoneDate
      };
    });

    setResult({
      dueDate: estimatedDueDate,
      conceptionDate: estimatedConceptionDate,
      currentWeek: Math.max(1, currentWeek),
      currentDay: Math.max(1, currentDay),
      trimester,
      milestones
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

  return (
    <>
      <SEO
        title="Pregnancy Due Date Calculator - Calculate Your Baby's Due Date"
        description="Free pregnancy due date calculator. Calculate your baby's due date and track pregnancy milestones. Get accurate results based on your last period or conception date."
        keywords="due date calculator, pregnancy calculator, baby due date, pregnancy tracker, conception date"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <Baby className="h-16 w-16 text-purple-500 mx-auto mb-4" />
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              Pregnancy Due Date Calculator
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Calculate your baby's due date and track important pregnancy milestones throughout your journey
            </p>
          </div>

          {/* Calculator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-center">Calculate Your Due Date</CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <form onSubmit={calculateDueDate} className="space-y-6">
                {/* Calculation Type */}
                <div>
                  <Label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Calculate Based On
                  </Label>
                  <Select value={calculationType} onValueChange={setCalculationType}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="lmp">Last Menstrual Period (LMP)</SelectItem>
                      <SelectItem value="conception">Conception Date</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {calculationType === "lmp" ? (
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
                ) : (
                  <div>
                    <Label htmlFor="conceptionDate" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Conception Date *
                    </Label>
                    <Input
                      type="date"
                      id="conceptionDate"
                      value={conceptionDate}
                      onChange={(e) => setConceptionDate(e.target.value)}
                      required
                      max={new Date().toISOString().split('T')[0]}
                    />
                  </div>
                )}

                <Button
                  type="submit"
                  className="w-full bg-primary-500 hover:bg-primary-600 text-white py-3 rounded-lg font-semibold"
                >
                  Calculate Due Date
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
                <Card className="border-l-4 border-l-purple-500">
                  <CardContent className="p-6 text-center">
                    <Baby className="h-12 w-12 text-purple-500 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Due Date</h3>
                    <p className="text-xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                      {formatDate(result.dueDate)}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Estimated delivery</p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-primary-500">
                  <CardContent className="p-6 text-center">
                    <Calendar className="h-12 w-12 text-primary-500 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Current Week</h3>
                    <p className="text-xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                      {result.currentWeek} weeks, {result.currentDay} days
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Pregnancy progress</p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-green-500">
                  <CardContent className="p-6 text-center">
                    <Clock className="h-12 w-12 text-green-500 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Trimester</h3>
                    <p className="text-xl font-bold text-green-600 dark:text-green-400 mb-2">
                      {result.trimester}{result.trimester === 1 ? 'st' : result.trimester === 2 ? 'nd' : 'rd'}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Current stage</p>
                  </CardContent>
                </Card>
              </div>

              {/* Pregnancy Milestones */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-center">Pregnancy Milestones</CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-4">
                    {result.milestones.map((milestone, index) => {
                      const isPast = new Date() > milestone.date;
                      const isCurrent = result.currentWeek === milestone.week;
                      
                      return (
                        <div 
                          key={index} 
                          className={`flex items-center p-4 rounded-lg ${
                            isCurrent 
                              ? 'bg-primary-50 dark:bg-primary-900 border border-primary-200 dark:border-primary-700' 
                              : isPast 
                                ? 'bg-green-50 dark:bg-green-900' 
                                : 'bg-gray-50 dark:bg-gray-800'
                          }`}
                        >
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-4 ${
                            isCurrent
                              ? 'bg-primary-500 text-white'
                              : isPast
                                ? 'bg-green-500 text-white'
                                : 'bg-gray-300 dark:bg-gray-600 text-gray-700 dark:text-gray-300'
                          }`}>
                            <span className="text-sm font-semibold">{milestone.week}</span>
                          </div>
                          <div className="flex-1">
                            <p className={`font-medium ${
                              isCurrent 
                                ? 'text-primary-700 dark:text-primary-300' 
                                : 'text-gray-900 dark:text-gray-100'
                            }`}>
                              Week {milestone.week}: {milestone.event}
                            </p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {milestone.date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                            </p>
                          </div>
                          {isCurrent && (
                            <span className="text-primary-600 dark:text-primary-400 text-sm font-semibold">Current</span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Educational Content */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Understanding Your Due Date</h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">How Due Dates Are Calculated</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Due dates are typically calculated using Naegele's Rule, which adds 280 days (40 weeks) to the first day of your last menstrual period.
                  </p>
                  
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Pregnancy Trimesters</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400">
                    <li><strong>First Trimester:</strong> Weeks 1-12</li>
                    <li><strong>Second Trimester:</strong> Weeks 13-28</li>
                    <li><strong>Third Trimester:</strong> Weeks 29-40</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Important to Remember</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400 mb-4">
                    <li>Only about 5% of babies are born on their due date</li>
                    <li>Full-term is considered 37-42 weeks</li>
                    <li>Your doctor may adjust the due date based on ultrasounds</li>
                    <li>First babies often arrive 1-2 days late</li>
                  </ul>
                  
                  <div className="bg-blue-50 dark:bg-blue-900 border border-blue-200 dark:border-blue-700 rounded-lg p-4">
                    <p className="text-sm text-blue-800 dark:text-blue-200">
                      <Info className="h-4 w-4 inline mr-2" />
                      <strong>Note:</strong> This calculator provides estimates. Always consult with your healthcare provider for personalized pregnancy care.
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
