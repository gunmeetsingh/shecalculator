import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import SEO from "@/components/SEO";
import AdSenseSlot from "@/components/AdSenseSlot";
import { Calendar, Heart, Baby, Info } from "lucide-react";

interface ConceptionResult {
  likelyConceptionDate: Date;
  conceptionWindow: { start: Date; end: Date };
  dueDate: Date;
  currentWeek: number;
  ovulationDate: Date;
}

export default function ConceptionCalculator() {
  const [lastPeriod, setLastPeriod] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [cycleLength, setCycleLength] = useState("28");
  const [calculationType, setCalculationType] = useState("lmp");
  const [result, setResult] = useState<ConceptionResult | null>(null);

  const calculateConception = (e: React.FormEvent) => {
    e.preventDefault();
    
    let estimatedConceptionDate: Date;
    let estimatedDueDate: Date;
    let ovulationDate: Date;

    if (calculationType === "lmp" && lastPeriod) {
      const lmpDate = new Date(lastPeriod);
      const cycleDays = parseInt(cycleLength);
      
      // Ovulation typically occurs 14 days before the next period
      ovulationDate = new Date(lmpDate);
      ovulationDate.setDate(lmpDate.getDate() + cycleDays - 14);
      
      // Conception typically occurs within 24-48 hours of ovulation
      estimatedConceptionDate = new Date(ovulationDate);
      
      // Due date is 280 days from LMP
      estimatedDueDate = new Date(lmpDate);
      estimatedDueDate.setDate(lmpDate.getDate() + 280);
    } else if (calculationType === "due" && dueDate) {
      estimatedDueDate = new Date(dueDate);
      
      // Conception is typically 266 days before due date
      estimatedConceptionDate = new Date(estimatedDueDate);
      estimatedConceptionDate.setDate(estimatedDueDate.getDate() - 266);
      
      // Ovulation date (same as conception for calculation purposes)
      ovulationDate = new Date(estimatedConceptionDate);
    } else {
      return;
    }

    // Conception window (5 days before to 1 day after ovulation)
    const conceptionStart = new Date(ovulationDate);
    conceptionStart.setDate(ovulationDate.getDate() - 5);
    
    const conceptionEnd = new Date(ovulationDate);
    conceptionEnd.setDate(ovulationDate.getDate() + 1);

    // Calculate current week of pregnancy
    const today = new Date();
    const daysSinceConception = Math.floor((today.getTime() - estimatedConceptionDate.getTime()) / (1000 * 60 * 60 * 24));
    const currentWeek = Math.floor(daysSinceConception / 7) + 1;

    setResult({
      likelyConceptionDate: estimatedConceptionDate,
      conceptionWindow: { start: conceptionStart, end: conceptionEnd },
      dueDate: estimatedDueDate,
      currentWeek: Math.max(1, currentWeek),
      ovulationDate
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
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <>
      <SEO
        title="Conception Date Calculator - When Did I Conceive?"
        description="Calculate when conception likely occurred based on your due date or last menstrual period. Find your conception date and fertile window."
        keywords="conception calculator, when did I conceive, conception date, fertile window, ovulation date"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <Calendar className="h-16 w-16 text-primary-500 mx-auto mb-4" />
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              Conception Date Calculator
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Calculate when conception likely occurred and understand your fertile window
            </p>
          </div>

          {/* Calculator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-center">Calculate Conception Date</CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <form onSubmit={calculateConception} className="space-y-6">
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
                      <SelectItem value="lmp">Last Menstrual Period</SelectItem>
                      <SelectItem value="due">Due Date</SelectItem>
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
                    <Label htmlFor="dueDate" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Due Date *
                    </Label>
                    <Input
                      type="date"
                      id="dueDate"
                      value={dueDate}
                      onChange={(e) => setDueDate(e.target.value)}
                      required
                    />
                  </div>
                )}

                <Button
                  type="submit"
                  className="w-full bg-primary-500 hover:bg-primary-600 text-white py-3 rounded-lg font-semibold"
                >
                  Calculate Conception Date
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
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-l-4 border-l-primary-500">
                  <CardContent className="p-6 text-center">
                    <Heart className="h-12 w-12 text-primary-500 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Most Likely Conception</h3>
                    <p className="text-xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                      {formatShortDate(result.likelyConceptionDate)}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Estimated conception date</p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-purple-500">
                  <CardContent className="p-6 text-center">
                    <Baby className="h-12 w-12 text-purple-500 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Current Week</h3>
                    <p className="text-xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                      {result.currentWeek} weeks
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Pregnancy progress</p>
                  </CardContent>
                </Card>
              </div>

              {/* Conception Window */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-center">Conception Window</CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Fertile Window */}
                    <div className="text-center">
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                        Possible Conception Dates
                      </h3>
                      <div className="bg-primary-50 dark:bg-primary-900 rounded-lg p-6">
                        <p className="text-primary-700 dark:text-primary-300 font-medium mb-2">
                          {formatShortDate(result.conceptionWindow.start)}
                        </p>
                        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">to</p>
                        <p className="text-primary-700 dark:text-primary-300 font-medium mb-4">
                          {formatShortDate(result.conceptionWindow.end)}
                        </p>
                        <p className="text-sm text-primary-600 dark:text-primary-400">
                          6-day conception window
                        </p>
                      </div>
                    </div>

                    {/* Key Dates */}
                    <div className="space-y-4">
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 text-center">
                        Key Dates
                      </h3>
                      
                      <div className="bg-green-50 dark:bg-green-900 rounded-lg p-4">
                        <div className="flex justify-between items-center">
                          <span className="font-medium text-gray-900 dark:text-gray-100">Ovulation Date:</span>
                          <span className="text-green-600 dark:text-green-400 font-semibold">
                            {formatShortDate(result.ovulationDate)}
                          </span>
                        </div>
                      </div>

                      <div className="bg-purple-50 dark:bg-purple-900 rounded-lg p-4">
                        <div className="flex justify-between items-center">
                          <span className="font-medium text-gray-900 dark:text-gray-100">Due Date:</span>
                          <span className="text-purple-600 dark:text-purple-400 font-semibold">
                            {formatShortDate(result.dueDate)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Timeline */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-center">Conception Timeline</CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-6">
                    <div className="flex items-center">
                      <div className="w-4 h-4 bg-blue-500 rounded-full mr-4"></div>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-gray-100">Sperm can survive up to 5 days</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">in the female reproductive tract</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center">
                      <div className="w-4 h-4 bg-primary-500 rounded-full mr-4"></div>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-gray-100">Ovulation occurs</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">releasing the egg for 12-24 hours</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center">
                      <div className="w-4 h-4 bg-green-500 rounded-full mr-4"></div>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-gray-100">Fertilization occurs</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">within 24 hours of ovulation</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center">
                      <div className="w-4 h-4 bg-purple-500 rounded-full mr-4"></div>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-gray-100">Implantation occurs</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">6-12 days after fertilization</p>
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
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Understanding Conception</h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">When Does Conception Occur?</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Conception typically occurs within 24 hours of ovulation when sperm fertilizes the egg. However, intercourse can result in pregnancy up to 5 days before ovulation.
                  </p>
                  
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">The Fertilization Process</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400">
                    <li>Sperm travels through the reproductive tract</li>
                    <li>Egg is released during ovulation</li>
                    <li>Fertilization occurs in the fallopian tube</li>
                    <li>Fertilized egg implants in the uterus</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Factors Affecting Conception</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400 mb-4">
                    <li>Age and overall health</li>
                    <li>Cycle regularity</li>
                    <li>Timing of intercourse</li>
                    <li>Lifestyle factors</li>
                  </ul>
                  
                  <div className="bg-yellow-50 dark:bg-yellow-900 border border-yellow-200 dark:border-yellow-700 rounded-lg p-4">
                    <p className="text-sm text-yellow-800 dark:text-yellow-200">
                      <Info className="h-4 w-4 inline mr-2" />
                      <strong>Note:</strong> These are estimates based on average cycles. Actual conception timing can vary significantly between individuals.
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
