import { Card, CardContent } from "@/components/ui/card";
import { Check, AlertTriangle, Info } from "lucide-react";
import { CalculatorResult } from "@/types/calculator";

interface CalculatorResultProps {
  result: CalculatorResult;
  title: string;
}

export default function CalculatorResultDisplay({ result, title }: CalculatorResultProps) {
  const getResultIcon = () => {
    if (result.category?.toLowerCase().includes('normal') || result.category?.toLowerCase().includes('healthy')) {
      return <Check className="text-green-500" size={24} />;
    } else if (result.category?.toLowerCase().includes('risk') || result.category?.toLowerCase().includes('obese')) {
      return <AlertTriangle className="text-red-500" size={24} />;
    } else {
      return <Info className="text-blue-500" size={24} />;
    }
  };

  const getResultColor = () => {
    if (result.category?.toLowerCase().includes('normal') || result.category?.toLowerCase().includes('healthy')) {
      return 'bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900 dark:to-green-800';
    } else if (result.category?.toLowerCase().includes('risk') || result.category?.toLowerCase().includes('obese')) {
      return 'bg-gradient-to-r from-red-50 to-red-100 dark:from-red-900 dark:to-red-800';
    } else {
      return 'bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900 dark:to-blue-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Result Display */}
      <Card className={`${getResultColor()} border-0`}>
        <CardContent className="p-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white dark:bg-gray-800 rounded-full mb-4 shadow-lg">
            {getResultIcon()}
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            {title}: <span className="text-primary">{result.value} {result.unit}</span>
          </h3>
          {result.category && (
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">{result.category}</p>
          )}
          {result.interpretation && (
            <p className="text-gray-600 dark:text-gray-400">{result.interpretation}</p>
          )}
        </CardContent>
      </Card>

      {/* Adsense Slot */}
      <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-4 text-center">
        <div className="bg-gray-200 dark:bg-gray-700 rounded p-4 text-xs text-gray-500">
          Advertisement Space (336x280) - Results Area
        </div>
      </div>

      {/* Recommendations */}
      {result.recommendations && result.recommendations.length > 0 && (
        <Card>
          <CardContent className="p-6">
            <h4 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">Recommendations</h4>
            <ul className="space-y-2">
              {result.recommendations.map((rec, index) => (
                <li key={index} className="flex items-start">
                  <Check className="text-green-500 mr-2 mt-1 flex-shrink-0" size={16} />
                  <span className="text-gray-600 dark:text-gray-400">{rec}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
