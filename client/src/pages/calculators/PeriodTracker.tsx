import SEO from "@/components/SEO";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Clock } from "lucide-react";

export default function PeriodTracker() {
  return (
    <div className="container mx-auto px-4 py-8">
      <SEO 
        title="Period Tracker - Monitor Your Menstrual Cycle | SheCalculator"
        description="Track your menstrual cycle patterns and symptoms with our comprehensive period tracker. Coming soon!"
        keywords="period tracker, menstrual cycle, cycle tracking, period calendar"
      />
      
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-accent-100 dark:bg-accent-900 text-accent-500 rounded-full mb-4">
            <Calendar size={32} />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Period Tracker
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Monitor your menstrual cycle patterns and symptoms with our comprehensive tracking tool.
          </p>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <Clock className="text-primary" size={24} />
              Coming Soon
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-12">
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-8 mb-6">
                <h3 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-gray-100">
                  Advanced Period Tracking
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  We're building a comprehensive period tracker that will help you monitor your menstrual cycle, 
                  predict future periods, track symptoms, and gain insights into your reproductive health.
                </p>
                <div className="grid md:grid-cols-2 gap-4 text-left">
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100">Features will include:</h4>
                    <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                      <li>• Cycle length tracking</li>
                      <li>• Period prediction</li>
                      <li>• Symptom logging</li>
                      <li>• Mood tracking</li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100">Additional benefits:</h4>
                    <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                      <li>• Fertility window insights</li>
                      <li>• Historical data analysis</li>
                      <li>• Export capabilities</li>
                      <li>• Privacy-focused design</li>
                    </ul>
                  </div>
                </div>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-500">
                This calculator is currently under development. Check back soon for the full experience!
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}