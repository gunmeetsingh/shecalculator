import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import SEO from "@/components/SEO";
import AdSenseSlot from "@/components/AdSenseSlot";
import { Activity, Info, AlertTriangle } from "lucide-react";

interface BodyFatResult {
  bodyFat: number;
  category: string;
  description: string;
  color: string;
}

export default function BodyFatCalculator() {
  const [age, setAge] = useState("");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [waist, setWaist] = useState("");
  const [neck, setNeck] = useState("");
  const [hip, setHip] = useState("");
  const [unit, setUnit] = useState("metric");
  const [result, setResult] = useState<BodyFatResult | null>(null);

  const calculateBodyFat = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!age || !height || !weight || !waist || !neck || !hip) return;

    let heightCm = parseFloat(height);
    let waistCm = parseFloat(waist);
    let neckCm = parseFloat(neck);
    let hipCm = parseFloat(hip);

    // Convert to metric if needed
    if (unit === "imperial") {
      heightCm = heightCm * 2.54; // inches to cm
      waistCm = waistCm * 2.54;
      neckCm = neckCm * 2.54;
      hipCm = hipCm * 2.54;
    }

    // US Navy formula for women
    const bodyFat = 495 / (1.29579 - 0.35004 * Math.log10(waistCm + hipCm - neckCm) + 0.22100 * Math.log10(heightCm)) - 450;

    let category, description, color;
    
    if (bodyFat < 10) {
      category = "Essential Fat";
      description = "This is below the essential fat level. Consult a healthcare provider.";
      color = "text-red-600 dark:text-red-400";
    } else if (bodyFat < 16) {
      category = "Athletic";
      description = "Typical for athletes and very fit individuals.";
      color = "text-blue-600 dark:text-blue-400";
    } else if (bodyFat < 20) {
      category = "Fitness";
      description = "Fit and healthy body fat range.";
      color = "text-green-600 dark:text-green-400";
    } else if (bodyFat < 25) {
      category = "Average";
      description = "Average body fat percentage for women.";
      color = "text-yellow-600 dark:text-yellow-400";
    } else {
      category = "Above Average";
      description = "Consider lifestyle changes for better health.";
      color = "text-orange-600 dark:text-orange-400";
    }

    setResult({
      bodyFat: Math.round(bodyFat * 10) / 10,
      category,
      description,
      color
    });
  };

  return (
    <>
      <SEO
        title="Body Fat Calculator for Women - Body Fat Percentage Calculator"
        description="Calculate your body fat percentage using the US Navy method. Accurate body fat calculator designed specifically for women's body composition."
        keywords="body fat calculator women, body fat percentage, navy method, body composition, women's health"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <Activity className="h-16 w-16 text-primary-500 mx-auto mb-4" />
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              Body Fat Calculator for Women
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Calculate your body fat percentage using the US Navy method with measurements designed for women's body composition
            </p>
          </div>

          {/* Calculator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-center">Calculate Your Body Fat Percentage</CardTitle>
              <p className="text-center text-sm text-gray-600 dark:text-gray-400">
                This calculator uses the US Navy circumference method
              </p>
            </CardHeader>
            <CardContent className="p-8">
              <form onSubmit={calculateBodyFat} className="space-y-6">
                {/* Unit Selection */}
                <div>
                  <Label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Measurement System
                  </Label>
                  <Select value={unit} onValueChange={setUnit}>
                    <SelectTrigger className="max-w-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="metric">Metric (cm, kg)</SelectItem>
                      <SelectItem value="imperial">Imperial (in, lbs)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                    />
                  </div>

                  {/* Height */}
                  <div>
                    <Label htmlFor="height" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Height * ({unit === "metric" ? "cm" : "inches"})
                    </Label>
                    <Input
                      type="number"
                      id="height"
                      value={height}
                      onChange={(e) => setHeight(e.target.value)}
                      placeholder={unit === "metric" ? "Enter height in cm" : "Enter height in inches"}
                      step="0.1"
                      required
                    />
                  </div>

                  {/* Weight */}
                  <div>
                    <Label htmlFor="weight" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Weight * ({unit === "metric" ? "kg" : "lbs"})
                    </Label>
                    <Input
                      type="number"
                      id="weight"
                      value={weight}
                      onChange={(e) => setWeight(e.target.value)}
                      placeholder={unit === "metric" ? "Enter weight in kg" : "Enter weight in lbs"}
                      step="0.1"
                      required
                    />
                  </div>

                  {/* Waist */}
                  <div>
                    <Label htmlFor="waist" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Waist * ({unit === "metric" ? "cm" : "inches"})
                    </Label>
                    <Input
                      type="number"
                      id="waist"
                      value={waist}
                      onChange={(e) => setWaist(e.target.value)}
                      placeholder="At narrowest point"
                      step="0.1"
                      required
                    />
                    <p className="text-xs text-gray-500 mt-1">Measure at the narrowest point of your waist</p>
                  </div>

                  {/* Neck */}
                  <div>
                    <Label htmlFor="neck" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Neck * ({unit === "metric" ? "cm" : "inches"})
                    </Label>
                    <Input
                      type="number"
                      id="neck"
                      value={neck}
                      onChange={(e) => setNeck(e.target.value)}
                      placeholder="Just below the larynx"
                      step="0.1"
                      required
                    />
                    <p className="text-xs text-gray-500 mt-1">Measure just below the larynx (Adam's apple area)</p>
                  </div>

                  {/* Hip */}
                  <div>
                    <Label htmlFor="hip" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Hip * ({unit === "metric" ? "cm" : "inches"})
                    </Label>
                    <Input
                      type="number"
                      id="hip"
                      value={hip}
                      onChange={(e) => setHip(e.target.value)}
                      placeholder="At widest point"
                      step="0.1"
                      required
                    />
                    <p className="text-xs text-gray-500 mt-1">Measure at the widest point of your hips</p>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-primary-500 hover:bg-primary-600 text-white py-3 rounded-lg font-semibold"
                >
                  Calculate Body Fat Percentage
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
            <Card className="mb-8 border-l-4 border-l-primary-500">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <Activity className={`h-16 w-16 mx-auto mb-4 ${result.color}`} />
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                    Your Body Fat: <span className={result.color}>{result.bodyFat}%</span>
                  </h2>
                  <p className={`text-xl font-semibold mb-4 ${result.color}`}>{result.category}</p>
                  <p className="text-gray-600 dark:text-gray-400">{result.description}</p>
                </div>

                {/* Body Fat Categories */}
                <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 max-w-md mx-auto">
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4 text-center">Body Fat Categories for Women</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Essential Fat</span>
                      <span className="text-red-600 dark:text-red-400">10-12%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Athletic</span>
                      <span className="text-blue-600 dark:text-blue-400">14-20%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Fitness</span>
                      <span className="text-green-600 dark:text-green-400">21-24%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Average</span>
                      <span className="text-yellow-600 dark:text-yellow-400">25-31%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Above Average</span>
                      <span className="text-orange-600 dark:text-orange-400">32%+</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Educational Content */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Understanding Body Fat for Women</h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Why Body Fat Matters</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Body fat percentage is often more informative than BMI for assessing health and fitness. It distinguishes between fat mass and lean muscle mass.
                  </p>
                  
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Women vs. Men</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Women naturally have higher body fat percentages than men due to biological differences related to reproduction and hormone levels.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Measurement Tips</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400 mb-4">
                    <li>Measure at the same time of day</li>
                    <li>Don't suck in your stomach</li>
                    <li>Keep the tape measure level</li>
                    <li>Take measurements when relaxed</li>
                  </ul>
                  
                  <div className="bg-yellow-50 dark:bg-yellow-900 border border-yellow-200 dark:border-yellow-700 rounded-lg p-4">
                    <p className="text-sm text-yellow-800 dark:text-yellow-200">
                      <AlertTriangle className="h-4 w-4 inline mr-2" />
                      <strong>Note:</strong> This is an estimation method. For most accurate results, consider professional body composition analysis.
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
