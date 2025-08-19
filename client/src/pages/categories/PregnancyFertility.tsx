import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import SEO from "@/components/SEO";
import { getCalculatorsByCategory } from "@/config/calculators";

export default function PregnancyFertility() {
  const calculators = getCalculatorsByCategory("pregnancy-fertility");

  return (
    <>
      <SEO
        title="Pregnancy & Fertility Calculators - Ovulation, Due Date & More"
        description="Track your fertility window, calculate due dates, and monitor pregnancy progress with our specialized calculators for women's reproductive health."
        keywords="ovulation calculator, due date calculator, pregnancy calculator, fertility tracker, conception calculator, pregnancy weight gain"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Pregnancy & Fertility Calculators
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Navigate your fertility journey and pregnancy with confidence using our comprehensive collection of specialized calculators designed for women's reproductive health.
            </p>
          </div>

          {/* Calculators Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {calculators.map((calculator) => {
              const IconComponent = calculator.icon;
              return (
                <Link key={calculator.id} href={calculator.href}>
                  <Card className="h-full hover:shadow-lg transition-all duration-300 group hover:border-primary/20 dark:hover:border-primary/40 cursor-pointer hover:scale-105">
                    <CardContent className="p-6 text-center">
                      <div className={`w-16 h-16 ${calculator.color} rounded-full flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform duration-300`}>
                        <IconComponent className="h-8 w-8" />
                      </div>
                      <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2 group-hover:text-primary transition-colors">
                        {calculator.name}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {calculator.description}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>

          {/* Information Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                  Understanding Your Fertility
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Knowledge is power when it comes to fertility and pregnancy planning. Our calculators help you understand your body's natural rhythms.
                  </p>
                  <ul className="text-gray-600 dark:text-gray-400 space-y-2">
                    <li>• Track your ovulation cycle for optimal conception timing</li>
                    <li>• Calculate your most fertile days each month</li>
                    <li>• Understand your menstrual cycle patterns</li>
                    <li>• Plan pregnancy timing based on your goals</li>
                    <li>• Monitor early pregnancy development</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                  Pregnancy Milestone Tracking
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Pregnancy is an exciting journey with many important milestones to track and celebrate:
                  </p>
                  <ol className="text-gray-600 dark:text-gray-400 space-y-2">
                    <li>1. <strong>Due Date Calculation</strong> - Know when to expect your baby</li>
                    <li>2. <strong>Trimester Tracking</strong> - Understand each stage of development</li>
                    <li>3. <strong>Weight Gain Monitoring</strong> - Ensure healthy pregnancy progression</li>
                    <li>4. <strong>Baby Movement</strong> - Track kicks and fetal activity</li>
                    <li>5. <strong>Appointment Scheduling</strong> - Plan prenatal care visits</li>
                  </ol>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
