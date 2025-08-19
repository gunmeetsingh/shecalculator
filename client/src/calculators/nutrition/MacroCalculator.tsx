import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import SEO from "@/components/SEO";
import AdSenseSlot from "@/components/AdSenseSlot";
import { PieChart, Target, TrendingUp, Apple } from "lucide-react";

interface MacroResult {
  calories: number;
  protein: { grams: number; calories: number; percentage: number };
  carbs: { grams: number; calories: number; percentage: number };
  fat: { grams: number; calories: number; percentage: number };
  goal: string;
  recommendations: string[];
}

export default function MacroCalculator() {
  const [age, setAge] = useState("");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [heightUnit, setHeightUnit] = useState("cm");
  const [weightUnit, setWeightUnit] = useState("kg");
  const [activityLevel, setActivityLevel] = useState("moderate");
  const [goal, setGoal] = useState("maintain");
  const [dietType, setDietType] = useState("balanced");
  const [result, setResult] = useState<MacroResult | null>(null);

  const activityMultipliers = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    very: 1.725,
    extra: 1.9
  };

  const calculateMacros = (e: React.FormEvent) => {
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
    const tdee = bmr * activityMultipliers[activityLevel as keyof typeof activityMultipliers];
    
    // Adjust calories based on goal
    let targetCalories = tdee;
    let goalDescription = "";
    
    switch (goal) {
      case "lose":
        targetCalories = tdee - 500; // 1 lb per week loss
        goalDescription = "Weight Loss";
        break;
      case "gain":
        targetCalories = tdee + 300; // Gradual weight gain
        goalDescription = "Weight Gain";
        break;
      default:
        goalDescription = "Weight Maintenance";
    }

    // Calculate macros based on diet type
    let proteinPercentage, carbPercentage, fatPercentage;
    
    switch (dietType) {
      case "highProtein":
        proteinPercentage = 30;
        carbPercentage = 35;
        fatPercentage = 35;
        break;
      case "lowCarb":
        proteinPercentage = 25;
        carbPercentage = 20;
        fatPercentage = 55;
        break;
      case "lowFat":
        proteinPercentage = 20;
        carbPercentage = 65;
        fatPercentage = 15;
        break;
      default: // balanced
        proteinPercentage = 20;
        carbPercentage = 50;
        fatPercentage = 30;
    }

    // Calculate macro grams
    const proteinCalories = (targetCalories * proteinPercentage) / 100;
    const carbCalories = (targetCalories * carbPercentage) / 100;
    const fatCalories = (targetCalories * fatPercentage) / 100;

    const proteinGrams = proteinCalories / 4; // 4 calories per gram
    const carbGrams = carbCalories / 4; // 4 calories per gram
    const fatGrams = fatCalories / 9; // 9 calories per gram

    // Generate recommendations
    const recommendations: string[] = [];
    
    recommendations.push(`Aim for ${Math.round(proteinGrams)}g protein daily from lean sources like chicken, fish, legumes, and dairy.`);
    recommendations.push(`Include ${Math.round(carbGrams)}g carbohydrates from whole grains, fruits, and vegetables.`);
    recommendations.push(`Consume ${Math.round(fatGrams)}g healthy fats from avocados, nuts, olive oil, and fish.`);
    
    if (goal === "lose") {
      recommendations.push("Stay consistent with your calorie deficit and focus on nutrient-dense foods.");
      recommendations.push("Consider meal prep to better control portion sizes and food quality.");
    } else if (goal === "gain") {
      recommendations.push("Choose calorie-dense, nutritious foods to support healthy weight gain.");
      recommendations.push("Include protein-rich snacks between meals to meet your targets.");
    }
    
    recommendations.push("Spread your protein intake throughout the day for optimal muscle protein synthesis.");
    recommendations.push("Stay hydrated with at least 8-10 glasses of water daily.");

    setResult({
      calories: Math.round(targetCalories),
      protein: {
        grams: Math.round(proteinGrams),
        calories: Math.round(proteinCalories),
        percentage: proteinPercentage
      },
      carbs: {
        grams: Math.round(carbGrams),
        calories: Math.round(carbCalories),
        percentage: carbPercentage
      },
      fat: {
        grams: Math.round(fatGrams),
        calories: Math.round(fatCalories),
        percentage: fatPercentage
      },
      goal: goalDescription,
      recommendations
    });
  };

  return (
    <>
      <SEO
        title="Macro Calculator for Women - Calculate Macronutrients"
        description="Calculate your daily macronutrient needs (protein, carbs, fats) based on your goals. Get personalized macro targets for optimal nutrition and health."
        keywords="macro calculator women, macronutrients, protein calculator, carbs calculator, nutrition planning, diet macros"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <PieChart className="h-16 w-16 text-blue-500 mx-auto mb-4" />
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              Macro Calculator for Women
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Calculate your optimal daily macronutrient breakdown based on your goals and lifestyle
            </p>
          </div>

          {/* Calculator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-center">Calculate Your Macros</CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <form onSubmit={calculateMacros} className="space-y-6">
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
                      Weight * ({weightUnit})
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

                {/* Diet Type */}
                <div>
                  <Label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Diet Preference
                  </Label>
                  <Select value={dietType} onValueChange={setDietType}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="balanced">Balanced (50% carbs, 20% protein, 30% fat)</SelectItem>
                      <SelectItem value="highProtein">High Protein (35% carbs, 30% protein, 35% fat)</SelectItem>
                      <SelectItem value="lowCarb">Low Carb (20% carbs, 25% protein, 55% fat)</SelectItem>
                      <SelectItem value="lowFat">Low Fat (65% carbs, 20% protein, 15% fat)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-primary-500 hover:bg-primary-600 text-white py-3 rounded-lg font-semibold"
                >
                  Calculate My Macros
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
              {/* Daily Targets */}
              <Card className="border-l-4 border-l-primary-500">
                <CardContent className="p-8">
                  <div className="text-center mb-6">
                    <Target className="h-16 w-16 text-primary-500 mx-auto mb-4" />
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                      Daily Targets for {result.goal}
                    </h2>
                    <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">
                      {result.calories} calories
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Macro Breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Protein */}
                <Card className="border-l-4 border-l-red-500">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl font-bold text-red-600 dark:text-red-400">P</span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Protein</h3>
                    <p className="text-2xl font-bold text-red-600 dark:text-red-400 mb-1">
                      {result.protein.grams}g
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {result.protein.calories} cal ({result.protein.percentage}%)
                    </p>
                  </CardContent>
                </Card>

                {/* Carbs */}
                <Card className="border-l-4 border-l-green-500">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl font-bold text-green-600 dark:text-green-400">C</span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Carbs</h3>
                    <p className="text-2xl font-bold text-green-600 dark:text-green-400 mb-1">
                      {result.carbs.grams}g
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {result.carbs.calories} cal ({result.carbs.percentage}%)
                    </p>
                  </CardContent>
                </Card>

                {/* Fat */}
                <Card className="border-l-4 border-l-yellow-500">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-yellow-100 dark:bg-yellow-900 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">F</span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Fat</h3>
                    <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400 mb-1">
                      {result.fat.grams}g
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {result.fat.calories} cal ({result.fat.percentage}%)
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Meal Breakdown Example */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-center">Example Daily Distribution</CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Breakfast</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {Math.round(result.calories * 0.25)} cal
                      </p>
                      <div className="text-xs text-gray-500 mt-2">
                        <p>P: {Math.round(result.protein.grams * 0.25)}g</p>
                        <p>C: {Math.round(result.carbs.grams * 0.25)}g</p>
                        <p>F: {Math.round(result.fat.grams * 0.25)}g</p>
                      </div>
                    </div>

                    <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Lunch</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {Math.round(result.calories * 0.35)} cal
                      </p>
                      <div className="text-xs text-gray-500 mt-2">
                        <p>P: {Math.round(result.protein.grams * 0.35)}g</p>
                        <p>C: {Math.round(result.carbs.grams * 0.35)}g</p>
                        <p>F: {Math.round(result.fat.grams * 0.35)}g</p>
                      </div>
                    </div>

                    <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Dinner</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {Math.round(result.calories * 0.3)} cal
                      </p>
                      <div className="text-xs text-gray-500 mt-2">
                        <p>P: {Math.round(result.protein.grams * 0.3)}g</p>
                        <p>C: {Math.round(result.carbs.grams * 0.3)}g</p>
                        <p>F: {Math.round(result.fat.grams * 0.3)}g</p>
                      </div>
                    </div>

                    <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Snacks</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {Math.round(result.calories * 0.1)} cal
                      </p>
                      <div className="text-xs text-gray-500 mt-2">
                        <p>P: {Math.round(result.protein.grams * 0.1)}g</p>
                        <p>C: {Math.round(result.carbs.grams * 0.1)}g</p>
                        <p>F: {Math.round(result.fat.grams * 0.1)}g</p>
                      </div>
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
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Understanding Macronutrients</h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
                    <div className="w-6 h-6 bg-red-500 rounded mr-2"></div>
                    Protein
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Essential for muscle building, repair, and maintenance. Women need adequate protein for hormonal balance and bone health.
                  </p>
                  <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Best Sources:</h4>
                  <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 text-sm">
                    <li>Lean meats (chicken, turkey)</li>
                    <li>Fish and seafood</li>
                    <li>Eggs and dairy products</li>
                    <li>Legumes and beans</li>
                    <li>Quinoa and tofu</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
                    <div className="w-6 h-6 bg-green-500 rounded mr-2"></div>
                    Carbohydrates
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Primary energy source for your body and brain. Choose complex carbs for sustained energy and better hormone regulation.
                  </p>
                  <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Best Sources:</h4>
                  <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 text-sm">
                    <li>Whole grains (oats, brown rice)</li>
                    <li>Fruits and vegetables</li>
                    <li>Sweet potatoes</li>
                    <li>Legumes and beans</li>
                    <li>Quinoa and barley</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
                    <div className="w-6 h-6 bg-yellow-500 rounded mr-2"></div>
                    Fats
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Crucial for hormone production, vitamin absorption, and cell function. Women especially need healthy fats for reproductive health.
                  </p>
                  <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Best Sources:</h4>
                  <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 text-sm">
                    <li>Avocados and olive oil</li>
                    <li>Nuts and seeds</li>
                    <li>Fatty fish (salmon, mackerel)</li>
                    <li>Nut butters</li>
                    <li>Coconut and MCT oil</li>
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
