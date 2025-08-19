import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import SEO from "@/components/SEO";
import { getCalculatorsByCategory } from "@/config/calculators";

export default function Finance() {
  const calculators = getCalculatorsByCategory("finance");

  return (
    <>
      <SEO
        title="Financial Calculators for Women - Maternity, Childcare & Wedding"
        description="Plan your financial future with calculators for maternity leave pay, childcare costs, education savings, and wedding budgets. Smart financial planning for women."
        keywords="maternity leave calculator, childcare cost calculator, education savings calculator, wedding budget calculator, women financial planning"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Financial Planning Calculators
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Take control of your financial future with our specialized calculators designed for women's unique life events and financial goals. Plan for family, career, and major life milestones.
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
                  Women's Financial Planning
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Women face unique financial challenges and opportunities throughout their lives:
                  </p>
                  <ul className="text-gray-600 dark:text-gray-400 space-y-2">
                    <li>• Career interruptions for childcare and family responsibilities</li>
                    <li>• Longer life expectancy requiring more retirement savings</li>
                    <li>• Gender pay gap impacting lifetime earnings</li>
                    <li>• Major life events like marriage, children, and caring for aging parents</li>
                    <li>• Different risk tolerance and investment preferences</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                  Key Financial Milestones
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Plan ahead for these important financial milestones in a woman's life:
                  </p>
                  <ol className="text-gray-600 dark:text-gray-400 space-y-2">
                    <li>1. <strong>Emergency Fund</strong> - 3-6 months of expenses</li>
                    <li>2. <strong>Wedding Planning</strong> - Average cost budgeting</li>
                    <li>3. <strong>Maternity Leave</strong> - Income replacement planning</li>
                    <li>4. <strong>Childcare Costs</strong> - Ongoing expense budgeting</li>
                    <li>5. <strong>Education Savings</strong> - Children's future planning</li>
                    <li>6. <strong>Retirement Planning</strong> - Long-term financial security</li>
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
