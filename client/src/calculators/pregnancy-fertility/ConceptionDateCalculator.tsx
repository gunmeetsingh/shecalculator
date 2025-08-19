import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import SEO from "@/components/SEO";
import { calculateConceptionDate, calculateDueDate } from "@/lib/calculatorUtils";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Heart, Calendar, Info } from "lucide-react";

const conceptionSchema = z.object({
  calculationType: z.enum(["fromLMP", "fromDueDate"]),
  date: z.string().min(1, "Please select a date"),
});

type ConceptionForm = z.infer<typeof conceptionSchema>;

interface ConceptionResult {
  conceptionDate: Date;
  conceptionRangeStart: Date;
  conceptionRangeEnd: Date;
  dueDate?: Date;
  lastPeriodDate?: Date;
}

export default function ConceptionDateCalculator() {
  const [result, setResult] = useState<ConceptionResult | null>(null);
  const [showResult, setShowResult] = useState(false);

  const form = useForm<ConceptionForm>({
    resolver: zodResolver(conceptionSchema),
    defaultValues: {
      calculationType: "fromLMP",
      date: "",
    },
  });

  const onSubmit = (data: ConceptionForm) => {
    const selectedDate = new Date(data.date);
    let conceptionDate: Date;
    let dueDate: Date | undefined;
    let lastPeriodDate: Date | undefined;

    if (data.calculationType === "fromLMP") {
      // Calculate conception from LMP (typically 14 days after LMP)
      conceptionDate = new Date(selectedDate);
      conceptionDate.setDate(conceptionDate.getDate() + 14);
      dueDate = calculateDueDate(selectedDate);
      lastPeriodDate = selectedDate;
    } else {
      // Calculate conception from due date
      conceptionDate = calculateConceptionDate(selectedDate);
      dueDate = selectedDate;
      lastPeriodDate = new Date(selectedDate);
      lastPeriodDate.setDate(lastPeriodDate.getDate() - 280);
    }

    // Conception can occur within a 5-day window
    const conceptionRangeStart = new Date(conceptionDate);
    conceptionRangeStart.setDate(conceptionRangeStart.getDate() - 2);
    
    const conceptionRangeEnd = new Date(conceptionDate);
    conceptionRangeEnd.setDate(conceptionRangeEnd.getDate() + 2);

    setResult({
      conceptionDate,
      conceptionRangeStart,
      conceptionRangeEnd,
      dueDate,
      lastPeriodDate,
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

  return (
    <>
      <SEO
        title="Conception Date Calculator - When Was My Baby Conceived? | SheCalculator"
        description="Calculate when your baby was conceived based on your last menstrual period or due date. Understand your conception window and timeline."
        keywords="conception date calculator, when was baby conceived, conception calculator, pregnancy timeline"
      />

      <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <Heart className="h-12 w-12 text-pink-500 mr-3" />
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-gray-100">
                Conception Date Calculator
              </h1>
            </div>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Calculate when your baby was likely conceived based on your pregnancy dates.
            </p>
          </div>

          {/* Calculator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Heart className="h-5 w-5 mr-2 text-pink-500" />
                Calculate Conception Date
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="calculationType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Calculate From</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="fromLMP">Last Menstrual Period (LMP)</SelectItem>
                            <SelectItem value="fromDueDate">Due Date</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="date"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          {form.watch('calculationType') === 'fromLMP' 
                            ? 'First Day of Last Menstrual Period'
                            : 'Baby\'s Due Date'
                          }
                        </FormLabel>
                        <FormControl>
                          <Input
                            type="date"
                            {...field}
                          />
                        </FormControl>
                        <p className="text-xs text-gray-500 mt-1">
                          {form.watch('calculationType') === 'fromLMP' 
                            ? 'Enter the first day your last period started'
                            : 'Enter your baby\'s due date'
                          }
                        </p>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button type="submit" size="lg" className="w-full bg-pink-500 hover:bg-pink-600">
                    Calculate Conception Date
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          {/* Results */}
          {showResult && result && (
            <Card className="mb-8 border-l-4 border-pink-500">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-pink-100 dark:bg-pink-900 text-pink-600 dark:text-pink-400 rounded-full mb-4">
                    <Heart className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                    Estimated Conception Date
                  </h3>
                  <p className="text-xl font-bold text-pink-600 dark:text-pink-400">
                    {formatDate(result.conceptionDate)}
                  </p>
                </div>

                <div className="bg-pink-50 dark:bg-pink-900 rounded-lg p-6 mb-6">
                  <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
                    <Calendar className="h-5 w-5 mr-2 text-pink-500" />
                    Conception Window
                  </h4>
                  <p className="text-gray-700 dark:text-gray-300 mb-2">
                    Most likely conception occurred between:
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-gray-100">Start Date:</p>
                      <p className="text-pink-600 dark:text-pink-400">{result.conceptionRangeStart.toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-gray-100">End Date:</p>
                      <p className="text-pink-600 dark:text-pink-400">{result.conceptionRangeEnd.toLocaleDateString()}</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  {result.lastPeriodDate && (
                    <div className="bg-blue-50 dark:bg-blue-900 rounded-lg p-6">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Last Period Started</h4>
                      <p className="text-blue-600 dark:text-blue-400">
                        {formatDate(result.lastPeriodDate)}
                      </p>
                    </div>
                  )}
                  
                  {result.dueDate && (
                    <div className="bg-purple-50 dark:bg-purple-900 rounded-lg p-6">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Estimated Due Date</h4>
                      <p className="text-purple-600 dark:text-purple-400">
                        {formatDate(result.dueDate)}
                      </p>
                    </div>
                  )}
                </div>

                <Alert>
                  <Info className="h-4 w-4" />
                  <AlertDescription>
                    <strong>Important:</strong> This is an estimate based on average cycles. Conception can occur within a 5-day window around ovulation. Sperm can survive up to 5 days, and the egg survives about 24 hours after ovulation.
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          )}

          {/* SEO Content */}
          <div className="prose prose-lg max-w-none dark:prose-invert">
            <h2>Understanding Conception Date Calculation</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h3>How Conception Date is Estimated</h3>
                <p>
                  Conception typically occurs around 14 days after the first day of your last menstrual period (LMP), assuming a 28-day cycle. This corresponds with ovulation, when the egg is released and available for fertilization.
                </p>
                
                <h3>The Conception Window</h3>
                <p>
                  Conception doesn't happen on just one day. The fertile window spans about 6 days - the 5 days leading up to ovulation plus the day of ovulation itself. This is because sperm can survive in the female reproductive tract for up to 5 days.
                </p>
              </div>
              
              <div>
                <h3>Factors Affecting Conception Timing</h3>
                <ul>
                  <li><strong>Cycle length:</strong> Varies from 21-35 days</li>
                  <li><strong>Ovulation timing:</strong> Can vary even in regular cycles</li>
                  <li><strong>Sperm survival:</strong> Can live up to 5 days in reproductive tract</li>
                  <li><strong>Egg lifespan:</strong> Viable for 12-24 hours after ovulation</li>
                </ul>
                
                <h3>Why Knowing Conception Date Matters</h3>
                <ul>
                  <li>Helps determine accurate due date</li>
                  <li>Important for prenatal screening timing</li>
                  <li>Useful for pregnancy planning</li>
                  <li>Helps understand fetal development timeline</li>
                </ul>
              </div>
            </div>

            <h3>Methods for More Accurate Dating</h3>
            <p>
              While LMP-based calculations are standard, other methods can provide more precise dating:
            </p>
            <ul>
              <li><strong>Early ultrasound (6-10 weeks):</strong> Most accurate method for dating pregnancy</li>
              <li><strong>Ovulation tracking:</strong> Using basal body temperature or ovulation kits</li>
              <li><strong>Conception-based dating:</strong> If you know exactly when conception occurred</li>
              <li><strong>IVF dating:</strong> Most precise for assisted reproduction pregnancies</li>
            </ul>

            <h3>Understanding Your Results</h3>
            <div className="bg-yellow-50 dark:bg-yellow-900 p-6 rounded-lg">
              <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">Conception Date Range</h4>
              <p className="text-gray-700 dark:text-gray-300 mb-3">
                The calculated conception date represents the most likely day, but conception could have occurred within a 5-day window around this date.
              </p>
              <ul className="text-sm text-gray-600 dark:text-gray-400">
                <li>2 days before the calculated date</li>
                <li>The calculated conception date</li>
                <li>2 days after the calculated date</li>
              </ul>
            </div>

            <h3>Limitations of Conception Date Calculators</h3>
            <ul>
              <li>Based on average 28-day cycles - many women have different cycle lengths</li>
              <li>Assumes ovulation occurs exactly 14 days after LMP</li>
              <li>Doesn't account for irregular cycles or ovulation disorders</li>
              <li>Estimates only - actual conception date may vary</li>
            </ul>

            <h3>When Conception Date Matters Most</h3>
            <p>
              Knowing your conception date is particularly important for:
            </p>
            <ul>
              <li><strong>High-risk pregnancies:</strong> Accurate dating is crucial for monitoring</li>
              <li><strong>Prenatal testing:</strong> Many tests are time-sensitive</li>
              <li><strong>Medication timing:</strong> Some medications have specific timing requirements</li>
              <li><strong>Multiple partners:</strong> Paternity questions may require precise dating</li>
            </ul>

            <Alert className="mt-6">
              <Info className="h-4 w-4" />
              <AlertDescription>
                <strong>Medical Advice:</strong> While this calculator provides helpful estimates, your healthcare provider may use ultrasound measurements or other methods to determine more accurate pregnancy dating. Always follow your doctor's guidance for your specific situation.
              </AlertDescription>
            </Alert>
          </div>
        </div>
      </div>
    </>
  );
}
