import SEO from "@/components/SEO";
import { Card, CardContent } from "@/components/ui/card";
import { AlertTriangle, Heart, Shield, Info, Phone } from "lucide-react";

export default function Disclaimer() {
  return (
    <>
      <SEO
        title="Medical Disclaimer - SheCalculator"
        description="Important medical disclaimer for SheCalculator. Understand the limitations of our health calculators and the importance of professional medical advice."
        keywords="medical disclaimer, health calculator limitations, professional medical advice, informational purposes"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <AlertTriangle className="h-16 w-16 text-yellow-500 mx-auto mb-6" />
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Medical Disclaimer
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Important information about the use and limitations of
              SheCalculator's health and wellness tools.
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
              Last updated: January 2024
            </p>
          </div>

          {/* Emergency Notice */}
          <Card className="mb-8 border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20">
            <CardContent className="p-8">
              <div className="flex items-start">
                <Phone className="h-6 w-6 text-red-500 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <h2 className="text-xl font-bold text-red-800 dark:text-red-200 mb-2">
                    Medical Emergency
                  </h2>
                  <p className="text-red-700 dark:text-red-300">
                    <strong>
                      If you are experiencing a medical emergency, call
                      emergency services immediately (911 in the US) or go to
                      your nearest emergency room.
                    </strong>{" "}
                    Do not rely on any calculator or website for emergency
                    medical situations.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* General Disclaimer */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
                <Info className="mr-3 text-primary" />
                General Medical Disclaimer
              </h2>
              <div className="space-y-4 text-gray-600 dark:text-gray-400">
                <p>
                  The information, calculators, and tools provided on
                  SheCalculator are for{" "}
                  <strong>informational and educational purposes only</strong>.
                  They are not intended to be a substitute for professional
                  medical advice, diagnosis, or treatment.
                </p>
                <p>
                  <strong>
                    Always seek the advice of your physician or other qualified
                    health provider
                  </strong>{" "}
                  with any questions you may have regarding a medical condition,
                  pregnancy, fertility, or any health-related concerns. Never
                  disregard professional medical advice or delay in seeking it
                  because of something you have read on this website or
                  calculated using our tools.
                </p>
                <p>
                  The calculators and information on this website should{" "}
                  <strong>
                    not be used for diagnosing or treating a health problem or
                    disease
                  </strong>
                  . If you think you may have a medical emergency, call your
                  doctor or emergency services immediately.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Calculator Limitations */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
                <Shield className="mr-3 text-primary" />
                Calculator Limitations & Accuracy
              </h2>

              <div className="space-y-6">
                <div className="border-l-4 border-yellow-500 pl-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                    Estimates and Approximations
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    All calculations provided are estimates based on established
                    formulas and average population data. Individual results may
                    vary significantly due to unique biological factors, medical
                    history, and personal circumstances.
                  </p>
                </div>

                <div className="border-l-4 border-blue-500 pl-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                    Not Diagnostic Tools
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Our calculators are not diagnostic tools and cannot detect,
                    diagnose, or treat any medical condition. They provide
                    general health information based on the data you input.
                  </p>
                </div>

                <div className="border-l-4 border-purple-500 pl-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                    Individual Variation
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Every person is unique. Factors such as genetics, medical
                    conditions, medications, lifestyle, and other individual
                    characteristics can significantly affect the accuracy of any
                    health calculation.
                  </p>
                </div>

                <div className="border-l-4 border-green-500 pl-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                    Scientific Basis
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Our calculators are based on peer-reviewed research and
                    established medical formulas. However, science evolves, and
                    recommendations may change as new research becomes
                    available.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Specific Disclaimers */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
                <Heart className="mr-3 text-primary" />
                Specific Health Area Disclaimers
              </h2>

              <div className="space-y-4">
                <div className="bg-pink-50 dark:bg-pink-900/20 p-4 rounded-lg">
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                    Pregnancy & Fertility
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    Pregnancy and fertility calculators provide estimates only.
                    Actual fertility windows, due dates, and pregnancy
                    progression can vary. Always consult with your healthcare
                    provider for pregnancy and fertility concerns.
                  </p>
                </div>

                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                    Menstrual Health
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    Period and cycle tracking tools are for informational
                    purposes. Irregular cycles, missed periods, or unusual
                    symptoms should be discussed with a healthcare provider.
                  </p>
                </div>

                <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                    Nutrition & Diet
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    Nutritional calculators provide general guidelines.
                    Individual dietary needs vary based on health conditions,
                    allergies, metabolism, and other factors. Consult a
                    registered dietitian for personalized advice.
                  </p>
                </div>

                <div className="bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg">
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                    Body Composition & Weight
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    BMI, body fat, and weight calculators have limitations and
                    may not accurately reflect health status for all
                    individuals, especially athletes or those with high muscle
                    mass.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* No Professional Relationship */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                No Professional Relationship
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                The use of this website and its calculators does not create a
                doctor-patient relationship between you and SheCalculator, its
                creators, or any healthcare professionals associated with the
                content.
              </p>
              <p className="text-gray-600 dark:text-gray-400">
                We do not provide medical advice, and the information provided
                should not be considered as such. Any health decisions should be
                made in consultation with qualified healthcare professionals who
                know your individual medical history and circumstances.
              </p>
            </CardContent>
          </Card>

          {/* Liability Disclaimer */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                Limitation of Liability
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                SheCalculator and its creators shall not be held liable for any
                direct, indirect, incidental, special, or consequential damages
                arising from the use of this website or reliance on the
                information and calculations provided.
              </p>
              <p className="text-gray-600 dark:text-gray-400">
                Users assume full responsibility for their use of the website
                and any decisions made based on the information or calculations
                provided.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
