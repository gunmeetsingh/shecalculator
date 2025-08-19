import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import SEO from "@/components/SEO";
import AdSenseSlot from "@/components/AdSenseSlot";
import { Apple, Flame, TrendingDown, TrendingUp, Target } from "lucide-react";

interface CalorieResult {
  bmr: number;
  tdee: number;
  goalCalories: number;
  goal: string;
  weeklyWeightChange: number;
  recommendations: string[];
  activityCalories: number;
}

export default function CalorieCalculator() {
  const [age, setAge] = useState("");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [heightUnit, setHeightUnit] = useState("cm");
  const [weightUnit, setWeightUnit] = useState("kg");
  const [activityLevel, setActivityLevel] = useState("moderate");
  const [goal, setGoal] = useState("maintain");
  const [targetWeight, setTargetWeight] = useState("");
  const [timeframe, setTimeframe] = useState("12");
  const [result, setResult] = useState<CalorieResult | null>(null);

  const activityMultipliers = {
    sedentary: { value: 1.2, label: "Sedentary (little to no exercise)" },
    light: { value: 1.375, label: "Light (1-3 days/week)" },
    moderate: { value: 1.55, label: "Moderate (3-5 days/week)" },
    very: { value: 1.725, label: "Very Active (6-7 days/week)" },
    extra: { value: 1.9, label: "Extra Active (2x/day or intense)" }
  };

  const calculateCalories = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!age || !height || !weight) return;

    // Convert to metric
    let heightInCm = parseFloat(height);
    let weightInKg = parseFloat(weight);
    const ageInYears = parseFloat(age);

    if (heightUnit === "ft") {
      heightInCm = heightInCm * 30.48;
    }
    if (weightUnit === "lbs") {
      weightInKg = weightInKg * 0.453592;
    }

    // Calculate BMR using Mifflin-St Jeor equation for women
    const bmr = (10 * weightInKg) + (6.25 * heightInCm) - (5 * ageInYears) - 161;
    
    // Calculate TDEE
    const multiplier = activityMultipliers[activityLevel as keyof typeof activityMultipliers];
    const tdee = bmr * multiplier.value;
    const activityCalories = tdee - bmr;

    let goalCalories = tdee;
    let goalDescription = "";
    let weeklyWeightChange = 0;

    if (goal === "lose") {
      // Safe weight loss: 0.5-1 kg per week (1-2 lbs)
      const targetWeightKg = targetWeight ? (weightUnit === "lbs" ? parseFloat(targetWeight) * 0.453592 : parseFloat(targetWeight)) : weightInKg - 5;
      const weightToLose = weightInKg - targetWeightKg;
      const weeks = parseInt(timeframe);
      
      weeklyWeightChange = weightToLose / weeks;
      
      // Ensure safe weight loss rate
      if (weeklyWeightChange > 1) {
        weeklyWeightChange = 1; // Cap at 1 kg per week
      } else if (weeklyWeightChange < 0.25) {
        weeklyWeightChange = 0.25; // Minimum 0.25 kg per week
      }
      
      const dailyDeficit = (weeklyWeightChange * 7700) / 7; // 7700 calories per kg of fat
      goalCalories = tdee - dailyDeficit;
      goalDescription = "Weight Loss";
      
      // Ensure minimum calories for women (1200 cal)
      if (goalCalories < 1200) {
        goalCalories = 1200;
        weeklyWeightChange = ((tdee - 1200) * 7) / 7700;
      }
    } else if (goal === "gain") {
      const targetWeightKg = targetWeight ? (weightUnit === "lbs" ? parseFloat(targetWeight) * 0.453592 : parseFloat(targetWeight)) : weightInKg + 5;
      const weightToGain = targetWeightKg - weightInKg;
      const weeks = parseInt(timeframe);
      
      weeklyWeightChange = weightToGain / weeks;
      
      // Ensure safe weight gain rate
      if (weeklyWeightChange > 0.5) {
        weeklyWeightChange = 0.5; // Cap at 0.5 kg per week
      } else if (weeklyWeightChange < 0.1) {
        weeklyWeightChange = 0.1; // Minimum 0.1 kg per week
      }
      
      const dailySurplus = (weeklyWeightChange * 7700) / 7;
      goalCalories = tdee + dailySurplus;
      goalDescription = "Weight Gain";
    } else {
      goalDescription = "Weight Maintenance";
    }

    // Generate recommendations
    const recommendations: string[] = [];
    
    if (goal === "lose") {
      recommendations.push(`Create a daily deficit of ${Math.round(tdee - goalCalories)} calories through diet and exercise.`);
      recommendations.push("Focus on whole foods, lean proteins, and fiber-rich vegetables to stay satisfied.");
      recommendations.push("Include strength training to preserve muscle mass during weight loss.");
      recommendations.push("Aim to lose no more than 0.5-1 kg (1-2 lbs) per week for sustainable results.");
    } else if (goal === "gain") {
      recommendations.push(`Eat in a daily surplus of ${Math.round(goalCalories - tdee)} calories with nutrient-dense foods.`);
      recommendations.push("Include protein-rich foods at every meal to support muscle growth.");
      recommendations.push("Consider resistance training to build lean muscle mass.");
      recommendations.push("Choose calorie-dense foods like nuts, avocados, and healthy oils.");
    } else {
      recommendations.push("Maintain your current calorie intake to preserve your weight.");
      recommendations.push("Focus on nutrient quality and listen to your hunger cues.");
      recommendations.push("Stay consistent with regular physical activity.");
    }
    
    recommendations.push("Drink plenty of water throughout the day (8-10 glasses).");
    recommendations.push("Get 7-9 hours of quality sleep to support your metabolism.");
    recommendations.push("Consider tracking your food intake for better awareness.");

    setResult({
      bmr: Math.round(bmr),
      tdee: Math.round(tdee),
      goalCalories: Math.round(goalCalories),
      goal: goalDescription,
      weeklyWeightChange: Math.round(Math.abs(weeklyWeightChange) * 10) / 10,
      recommendations,
      activityCalories: Math.round(activityCalories)
    });
  };

  return (
    <>
      <SEO
        title="Calorie Calculator for Women - Daily Calorie Needs Calculator"
        description="Calculate your daily calorie needs for weight loss, maintenance, or gain. Get personalized calorie targets based on your age, activity level, and goals."
        keywords="calorie calculator women, daily calories, weight loss calories, TDEE calculator, BMR calculator women"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <Apple className="h-16 w-16 text-red-500 mx-auto mb-4" />
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              Calorie Calculator for Women
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Calculate your daily calorie needs based on your goals, activity level, and body composition
            </p>
          </div>

          {/* Calculator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-center">Calculate Your Daily Calorie Needs</CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <form onSubmit={calculateCalories} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Age */}
                  <div>
                    <Label htmlFor="age" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Age *
                    </Label>
                    <Input
                      type="number"
                      id="age"
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      placeholder="Enter your age"
                      required
                      min="15"
                      max="80"
                    />
                  </div>

                  {/* Height */}
                  <div>
                    <Label htmlFor="height" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Height * ({heightUnit})
                    </Label>
                    <div className="flex space-x-2">
                      <Input
                        type="number"
                        id="height"
                        value={height}
                        onChange={(e) => setHeight(e.target.value)}
                        placeholder={heightUnit === "cm" ? "Height in cm" : "Height in feet"}
                        step="0.1"
                        required
                        className="flex-1"
                      />
                      <Select value={heightUnit} onValueChange={setHeightUnit}>
                        <SelectTrigger className="w-20">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="cm">cm</SelectItem>
                          <SelectItem value="ft">ft</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Weight */}
                  <div>
                    <Label htmlFor="weight" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Current Weight * ({weightUnit})
                    </Label>
                    <div className="flex space-x-2">
                      <Input
                        type="number"
                        id="weight"
                        value={weight}
                        onChange={(e) => setWeight(e.target.value)}
                        placeholder={weightUnit === "kg" ? "Weight in kg" : "Weight in lbs"}
                        step="0.1"
                        required
                        className="flex-1"
                      />
                      <Select value={weightUnit} onValueChange={setWeightUnit}>
                        <SelectTrigger className="w-20">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="kg">kg</SelectItem>
                          <SelectItem value="lbs">lbs</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Activity Level */}
                  <div>
                    <Label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Activity Level *
                    </Label>
                    <Select value={activityLevel} onValueChange={setActivityLevel}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="sedentary">Sedentary (little to no exercise)</SelectItem>
                        <SelectItem value="light">Light (1-3 days/week)</SelectItem>
                        <SelectItem value="moderate">Moderate (3-5 days/week)</SelectItem>
                        <SelectItem value="very">Very Active (6-7 days/week)</SelectItem>
                        <SelectItem value="extra">Extra Active (2x/day or intense)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Goal */}
                  <div>
                    <Label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Goal *
                    </Label>
                    <Select value={goal} onValueChange={setGoal}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="lose">Lose Weight</SelectItem>
                        <SelectItem value="maintain">Maintain Weight</SelectItem>
                        <SelectItem value="gain">Gain Weight</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {(goal === "lose" || goal === "gain") && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Target Weight */}
                    <div>
                      <Label htmlFor="targetWeight" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                        Target Weight ({weightUnit}) - Optional
                      </Label>
                      <Input
                        type="number"
                        id="targetWeight"
                        value={targetWeight}
                        onChange={(e) => setTargetWeight(e.target.value)}
                        placeholder={`Target weight in ${weightUnit}`}
                        step="0.1"
                      />
                    </div>

                    {/* Timeframe */}
                    <div>
                      <Label htmlFor="timeframe" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                        Timeframe (weeks)
                      </Label>
                      <Select value={timeframe} onValueChange={setTimeframe}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="4">4 weeks (1 month)</SelectItem>
                          <SelectItem value="8">8 weeks (2 months)</SelectItem>
                          <SelectItem value="12">12 weeks (3 months)</SelectItem>
                          <SelectItem value="24">24 weeks (6 months)</SelectItem>
                          <SelectItem value="52">52 weeks (1 year)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                )}

                <Button
                  type="submit"
                  className="w-full bg-primary-500 hover:bg-primary-600 text-white py-3 rounded-lg font-semibold"
                >
                  Calculate My Calorie Needs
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
              {/* Main Result */}
              <Card className="border-l-4 border-l-primary-500">
                <CardContent className="p-8">
                  <div className="text-center">
                    <Target className="h-16 w-16 text-primary-500 mx-auto mb-4" />
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                      Daily Calorie Target for {result.goal}
                    </h2>
                    <p className="text-4xl font-bold text-primary-600 dark:text-primary-400 mb-4">
                      {result.goalCalories} calories
                    </p>
                    {(result.goal === "Weight Loss" || result.goal === "Weight Gain") && (
                      <p className="text-lg text-gray-600 dark:text-gray-400">
                        Expected {result.goal === "Weight Loss" ? "loss" : "gain"}: {result.weeklyWeightChange} {weightUnit === "kg" ? "kg" : "lbs"}/week
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Calorie Breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card className="border-l-4 border-l-orange-500">
                  <CardContent className="p-6 text-center">
                    <Flame className="h-12 w-12 text-orange-500 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">BMR</h3>
                    <p className="text-2xl font-bold text-orange-600 dark:text-orange-400 mb-2">
                      {result.bmr}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Calories at rest</p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-yellow-500">
                  <CardContent className="p-6 text-center">
                    <TrendingUp className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Activity</h3>
                    <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400 mb-2">
                      {result.activityCalories}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Calories from exercise</p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-green-500">
                  <CardContent className="p-6 text-center">
                    <Apple className="h-12 w-12 text-green-500 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">TDEE</h3>
                    <p className="text-2xl font-bold text-green-600 dark:text-green-400 mb-2">
                      {result.tdee}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Maintenance calories</p>
                  </CardContent>
                </Card>
              </div>

              {/* Meal Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-center">Suggested Meal Distribution</CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="text-center p-4 bg-gradient-to-b from-yellow-100 to-yellow-50 dark:from-yellow-900 dark:to-yellow-800 rounded-lg">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Breakfast</h4>
                      <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400 mb-1">
                        {Math.round(result.goalCalories * 0.25)}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">25% of daily calories</p>
                    </div>

                    <div className="text-center p-4 bg-gradient-to-b from-green-100 to-green-50 dark:from-green-900 dark:to-green-800 rounded-lg">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Lunch</h4>
                      <p className="text-2xl font-bold text-green-600 dark:text-green-400 mb-1">
                        {Math.round(result.goalCalories * 0.35)}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">35% of daily calories</p>
                    </div>

                    <div className="text-center p-4 bg-gradient-to-b from-blue-100 to-blue-50 dark:from-blue-900 dark:to-blue-800 rounded-lg">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Dinner</h4>
                      <p className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-1">
                        {Math.round(result.goalCalories * 0.3)}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">30% of daily calories</p>
                    </div>

                    <div className="text-center p-4 bg-gradient-to-b from-purple-100 to-purple-50 dark:from-purple-900 dark:to-purple-800 rounded-lg">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Snacks</h4>
                      <p className="text-2xl font-bold text-purple-600 dark:text-purple-400 mb-1">
                        {Math.round(result.goalCalories * 0.1)}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">10% of daily calories</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Recommendations */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-center">Personalized Recommendations</CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-3">
                    {result.recommendations.map((recommendation, index) => (
                      <div key={index} className="p-4 bg-blue-50 dark:bg-blue-900 rounded-lg border border-blue-200 dark:border-blue-700">
                        <p className="text-blue-800 dark:text-blue-200">
                          {recommendation}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Educational Content */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Understanding Your Calorie Needs</h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Key Terms</h3>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100">BMR (Basal Metabolic Rate)</h4>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">
                        Calories your body burns at rest for basic functions like breathing and circulation.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100">TDEE (Total Daily Energy Expenditure)</h4>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">
                        Your BMR plus calories burned through physical activity and exercise.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100">Calorie Deficit/Surplus</h4>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">
                        Eating below or above your TDEE to lose or gain weight respectively.
                      </p>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Important Notes for Women</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400 text-sm">
                    <li>Never go below 1200 calories per day without medical supervision</li>
                    <li>Hormonal fluctuations can affect metabolism throughout your cycle</li>
                    <li>Muscle mass helps increase your BMR over time</li>
                    <li>Pregnancy and breastfeeding significantly increase calorie needs</li>
                    <li>Menopause can decrease metabolic rate by 5-10%</li>
                  </ul>
                  
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4 mt-6">Tips for Success</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400 text-sm">
                    <li>Focus on nutrient-dense whole foods</li>
                    <li>Track your intake to build awareness</li>
                    <li>Be patient - sustainable changes take time</li>
                    <li>Adjust based on your body's response</li>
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
