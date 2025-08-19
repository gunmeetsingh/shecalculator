import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription } from "@/components/ui/Alert";
import SEO from "@/components/SEO";
import { calculateBMI, calculatePregnancyWeightGain } from "@/lib/calculatorUtils";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Scale, TrendingUp, Info } from "lucide-react";

const weightGainSchema = z.object({
  prePregnancyWeight: z.number().min(30, "Weight must be at least 30 kg").max(200, "Weight must be less than 200 kg"),
  height: z.number().min(140, "Height must be at least 140 cm").max(200, "Height must be less than 200 cm"),
  currentWeek: z.number().min(1, "Week must be at least 1").max(42, "Week must be less than 42"),
  currentWeight: z.number().min(30, "Current weight must be at least 30 kg").max(250, "Current weight must be less than 250 kg").optional(),
});

type WeightGainForm = z.infer<typeof weightGainSchema>;

interface WeightGainResult {
  totalGainMin: number;
  totalGainMax: number;
  currentGainMin: number;
  currentGainMax: number;
  category: string;
  prePregnancyBMI: number;
  actualGain?: number;
  onTrack?: boolean;
}

export default function PregnancyWeightGainCalculator() {
  const [result, setResult] = useState<WeightGainResult | null>(null);
  const [showResult, setShowResult] = useState(false);

  const form = useForm<WeightGainForm>({
    resolver: zodResolver(weightGainSchema),
    defaultValues: {
      prePregnancyWeight: 0,
      height: 0,
      currentWeek: 0,
      currentWeight: 0,
    },
  });

  const onSubmit = (data: WeightGainForm) => {
    // Calculate pre-pregnancy BMI
    const heightM = data.height / 100;
    const prePregnancyBMI = data.prePregnancyWeight / (heightM * heightM);
    
    // Calculate recommended weight gain
    const weightGainResult = calculatePregnancyWeightGain(prePregnancyBMI, data.currentWeek);
    
    // Calculate actual weight gain if current weight is provided
    let actualGain: number | undefined;
    let onTrack: boolean | undefined;
    
    if (data.currentWeight && data.currentWeight > 0) {
      actualGain = data.currentWeight - data.prePregnancyWeight;
      onTrack = actualGain >= weightGainResult.currentGainMin && actualGain <= weightGainResult.currentGainMax;
    }

    setResult({
      ...weightGainResult,
      prePregnancyBMI: Math.round(prePregnancyBMI * 10) / 10,
      actualGain,
      onTrack,
    });
    setShowResult(true);
  };

  const getBMICategory = (bmi: number) => {
    if (bmi < 18.5) return { category: "Underweight", color: "text-blue-600 dark:text-blue-400" };
    if (bmi < 25) return { category: "Normal Weight", color: "text-green-600 dark:text-green-400" };
    if (bmi < 30) return { category: "Overweight", color: "text-orange-600 dark:text-orange-400" };
    return { category: "Obese", color: "text-red-600 dark:text-red-400" };
  };

  const getTrackingStatus = (onTrack: boolean) => {
    return onTrack 
      ? { text: "On Track", color: "text-green-600 dark:text-green-400", bg: "bg-green-50 dark:bg-green-900" }
      : { text: "Needs Attention", color: "text-orange-600 dark:text-orange-400", bg: "bg-orange-50 dark:bg-orange-900" };
  };

  return (
    <>
      <SEO
        title="Pregnancy Weight Gain Calculator - Healthy Weight Gain Guidelines | SheCalculator"
        description="Calculate healthy weight gain during pregnancy based on your pre-pregnancy BMI. Get personalized recommendations for each trimester."
        keywords="pregnancy weight gain calculator, healthy pregnancy weight gain, BMI pregnancy weight gain, prenatal weight gain"
      />

      <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <Scale className="h-12 w-12 text-green-500 mr-3" />
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-gray-100">
                Pregnancy Weight Gain Calculator
              </h1>
            </div>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Calculate healthy weight gain recommendations based on your pre-pregnancy BMI and current week.
            </p>
          </div>

          {/* Calculator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Scale className="h-5 w-5 mr-2 text-green-500" />
                Calculate Your Weight Gain Goals
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="prePregnancyWeight"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Pre-Pregnancy Weight (kg)</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              step="0.1"
                              placeholder="Enter your pre-pregnancy weight"
                              {...field}
                              onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                            />
                          </FormControl>
                          <p className="text-xs text-gray-500 mt-1">
                            Your weight before pregnancy
                          </p>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="height"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Height (cm)</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              step="0.1"
                              placeholder="Enter your height in cm"
                              {...field}
                              onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="currentWeek"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Current Week of Pregnancy</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              placeholder="Enter current week (1-42)"
                              {...field}
                              onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="currentWeight"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Current Weight (kg) - Optional</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              step="0.1"
                              placeholder="Enter your current weight"
                              {...field}
                              onChange={(e) => field.onChange(parseFloat(e.target.value) || undefined)}
                            />
                          </FormControl>
                          <p className="text-xs text-gray-500 mt-1">
                            To track if you're on target
                          </p>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full bg-green-500 hover:bg-green-600">
                    Calculate Weight Gain Goals
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          {/* Results */}
          {showResult && result && (
            <Card className="mb-8 border-l-4 border-green-500">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400 rounded-full mb-4">
                    <Scale className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                    Your Weight Gain Plan
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  <div className="bg-blue-50 dark:bg-blue-900 rounded-lg p-6 text-center">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Pre-Pregnancy BMI</h4>
                    <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{result.prePregnancyBMI}</p>
                    <p className={`text-sm ${getBMICategory(result.prePregnancyBMI).color}`}>
                      {getBMICategory(result.prePregnancyBMI).category}
                    </p>
                  </div>

                  <div className="bg-green-50 dark:bg-green-900 rounded-lg p-6 text-center">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Total Recommended Gain</h4>
                    <p className="text-xl font-bold text-green-600 dark:text-green-400">
                      {result.totalGainMin} - {result.totalGainMax} kg
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Full pregnancy</p>
                  </div>

                  <div className="bg-purple-50 dark:bg-purple-900 rounded-lg p-6 text-center">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Current Target Range</h4>
                    <p className="text-xl font-bold text-purple-600 dark:text-purple-400">
                      {result.currentGainMin} - {result.currentGainMax} kg
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Week {form.watch('currentWeek')}</p>
                  </div>
                </div>

                {result.actualGain !== undefined && result.onTrack !== undefined && (
                  <div className={`rounded-lg p-6 mb-6 ${getTrackingStatus(result.onTrack).bg}`}>
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">Your Current Progress</h4>
                        <p className="text-gray-700 dark:text-gray-300">
                          You've gained <strong>{result.actualGain.toFixed(1)} kg</strong> so far
                        </p>
                      </div>
                      <div className="flex items-center">
                        <TrendingUp className={`h-5 w-5 mr-2 ${getTrackingStatus(result.onTrack).color}`} />
                        <span className={`font-semibold ${getTrackingStatus(result.onTrack).color}`}>
                          {getTrackingStatus(result.onTrack).text}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                <div className="bg-yellow-50 dark:bg-yellow-900 rounded-lg p-6 mb-6">
                  <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">Weight Gain Guidelines by BMI Category</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                    <div className="text-center p-3 bg-white dark:bg-gray-800 rounded">
                      <p className="font-medium text-blue-600 dark:text-blue-400">Underweight</p>
                      <p className="text-gray-600 dark:text-gray-400">BMI &lt; 18.5</p>
                      <p className="font-semibold">28-40 lbs</p>
                    </div>
                    <div className="text-center p-3 bg-white dark:bg-gray-800 rounded">
                      <p className="font-medium text-green-600 dark:text-green-400">Normal Weight</p>
                      <p className="text-gray-600 dark:text-gray-400">BMI 18.5-24.9</p>
                      <p className="font-semibold">25-35 lbs</p>
                    </div>
                    <div className="text-center p-3 bg-white dark:bg-gray-800 rounded">
                      <p className="font-medium text-orange-600 dark:text-orange-400">Overweight</p>
                      <p className="text-gray-600 dark:text-gray-400">BMI 25-29.9</p>
                      <p className="font-semibold">15-25 lbs</p>
                    </div>
                    <div className="text-center p-3 bg-white dark:bg-gray-800 rounded">
                      <p className="font-medium text-red-600 dark:text-red-400">Obese</p>
                      <p className="text-gray-600 dark:text-gray-400">BMI ≥ 30</p>
                      <p className="font-semibold">11-20 lbs</p>
                    </div>
                  </div>
                </div>

                <Alert>
                  <Info className="h-4 w-4" />
                  <AlertDescription>
                    <strong>Remember:</strong> These are general guidelines. Your healthcare provider may recommend different targets based on your individual health needs, multiple pregnancies, or other factors. Regular prenatal check-ups are essential.
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          )}

          {/* SEO Content */}
          <div className="prose prose-lg max-w-none dark:prose-invert">
            <h2>Understanding Healthy Pregnancy Weight Gain</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h3>Why Weight Gain Matters</h3>
                <p>
                  Appropriate weight gain during pregnancy supports your baby's growth and development while maintaining your health. Too little or too much weight gain can lead to complications for both mother and baby.
                </p>
                
                <h3>Factors That Influence Recommendations</h3>
                <ul>
                  <li><strong>Pre-pregnancy BMI:</strong> Your starting weight determines your target range</li>
                  <li><strong>Multiple pregnancy:</strong> Twins or more require higher weight gain</li>
                  <li><strong>Age:</strong> Teenagers may need more weight gain</li>
                  <li><strong>Activity level:</strong> Physical activity affects weight gain patterns</li>
                </ul>
              </div>
              
              <div>
                <h3>Weight Gain by Trimester</h3>
                <ul>
                  <li><strong>First trimester (0-12 weeks):</strong> 1-4 lbs total</li>
                  <li><strong>Second trimester (13-27 weeks):</strong> 1 lb per week</li>
                  <li><strong>Third trimester (28-40 weeks):</strong> 1 lb per week</li>
                </ul>
                
                <h3>Where the Weight Goes</h3>
                <ul>
                  <li>Baby: 7-8 lbs</li>
                  <li>Placenta: 1-2 lbs</li>
                  <li>Amniotic fluid: 2 lbs</li>
                  <li>Uterus: 2-5 lbs</li>
                  <li>Breast tissue: 2-3 lbs</li>
                  <li>Blood supply: 4 lbs</li>
                  <li>Fat stores: 5-9 lbs</li>
                </ul>
              </div>
            </div>

            <h3>Risks of Inadequate Weight Gain</h3>
            <ul>
              <li>Low birth weight baby</li>
              <li>Preterm birth</li>
              <li>Poor fetal growth</li>
              <li>Breastfeeding difficulties</li>
              <li>Increased risk of infant mortality</li>
            </ul>

            <h3>Risks of Excessive Weight Gain</h3>
            <ul>
              <li>Gestational diabetes</li>
              <li>High blood pressure/preeclampsia</li>
              <li>Macrosomia (large baby)</li>
              <li>Cesarean delivery</li>
              <li>Difficulty losing weight postpartum</li>
              <li>Long-term obesity risk</li>
            </ul>

            <h3>Tips for Healthy Weight Gain</h3>
            <div className="bg-green-50 dark:bg-green-900 p-6 rounded-lg">
              <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">Nutrition Guidelines</h4>
              <ul className="text-gray-700 dark:text-gray-300">
                <li>Eat nutrient-dense foods rather than empty calories</li>
                <li>Include plenty of fruits, vegetables, whole grains, and lean proteins</li>
                <li>Take prenatal vitamins as recommended</li>
                <li>Stay hydrated with water</li>
                <li>Limit processed foods, sugar, and unhealthy fats</li>
              </ul>
            </div>

            <h3>Physical Activity During Pregnancy</h3>
            <p>
              Regular, moderate exercise can help you:
            </p>
            <ul>
              <li>Maintain healthy weight gain</li>
              <li>Reduce pregnancy discomforts</li>
              <li>Prepare for labor and delivery</li>
              <li>Improve mood and energy levels</li>
              <li>Recover faster postpartum</li>
            </ul>

            <h3>When to Contact Your Healthcare Provider</h3>
            <p>
              Discuss your weight gain with your provider if you experience:
            </p>
            <ul>
              <li>Sudden weight gain (more than 2 lbs in a week)</li>
              <li>No weight gain or weight loss in the second or third trimester</li>
              <li>Concerns about your eating habits</li>
              <li>Signs of eating disorders</li>
              <li>Questions about appropriate exercise</li>
            </ul>

            <h3>Special Considerations</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
              <div className="bg-blue-50 dark:bg-blue-900 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-700 dark:text-blue-300">Multiple Pregnancies</h4>
                <ul className="text-sm mt-2 text-gray-700 dark:text-gray-300">
                  <li>Twins: 37-54 lbs (normal BMI)</li>
                  <li>Triplets: 50-62 lbs (normal BMI)</li>
                  <li>Higher calorie needs</li>
                  <li>More frequent monitoring</li>
                </ul>
              </div>
              <div className="bg-purple-50 dark:bg-purple-900 p-4 rounded-lg">
                <h4 className="font-semibold text-purple-700 dark:text-purple-300">Teen Pregnancies</h4>
                <ul className="text-sm mt-2 text-gray-700 dark:text-gray-300">
                  <li>May need upper end of range</li>
                  <li>Still growing themselves</li>
                  <li>Higher nutritional needs</li>
                  <li>Closer monitoring required</li>
                </ul>
              </div>
            </div>

            <Alert className="mt-6">
              <Info className="h-4 w-4" />
              <AlertDescription>
                <strong>Important:</strong> This calculator provides general guidelines based on Institute of Medicine recommendations. Your healthcare provider may suggest different targets based on your individual health status, medical history, or pregnancy complications. Always follow your provider's specific recommendations.
              </AlertDescription>
            </Alert>
          </div>
        </div>
      </div>
    </>
  );
}
