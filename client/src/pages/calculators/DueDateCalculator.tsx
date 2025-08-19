import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import SEO from "@/components/SEO";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Baby, Calendar, CheckCircle, Heart } from "lucide-react";
import AdSenseSlot from "@/components/AdSenseSlot";

const dueDateSchema = z.object({
  calculationMethod: z.enum(["lmp", "conception", "ivf", "ultrasound"]),
  lastPeriodDate: z.string().optional(),
  conceptionDate: z.string().optional(),
  ivfTransferDate: z.string().optional(),
  embryoAge: z.number().optional(),
  ultrasoundDate: z.string().optional(),
  gestationalAge: z.number().optional(),
  cycleLength: z.number().min(21).max(40).optional(),
});

type DueDateFormData = z.infer<typeof dueDateSchema>;

interface DueDateResult {
  dueDate: Date;
  conceptionDate: Date;
  gestationalAge: number;
  trimester: number;
  milestones: Array<{
    week: number;
    date: Date;
    event: string;
    description: string;
  }>;
  recommendations: string[];
}

export default function DueDateCalculator() {
  const [result, setResult] = useState<DueDateResult | null>(null);

  const form = useForm<DueDateFormData>({
    resolver: zodResolver(dueDateSchema),
    defaultValues: {
      calculationMethod: "lmp",
      cycleLength: 28,
    },
  });

  const watchMethod = form.watch("calculationMethod");

  const calculateDueDate = (data: DueDateFormData) => {
    let dueDate = new Date();
    let conceptionDate = new Date();

    switch (data.calculationMethod) {
      case "lmp":
        if (data.lastPeriodDate) {
          const lmp = new Date(data.lastPeriodDate);
          // Naegele's rule: LMP + 280 days
          dueDate = new Date(lmp.getTime() + (280 * 24 * 60 * 60 * 1000));
          // Conception typically occurs 14 days after LMP (for 28-day cycle)
          const ovulationOffset = data.cycleLength ? data.cycleLength - 14 : 14;
          conceptionDate = new Date(lmp.getTime() + (ovulationOffset * 24 * 60 * 60 * 1000));
        }
        break;
      
      case "conception":
        if (data.conceptionDate) {
          conceptionDate = new Date(data.conceptionDate);
          // Due date = conception date + 266 days
          dueDate = new Date(conceptionDate.getTime() + (266 * 24 * 60 * 60 * 1000));
        }
        break;
      
      case "ivf":
        if (data.ivfTransferDate && data.embryoAge) {
          const transferDate = new Date(data.ivfTransferDate);
          // Calculate LMP equivalent based on embryo age
          const lmpEquivalent = new Date(transferDate.getTime() - ((data.embryoAge + 14) * 24 * 60 * 60 * 1000));
          dueDate = new Date(lmpEquivalent.getTime() + (280 * 24 * 60 * 60 * 1000));
          conceptionDate = new Date(lmpEquivalent.getTime() + (14 * 24 * 60 * 60 * 1000));
        }
        break;
      
      case "ultrasound":
        if (data.ultrasoundDate && data.gestationalAge) {
          const ultrasoundDate = new Date(data.ultrasoundDate);
          const daysFromUltrasound = (40 - data.gestationalAge) * 7;
          dueDate = new Date(ultrasoundDate.getTime() + (daysFromUltrasound * 24 * 60 * 60 * 1000));
          conceptionDate = new Date(dueDate.getTime() - (266 * 24 * 60 * 60 * 1000));
        }
        break;
    }

    // Calculate current gestational age
    const today = new Date();
    const timeDiff = today.getTime() - conceptionDate.getTime();
    const gestationalAge = Math.floor(timeDiff / (7 * 24 * 60 * 60 * 1000)) + 2; // +2 weeks for dating from LMP

    // Determine trimester
    let trimester = 1;
    if (gestationalAge >= 28) trimester = 3;
    else if (gestationalAge >= 14) trimester = 2;

    // Key pregnancy milestones
    const milestones = [
      { week: 4, event: "Missed Period", description: "Time to take a pregnancy test" },
      { week: 6, event: "First Heartbeat", description: "Baby's heart begins to beat" },
      { week: 8, event: "End of Embryonic Period", description: "Now officially called a fetus" },
      { week: 12, event: "End of First Trimester", description: "Risk of miscarriage decreases significantly" },
      { week: 16, event: "Gender Determination", description: "Baby's sex can often be determined" },
      { week: 20, event: "Anatomy Scan", description: "Detailed ultrasound to check development" },
      { week: 24, event: "Viability Milestone", description: "Baby could potentially survive outside the womb" },
      { week: 28, event: "Third Trimester", description: "Final stretch of pregnancy begins" },
      { week: 32, event: "Brain Development", description: "Rapid brain development and weight gain" },
      { week: 36, event: "Full Term Approaching", description: "Baby is nearly ready for birth" },
      { week: 40, event: "Due Date", description: "Estimated delivery date" },
    ].map(milestone => ({
      ...milestone,
      date: new Date(conceptionDate.getTime() + ((milestone.week - 2) * 7 * 24 * 60 * 60 * 1000))
    }));

    const recommendations = [
      "Take prenatal vitamins with folic acid (400-800 mcg daily)",
      "Schedule regular prenatal appointments with your healthcare provider",
      "Avoid alcohol, smoking, and limit caffeine intake",
      "Eat a balanced diet rich in nutrients",
      "Stay hydrated and get adequate rest",
      "Start gentle exercise if approved by your doctor",
      "Track your pregnancy symptoms and baby's movements"
    ];

    return {
      dueDate,
      conceptionDate,
      gestationalAge: Math.max(0, gestationalAge),
      trimester,
      milestones,
      recommendations: recommendations.slice(0, 6)
    };
  };

  const onSubmit = (data: DueDateFormData) => {
    const result = calculateDueDate(data);
    setResult(result);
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
        title="Due Date Calculator - Pregnancy Due Date Calculator"
        description="Calculate your baby's due date using last menstrual period, conception date, IVF transfer, or ultrasound data. Track pregnancy milestones and get personalized recommendations."
        keywords="due date calculator, pregnancy calculator, baby due date, gestational age calculator, pregnancy milestones"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <Baby className="h-12 w-12 text-primary mr-4" />
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100">
                Due Date Calculator
              </h1>
            </div>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Calculate your baby's due date and track important pregnancy milestones
            </p>
          </div>

          {/* Calculator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Calculate Your Due Date</CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="calculationMethod"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Calculation Method</FormLabel>
                        <FormControl>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="lmp">Last Menstrual Period (LMP)</SelectItem>
                              <SelectItem value="conception">Conception Date</SelectItem>
                              <SelectItem value="ivf">IVF Transfer Date</SelectItem>
                              <SelectItem value="ultrasound">Ultrasound Date</SelectItem>
                            </SelectContent>
                          </Select>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {watchMethod === "lmp" && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                    </div>
                  )}

                  {watchMethod === "conception" && (
                    <FormField
                      control={form.control}
                      name="conceptionDate"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Conception Date</FormLabel>
                          <FormControl>
                            <Input type="date" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  )}

                  {watchMethod === "ivf" && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="ivfTransferDate"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>IVF Transfer Date</FormLabel>
                            <FormControl>
                              <Input type="date" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="embryoAge"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Embryo Age at Transfer (days)</FormLabel>
                            <FormControl>
                              <Select onValueChange={(value) => field.onChange(parseInt(value))}>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select embryo age" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="3">3 days</SelectItem>
                                  <SelectItem value="5">5 days (blastocyst)</SelectItem>
                                  <SelectItem value="6">6 days</SelectItem>
                                </SelectContent>
                              </Select>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  )}

                  {watchMethod === "ultrasound" && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="ultrasoundDate"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Ultrasound Date</FormLabel>
                            <FormControl>
                              <Input type="date" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="gestationalAge"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Gestational Age at Ultrasound (weeks)</FormLabel>
                            <FormControl>
                              <Input
                                type="number"
                                step="0.1"
                                placeholder="8.2"
                                {...field}
                                onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  )}

                  <Button type="submit" className="w-full" size="lg">
                    Calculate Due Date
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
              {/* Main Result */}
              <Card>
                <CardContent className="p-8 text-center">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-primary-100 dark:bg-primary-900 text-primary rounded-full mb-6">
                    <Baby className="h-10 w-10" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                    {formatDate(result.dueDate)}
                  </h3>
                  <p className="text-xl text-gray-600 dark:text-gray-400 mb-6">
                    Your estimated due date
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-blue-50 dark:bg-blue-900 p-4 rounded-lg">
                      <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">Gestational Age</h4>
                      <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{result.gestationalAge}</p>
                      <p className="text-sm text-blue-700 dark:text-blue-300">weeks</p>
                    </div>
                    <div className="bg-green-50 dark:bg-green-900 p-4 rounded-lg">
                      <h4 className="font-semibold text-green-800 dark:text-green-200 mb-2">Trimester</h4>
                      <p className="text-2xl font-bold text-green-600 dark:text-green-400">{result.trimester}</p>
                      <p className="text-sm text-green-700 dark:text-green-300">of 3</p>
                    </div>
                    <div className="bg-purple-50 dark:bg-purple-900 p-4 rounded-lg">
                      <h4 className="font-semibold text-purple-800 dark:text-purple-200 mb-2">Conception Date</h4>
                      <p className="text-sm font-medium text-purple-600 dark:text-purple-400">
                        {result.conceptionDate.toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Pregnancy Milestones */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Calendar className="h-6 w-6 text-primary mr-2" />
                    Pregnancy Milestones
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {result.milestones.map((milestone, index) => {
                      const isPast = new Date() > milestone.date;
                      const isCurrent = Math.abs(new Date().getTime() - milestone.date.getTime()) < (7 * 24 * 60 * 60 * 1000);
                      
                      return (
                        <div key={index} className={`p-4 rounded-lg border-l-4 ${
                          isCurrent 
                            ? 'border-primary bg-primary-50 dark:bg-primary-900' 
                            : isPast 
                              ? 'border-green-500 bg-green-50 dark:bg-green-900' 
                              : 'border-gray-300 bg-gray-50 dark:bg-gray-800'
                        }`}>
                          <div className="flex justify-between items-start">
                            <div>
                              <h4 className="font-semibold text-gray-900 dark:text-gray-100">
                                Week {milestone.week}: {milestone.event}
                              </h4>
                              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                {milestone.description}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                                {milestone.date.toLocaleDateString()}
                              </p>
                              {isPast && (
                                <span className="text-xs text-green-600 dark:text-green-400">✓ Completed</span>
                              )}
                              {isCurrent && (
                                <span className="text-xs text-primary">← Current</span>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Recommendations */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Heart className="h-6 w-6 text-red-500 mr-2" />
                    Pregnancy Care Recommendations
                  </CardTitle>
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
                <CardTitle>Due Date Accuracy</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Due dates are estimates, and only about 5% of babies are born on their exact due date.
                </p>
                <h4>Normal delivery window:</h4>
                <ul>
                  <li><strong>Full-term:</strong> 37-42 weeks</li>
                  <li><strong>Most common:</strong> 38-40 weeks</li>
                  <li><strong>First babies:</strong> Often 1-2 weeks late</li>
                  <li><strong>Subsequent babies:</strong> May arrive earlier</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>When to Call Your Doctor</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <h4>Contact your healthcare provider if you experience:</h4>
                <ul>
                  <li>Severe abdominal pain or cramping</li>
                  <li>Heavy bleeding or bright red spotting</li>
                  <li>Persistent nausea and vomiting</li>
                  <li>Severe headaches or vision changes</li>
                  <li>Signs of preterm labor</li>
                  <li>Decreased fetal movement after 28 weeks</li>
                </ul>
                <div className="bg-red-50 dark:bg-red-900 border border-red-200 dark:border-red-700 rounded-lg p-4 mt-4">
                  <p className="text-sm text-red-800 dark:text-red-200 m-0">
                    <strong>Emergency:</strong> Call 911 if you experience severe pain, heavy bleeding, or signs of preeclampsia.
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
