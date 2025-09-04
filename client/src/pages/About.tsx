import { Card, CardContent } from "@/components/ui/card";
import SEO from "@/components/SEO";
import { Heart, Target, Users, Award, Shield, BookOpen } from "lucide-react";

export default function About() {
  return (
    <>
      <SEO
        title="About SheCalculator - Empowering Women's Health & Wellness"
        description="Learn about SheCalculator's mission to provide specialized health, pregnancy, nutrition, and finance calculators designed specifically for women's unique needs and life stages."
        keywords="about SheCalculator, women's health tools, calculator platform, health technology, women's wellness"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              About <span className="text-primary">SheCalculator</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Empowering women with specialized calculators and tools designed for every stage of life, from health and wellness to financial planning and family milestones.
            </p>
          </div>

          {/* Mission Statement */}
          <Card className="mb-16 bg-gradient-to-r from-primary-50 to-purple-50 dark:from-primary-900 dark:to-purple-900 border-0">
            <CardContent className="p-12 text-center">
              <Heart className="mx-auto mb-6 text-primary" size={64} />
              <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-6">Our Mission</h2>
              <p className="text-lg text-gray-700 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed">
                We believe every woman deserves access to accurate, personalized health and lifestyle tools that understand her unique needs. SheCalculator was created to fill the gap in gender-specific health calculators, providing women with reliable, science-based tools for informed decision-making about their health, pregnancy, nutrition, and financial wellness.
              </p>
            </CardContent>
          </Card>

          {/* Why We're Different */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 text-center mb-12">
              Why SheCalculator is Different
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card className="hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-8 text-center">
                  <Target className="mx-auto mb-4 text-primary" size={48} />
                  <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">Women-Focused Design</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Every calculator is designed with women's physiology, life stages, and unique health considerations in mind.
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-8 text-center">
                  <BookOpen className="mx-auto mb-4 text-primary" size={48} />
                  <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">Evidence-Based</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    All calculations are based on peer-reviewed research and medical guidelines specific to women's health.
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-8 text-center">
                  <Shield className="mx-auto mb-4 text-primary" size={48} />
                  <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">Privacy First</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Your health data stays private. We don't store personal information or track individual calculations.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Our Story */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Our Story</h2>
                <div className="prose dark:prose-invert max-w-none">
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    SheCalculator was born from a simple observation: most health and wellness calculators were designed with a "one-size-fits-all" approach that didn't account for women's unique physiological differences and life experiences.
                  </p>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    As a team of healthcare professionals, nutritionists, and women's health advocates, we recognized the need for specialized tools that consider factors like hormonal fluctuations, pregnancy, menopause, and the unique health challenges women face.
                  </p>
                  <p className="text-gray-600 dark:text-gray-400">
                    Today, SheCalculator serves thousands of women worldwide, providing them with the tools and knowledge they need to make informed decisions about their health and wellness journey.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">What We Offer</h2>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-2 h-2 bg-primary rounded-full mt-2 mr-3"></div>
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100">20+ Specialized Calculators</h4>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">From BMI and ovulation to pregnancy tracking and financial planning</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-2 h-2 bg-primary rounded-full mt-2 mr-3"></div>
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100">Educational Content</h4>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">Expert articles and guides on women's health topics</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-2 h-2 bg-primary rounded-full mt-2 mr-3"></div>
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100">Personalized Results</h4>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">Tailored recommendations based on your individual inputs</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-2 h-2 bg-primary rounded-full mt-2 mr-3"></div>
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100">Free Access</h4>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">All calculators and resources are completely free to use</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Impact Stats */}
          <Card className="mb-16">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 text-center mb-8">Our Impact</h2>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">50K+</div>
                  <div className="text-gray-600 dark:text-gray-400">Women Served</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">500K+</div>
                  <div className="text-gray-600 dark:text-gray-400">Calculations Made</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">20+</div>
                  <div className="text-gray-600 dark:text-gray-400">Specialized Tools</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">98%</div>
                  <div className="text-gray-600 dark:text-gray-400">User Satisfaction</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Values */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 text-center mb-12">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-8">
                  <Award className="mb-4 text-primary" size={48} />
                  <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">Accuracy & Reliability</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    We maintain the highest standards of accuracy in all our calculations, using validated formulas and staying current with medical research.
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-8">
                  <Users className="mb-4 text-primary" size={48} />
                  <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">Inclusivity & Accessibility</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Our tools are designed to be accessible to all women, regardless of age, background, or technical expertise.
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-8">
                  <Shield className="mb-4 text-primary" size={48} />
                  <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">Privacy & Security</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    We prioritize user privacy and never store personal health information. Your data belongs to you.
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-8">
                  <Heart className="mb-4 text-primary" size={48} />
                  <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">Empowerment</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    We believe in empowering women with knowledge and tools to make informed decisions about their health and wellbeing.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Disclaimer */}
          <Card className="bg-yellow-50 dark:bg-yellow-900 border-yellow-200 dark:border-yellow-700">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold text-yellow-800 dark:text-yellow-200 mb-4">Important Disclaimer</h3>
              <p className="text-yellow-800 dark:text-yellow-200">
                SheCalculator provides educational tools and information for general wellness purposes. Our calculators are not intended to replace professional medical advice, diagnosis, or treatment. Always consult with qualified healthcare professionals for personalized medical guidance and before making any health-related decisions.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
