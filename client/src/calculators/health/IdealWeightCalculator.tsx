import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import SEO from "@/components/SEO";
import AdSenseSlot from "@/components/AdSenseSlot";
import { Target, Info } from "lucide-react";

interface IdealWeightResult {
  robinson: number;
  miller: number;
  devine: number;
  hamwi: number;
  healthy: { min: number; max: number };
  current: number;
  difference: number;
  status: string;
}

export default function IdealWeightCalculator() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [heightUnit, setHeightUnit] = useState("cm");
  const [weightUnit, setWeightUnit] = useState("kg");
  const [frameSize, setFrameSize] = useState("medium");
  const [result, setResult] = useState<IdealWeightResult | null>(null);

  const calculateIdealWeight = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!height || !weight) return;

    let heightInCm = parseFloat(height);
    let weightInKg = parseFloat(weight);

    // Convert to metric
    if (heightUnit === "ft") {
      heightInCm = heightInCm * 30.48;
    }
    if (weightUnit === "lbs") {
      weightInKg = weightInKg * 0.453592;
    }

    const heightInInches = heightInCm / 2.54;

    // Different formulas for ideal weight (for women)
    const robinson = (49 + 1.7 * (heightInInches - 60)) * (frameSize === "small" ? 0.9 : frameSize === "large" ? 1.1 : 1);
    const miller = (53.1 + 1.36 * (heightInInches - 60)) * (frameSize === "small" ? 0.9 : frameSize === "large" ? 1.1 : 1);
    const devine = (45.5 + 2.3 * (heightInInches - 60)) * (frameSize === "small" ? 0.9 : frameSize === "large" ? 1.1 : 1);
    const hamwi = (45.5 + 2.2 * (heightInInches - 60)) * (frameSize === "small" ? 0.9 : frameSize === "large" ? 1.1 : 1);

    // Healthy BMI range (18.5-24.9)
    const heightInM = heightInCm / 100;
    const healthyMin = 18.5 * heightInM * heightInM;
    const healthyMax = 24.9 * heightInM * heightInM;

    const average = (robinson + miller + devine + hamwi) / 4;
    const difference = weightInKg - average;

    let status;
    if (Math.abs(difference) <= 2) {
      status = "You're at your ideal weight range!";
    } else if (difference > 0) {
      status = `You're ${Math.abs(difference).toFixed(1)}kg above the ideal range.`;
    } else {
      status = `You're ${Math.abs(difference).toFixed(1)}kg below the ideal range.`;
    }

    setResult({
      robinson: Math.round(robinson * 10) / 10,
      miller: Math.round(miller * 10) / 10,
      devine: Math.round(devine * 10) / 10,
      hamwi: Math.round(hamwi * 10) / 10,
      healthy: { 
        min: Math.round(healthyMin * 10) / 10, 
        max: Math.round(healthyMax * 10) / 10 
      },
      current: Math.round(weightInKg * 10) / 10,
      difference: Math.round(difference * 10) / 10,
      status
    });
  };

  return (
    <>
      <SEO
        title="Ideal Weight Calculator for Women - Find Your Target Weight"
        description="Calculate your ideal weight using multiple proven formulas. Find your target weight range based on height, frame size, and body composition for women."
        keywords="ideal weight calculator women, target weight, healthy weight range, body frame size, women's health"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <Target className="h-16 w-16 text-primary-500 mx-auto mb-4" />
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              Ideal Weight Calculator for Women
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Find your ideal weight range using multiple proven formulas designed for women's body composition and frame size
            </p>
          </div>

          {/* Calculator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-center">Calculate Your Ideal Weight</CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <form onSubmit={calculateIdealWeight} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Height Input */}
                  <div>
                    <Label htmlFor="height" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Height *
                    </Label>
                    <div className="flex space-x-2">
                      <Input
                        type="number"
                        id="height"
                        value={height}
                        onChange={(e) => setHeight(e.target.value)}
                        placeholder={heightUnit === "cm" ? "Enter height in cm" : "Enter height in feet"}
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

                  {/* Weight Input */}
                  <div>
                    <Label htmlFor="weight" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Current Weight *
                    </Label>
                    <div className="flex space-x-2">
                      <Input
                        type="number"
                        id="weight"
                        value={weight}
                        onChange={(e) => setWeight(e.target.value)}
                        placeholder={weightUnit === "kg" ? "Enter weight in kg" : "Enter weight in lbs"}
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

                {/* Frame Size */}
                <div>
                  <Label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Body Frame Size
                  </Label>
                  <Select value={frameSize} onValueChange={setFrameSize}>
                    <SelectTrigger className="max-w-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="small">Small Frame</SelectItem>
                      <SelectItem value="medium">Medium Frame</SelectItem>
                      <SelectItem value="large">Large Frame</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-sm text-gray-500 mt-1">
                    Small: Fine bone structure, Medium: Average build, Large: Broad shoulders/hips
                  </p>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-primary-500 hover:bg-primary-600 text-white py-3 rounded-lg font-semibold"
                >
                  Calculate Ideal Weight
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
                  <div className="text-center mb-6">
                    <Target className="h-16 w-16 text-primary-500 mx-auto mb-4" />
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                      Current Weight: <span className="text-primary-600 dark:text-primary-400">{result.current}kg</span>
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-400">{result.status}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Detailed Results */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Formula Results */}
                <Card>
                  <CardHeader>
                    <CardTitle>Ideal Weight by Formula</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded">
                        <span className="font-medium">Robinson Formula</span>
                        <span className="text-primary-600 dark:text-primary-400 font-semibold">{result.robinson}kg</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded">
                        <span className="font-medium">Miller Formula</span>
                        <span className="text-primary-600 dark:text-primary-400 font-semibold">{result.miller}kg</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded">
                        <span className="font-medium">Devine Formula</span>
                        <span className="text-primary-600 dark:text-primary-400 font-semibold">{result.devine}kg</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded">
                        <span className="font-medium">Hamwi Formula</span>
                        <span className="text-primary-600 dark:text-primary-400 font-semibold">{result.hamwi}kg</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* BMI Range */}
                <Card>
                  <CardHeader>
                    <CardTitle>Healthy Weight Range</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center p-4 bg-green-50 dark:bg-green-900 rounded-lg">
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Healthy BMI Range (18.5-24.9)</p>
                        <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                          {result.healthy.min}kg - {result.healthy.max}kg
                        </p>
                      </div>
                      
                      <div className="bg-blue-50 dark:bg-blue-900 border border-blue-200 dark:border-blue-700 rounded-lg p-4">
                        <p className="text-sm text-blue-800 dark:text-blue-200">
                          <Info className="h-4 w-4 inline mr-2" />
                          <strong>Note:</strong> Ideal weight varies based on muscle mass, bone density, and individual body composition.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* Educational Content */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Understanding Ideal Weight for Women</h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">About the Formulas</h3>
                  <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                    <li><strong>Robinson (1983):</strong> Based on height and gender</li>
                    <li><strong>Miller (1983):</strong> Modification of Devine formula</li>
                    <li><strong>Devine (1974):</strong> Originally for drug dosing</li>
                    <li><strong>Hamwi (1964):</strong> Quick calculation method</li>
                  </ul>
                  
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4 mt-6">Frame Size Guide</h3>
                  <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                    <li><strong>Small:</strong> Delicate bone structure, narrow wrists</li>
                    <li><strong>Medium:</strong> Average bone structure</li>
                    <li><strong>Large:</strong> Broad shoulders, larger wrists</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Important Considerations</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400">
                    <li>These are estimates, not absolute targets</li>
                    <li>Muscle weighs more than fat</li>
                    <li>Age affects ideal weight ranges</li>
                    <li>Individual health conditions matter</li>
                    <li>Body composition is more important than weight alone</li>
                  </ul>
                  
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4 mt-6">For Women Specifically</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400">
                    <li>Higher body fat percentage is normal</li>
                    <li>Hormonal changes affect weight</li>
                    <li>Pregnancy and menopause considerations</li>
                    <li>Bone density variations with age</li>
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
