import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription } from "@/components/ui/alert";
import SEO from "@/components/SEO";
import { calculateDueDate } from "@/lib/calculatorUtils";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Baby, Calendar, Info } from "lucide-react";

const dueDateSchema = z.object({
  lastPeriodDate: z.string().min(1, "Please select your last period date"),
});

type DueDateForm = z.infer<typeof dueDateSchema>;

export default function DueDateCalculator() {
  const [result, setResult] = useState<Date | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [currentWeek, setCurrentWeek] = useState<number>(0);

  const form = useForm<DueDateForm>({
    resolver: zodResolver(dueDateSchema),
    defaultValues: {
      lastPeriodDate: "",
    },
  });

  const onSubmit = (data: DueDateForm) => {
    const lastPeriod = new Date(data.lastPeriodDate);
    const dueDate = calculateDueDate(lastPeriod);
    setResult(dueDate);
    
    // Calculate current week of pregnancy
    const today = new Date();
    const diffTime = today.getTime() - lastPeriod.getTime();
    const diffWeeks = Math.floor(diffTime / (1000 * 60 * 60 * 24 * 7));
    setCurrentWeek(Math.max(0, Math.min(diffWeeks, 40)));
    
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

  const getDaysUntilDue = (dueDate: Date) => {
    const today = new Date();
    const diffTime = dueDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getTrimester = (weeks: number) => {
    if (weeks <= 12) return { number: 1, name: "First" };
    if (weeks <= 27) return { number: 2, name: "Second" };
    return { number: 3, name: "Third" };
  };

  return (
    <>
      <SEO
        title="Pregnancy Due Date Calculator - Estimate Your Baby's Due Date | SheCalculator"
        description="Calculate your pregnancy due date using your last menstrual period. Get accurate pregnancy timeline and trimester information."
        keywords="due date calculator, pregnancy calculator, baby due date, pregnancy timeline, conception calculator"
      />

      <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <Baby className="h-12 w-12 text-purple-500 mr-3" />
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-gray-100">
                Pregnancy Due Date Calculator
              </h1>
            </div>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Calculate your baby's due date based on your last menstrual period.
            </p>
          </div>

          {/* Calculator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Baby className="h-5 w-5 mr-2 text-purple-500" />
                Calculate Your Due Date
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="lastPeriodDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>First Day of Last Menstrual Period (LMP)</FormLabel>
                        <FormControl>
                          <Input
                            type="date"
                            {...field}
                          />
                        </FormControl>
                        <p className="text-xs text-gray-500 mt-1">
                          Enter the first day of your last period
                        </p>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button type="submit" size="lg" className="w-full bg-purple-500 hover:bg-purple-600">
                    Calculate Due Date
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
                    <Baby className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                    Your Baby's Due Date
                  </h3>
                  <p className="text-xl font-bold text-purple-600 dark:text-purple-400">
                    {formatDate(result)}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400">
                    {getDaysUntilDue(result) > 0 
                      ? `${getDaysUntilDue(result)} days to go!`
                      : getDaysUntilDue(result) === 0
                      ? "Due today!"
                      : `${Math.abs(getDaysUntilDue(result))} days overdue`
                    }
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  <div className="bg-purple-50 dark:bg-purple-900 rounded-lg p-6 text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Calendar className="h-5 w-5 text-purple-500 mr-2" />
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100">Current Week</h4>
                    </div>
                    <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">{currentWeek}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">weeks pregnant</p>
                  </div>

                  <div className="bg-pink-50 dark:bg-pink-900 rounded-lg p-6 text-center">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Trimester</h4>
                    <p className="text-2xl font-bold text-pink-600 dark:text-pink-400">
                      {getTrimester(currentWeek).number}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {getTrimester(currentWeek).name} trimester
                    </p>
                  </div>

                  <div className="bg-blue-50 dark:bg-blue-900 rounded-lg p-6 text-center">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Weeks Remaining</h4>
                    <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                      {Math.max(0, 40 - currentWeek)}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">weeks to go</p>
                  </div>
                </div>

                <div className="bg-yellow-50 dark:bg-yellow-900 rounded-lg p-6 mb-6">
                  <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">Important Dates</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="font-medium text-gray-700 dark:text-gray-300">End of First Trimester:</p>
                      <p className="text-gray-600 dark:text-gray-400">
                        {new Date(form.watch('lastPeriodDate')).toLocaleDateString() && 
                          new Date(new Date(form.watch('lastPeriodDate')).getTime() + (12 * 7 * 24 * 60 * 60 * 1000)).toLocaleDateString()
                        }
                      </p>
                    </div>
                    <div>
                      <p className="font-medium text-gray-700 dark:text-gray-300">End of Second Trimester:</p>
                      <p className="text-gray-600 dark:text-gray-400">
                        {new Date(form.watch('lastPeriodDate')).toLocaleDateString() && 
                          new Date(new Date(form.watch('lastPeriodDate')).getTime() + (27 * 7 * 24 * 60 * 60 * 1000)).toLocaleDateString()
                        }
                      </p>
                    </div>
                  </div>
                </div>

                <Alert>
                  <Info className="h-4 w-4" />
                  <AlertDescription>
                    <strong>Remember:</strong> Only about 5% of babies are born on their actual due date. Most babies are born within 2 weeks before or after the due date. This calculation assumes a 28-day cycle and 280 days (40 weeks) of pregnancy.
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          )}

          {/* SEO Content */}
          <div className="prose prose-lg max-w-none dark:prose-invert">
            <h2>Understanding Your Pregnancy Due Date</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h3>How Due Date is Calculated</h3>
                <p>
                  Your due date is calculated using Naegele's Rule, which adds 280 days (40 weeks) to the first day of your last menstrual period (LMP). This method assumes a 28-day menstrual cycle with ovulation occurring on day 14.
                </p>
                
                <h3>Why We Use LMP</h3>
                <p>
                  The last menstrual period is used because it's typically easier to remember than the exact conception date. Pregnancy is counted from the LMP because it provides a consistent starting point for dating pregnancy.
                </p>
              </div>
              
              <div>
                <h3>Accuracy of Due Date Predictions</h3>
                <p>
                  While due date calculators provide a good estimate, only about 5% of babies are born exactly on their due date. About 90% of babies are born within two weeks (before or after) the calculated due date.
                </p>
                
                <h3>Factors That Can Affect Due Date</h3>
                <ul>
                  <li>Irregular menstrual cycles</li>
                  <li>Uncertainty about LMP date</li>
                  <li>Individual variations in cycle length</li>
                  <li>First pregnancies tend to last slightly longer</li>
                </ul>
              </div>
            </div>

            <h3>Pregnancy Trimesters</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
              <div className="bg-purple-50 dark:bg-purple-900 p-4 rounded-lg">
                <h4 className="font-semibold text-purple-700 dark:text-purple-300">First Trimester</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">Weeks 1-12</p>
                <ul className="text-sm mt-2 text-gray-700 dark:text-gray-300">
                  <li>Morning sickness common</li>
                  <li>Major organ development</li>
                  <li>Fatigue and breast tenderness</li>
                </ul>
              </div>
              <div className="bg-pink-50 dark:bg-pink-900 p-4 rounded-lg">
                <h4 className="font-semibold text-pink-700 dark:text-pink-300">Second Trimester</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">Weeks 13-27</p>
                <ul className="text-sm mt-2 text-gray-700 dark:text-gray-300">
                  <li>Often called "golden period"</li>
                  <li>Energy levels improve</li>
                  <li>Baby movements felt</li>
                </ul>
              </div>
              <div className="bg-blue-50 dark:bg-blue-900 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-700 dark:text-blue-300">Third Trimester</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">Weeks 28-40</p>
                <ul className="text-sm mt-2 text-gray-700 dark:text-gray-300">
                  <li>Rapid baby growth</li>
                  <li>Increased discomfort</li>
                  <li>Preparation for birth</li>
                </ul>
              </div>
            </div>

            <h3>When Due Date Might Change</h3>
            <p>
              Your healthcare provider might adjust your due date based on:
            </p>
            <ul>
              <li><strong>Ultrasound measurements:</strong> Especially accurate in the first trimester</li>
              <li><strong>Physical examination:</strong> Fundal height measurements</li>
              <li><strong>Irregular cycles:</strong> If your cycles are significantly longer or shorter than 28 days</li>
            </ul>

            <h3>Important Prenatal Care Milestones</h3>
            <ul>
              <li><strong>8-10 weeks:</strong> First prenatal appointment</li>
              <li><strong>11-14 weeks:</strong> First trimester screening</li>
              <li><strong>18-22 weeks:</strong> Anatomy ultrasound</li>
              <li><strong>24-28 weeks:</strong> Glucose screening test</li>
              <li><strong>35-37 weeks:</strong> Group B strep test</li>
              <li><strong>36+ weeks:</strong> Weekly appointments</li>
            </ul>

            <Alert className="mt-6">
              <Info className="h-4 w-4" />
              <AlertDescription>
                <strong>Medical Advice:</strong> This calculator provides an estimate only. Always follow your healthcare provider's guidance for your specific pregnancy. Regular prenatal care is essential for monitoring your baby's development and your health.
              </AlertDescription>
            </Alert>
          </div>
        </div>
      </div>
    </>
  );
}
