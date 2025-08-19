import { Card, CardContent } from "@/components/ui/card";
import SEO from "@/components/SEO";
import { Heart, Target, Users, Shield } from "lucide-react";

export default function About() {
  const values = [
    {
      icon: Heart,
      title: "Women-Focused",
      description: "Every calculator is designed with women's unique health and lifestyle needs in mind.",
    },
    {
      icon: Target,
      title: "Accuracy",
      description: "We use scientifically-backed formulas and methods to ensure reliable results.",
    },
    {
      icon: Users,
      title: "Community",
      description: "Building a supportive community where women can make informed health decisions.",
    },
    {
      icon: Shield,
      title: "Privacy",
      description: "Your personal information and calculations are private and secure.",
    },
  ];

  return (
    <>
      <SEO
        title="About SheCalculator - Empowering Women with Smart Health Tools"
        description="Learn about SheCalculator's mission to provide women with accurate, easy-to-use calculators for health, pregnancy, fitness, and financial planning."
        keywords="about SheCalculator, women's health tools, calculator website, women's wellness"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              About SheCalculator
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Empowering women with smart, accurate calculators for health, lifestyle, and financial decisions.
            </p>
          </div>

          {/* Mission */}
          <Card className="mb-12">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Our Mission</h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-4">
                At SheCalculator, we believe every woman deserves access to reliable, easy-to-use tools that help her make informed decisions about her health, body, and future. Our comprehensive collection of calculators is specifically designed to address the unique needs and considerations that women face throughout their lives.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                From tracking menstrual cycles and planning pregnancies to calculating fitness goals and managing finances, we provide the tools you need to take control of your wellness journey.
              </p>
            </CardContent>
          </Card>

          {/* Values */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-8 text-center">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {values.map((value) => (
                <Card key={value.title} className="hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center mr-4">
                        <value.icon className="h-6 w-6 text-primary" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                        {value.title}
                      </h3>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* What We Offer */}
          <Card className="mb-12">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">What We Offer</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">Health & Fitness</h3>
                  <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                    <li>• BMI, BMR, and TDEE calculators</li>
                    <li>• Body fat percentage estimation</li>
                    <li>• Ideal weight calculations</li>
                    <li>• Fitness goal planning</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">Pregnancy & Fertility</h3>
                  <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                    <li>• Ovulation tracking</li>
                    <li>• Due date calculations</li>
                    <li>• Pregnancy weight gain tracking</li>
                    <li>• Fertility window predictions</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">Nutrition & Diet</h3>
                  <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                    <li>• Calorie and macro calculations</li>
                    <li>• Water intake recommendations</li>
                    <li>• Weight loss planning</li>
                    <li>• Intermittent fasting schedules</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">Beauty & Finance</h3>
                  <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                    <li>• Hair and nail growth tracking</li>
                    <li>• Body measurement calculations</li>
                    <li>• Financial planning tools</li>
                    <li>• Wedding and childcare budgeting</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Why Choose Us */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Why Choose SheCalculator?</h2>
              <div className="space-y-4 text-gray-600 dark:text-gray-400">
                <p>
                  <strong className="text-gray-900 dark:text-gray-100">Scientific Accuracy:</strong> All our calculators are based on established medical and scientific formulas, ensuring you get reliable results.
                </p>
                <p>
                  <strong className="text-gray-900 dark:text-gray-100">Women-Specific Design:</strong> Unlike generic calculators, ours account for women's unique physiological differences and life stages.
                </p>
                <p>
                  <strong className="text-gray-900 dark:text-gray-100">Easy to Use:</strong> Clean, intuitive interfaces make complex calculations simple and accessible for everyone.
                </p>
                <p>
                  <strong className="text-gray-900 dark:text-gray-100">Comprehensive Coverage:</strong> From health and fitness to finance and beauty, we cover all aspects of modern women's lives.
                </p>
                <p>
                  <strong className="text-gray-900 dark:text-gray-100">Always Free:</strong> All our calculators are completely free to use, with no hidden fees or premium subscriptions.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Disclaimer */}
          <div className="mt-12 p-6 bg-yellow-50 dark:bg-yellow-900 border border-yellow-200 dark:border-yellow-700 rounded-lg">
            <h3 className="text-lg font-semibold text-yellow-800 dark:text-yellow-200 mb-2">Important Disclaimer</h3>
            <p className="text-sm text-yellow-700 dark:text-yellow-300">
              SheCalculator provides tools for educational and informational purposes only. Results from our calculators should not replace professional medical, financial, or other expert advice. Always consult with qualified professionals for personalized guidance regarding your health, finances, or other important decisions.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
