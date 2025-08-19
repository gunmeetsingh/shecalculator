import SEO from '@/components/SEO';
import { Card, CardContent } from '@/components/ui/card';
import { FileText, AlertTriangle, Scale, Shield, Users, Mail } from 'lucide-react';

export default function TermsOfService() {
  return (
    <>
      <SEO
        title="Terms of Service - SheCalculator Legal Terms & Conditions"
        description="Read SheCalculator's terms of service and legal conditions. Understand your rights and responsibilities when using our women's health calculators."
        keywords="terms of service, legal terms, SheCalculator conditions, user agreement"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <FileText className="h-12 w-12 text-primary mr-4" />
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100">
                Terms of Service
              </h1>
            </div>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Please read these terms carefully before using SheCalculator services
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-500 mt-4">
              Last updated: March 15, 2024
            </p>
          </div>

          {/* Important Notice */}
          <Card className="mb-8 border-yellow-200 dark:border-yellow-700 bg-yellow-50 dark:bg-yellow-900/20">
            <CardContent className="p-8">
              <div className="flex items-center mb-4">
                <AlertTriangle className="h-8 w-8 text-yellow-600 dark:text-yellow-400 mr-3" />
                <h2 className="text-2xl font-bold text-yellow-800 dark:text-yellow-200">Important Medical Disclaimer</h2>
              </div>
              <div className="space-y-3 text-yellow-800 dark:text-yellow-200">
                <p className="font-semibold">
                  SheCalculator is for educational and informational purposes only and is not intended as medical advice.
                </p>
                <p>
                  Our calculators provide general health information based on established formulas, but they cannot 
                  replace professional medical advice, diagnosis, or treatment. Always consult with qualified healthcare 
                  professionals for personalized medical guidance.
                </p>
                <p className="text-sm">
                  If you have a medical emergency, contact your doctor or emergency services immediately.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Agreement to Terms */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <Scale className="h-8 w-8 text-primary mr-3" />
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Agreement to Terms</h2>
              </div>
              
              <div className="space-y-4 text-gray-600 dark:text-gray-400">
                <p>
                  By accessing and using SheCalculator ("the Service"), you accept and agree to be bound by the terms 
                  and provision of this agreement.
                </p>
                <p>
                  If you do not agree to abide by the above, please do not use this service. These terms apply to all 
                  visitors, users, and others who access or use the service.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Service Description */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Service Description</h2>
              
              <div className="space-y-4 text-gray-600 dark:text-gray-400">
                <p>
                  SheCalculator provides web-based health, fitness, pregnancy, nutrition, and financial calculators 
                  specifically designed for women. Our services include:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Health and fitness calculators (BMI, BMR, body fat, etc.)</li>
                  <li>Pregnancy and fertility tracking tools</li>
                  <li>Menstrual cycle and period tracking calculators</li>
                  <li>Nutrition and diet planning tools</li>
                  <li>Beauty and body measurement calculators</li>
                  <li>Financial planning calculators for women</li>
                  <li>Educational content and health articles</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* User Responsibilities */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <Users className="h-8 w-8 text-primary mr-3" />
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">User Responsibilities</h2>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-3">Accurate Information</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    You are responsible for providing accurate information when using our calculators. Inaccurate 
                    inputs may lead to incorrect results.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-3">Age Requirements</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    You must be at least 13 years old to use our service. Users under 18 should have parental 
                    guidance when using health-related calculators.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-3">Prohibited Uses</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-3">You may not use our service:</p>
                  <ul className="list-disc list-inside space-y-1 text-gray-600 dark:text-gray-400 ml-4">
                    <li>For any unlawful purpose or to solicit unlawful activity</li>
                    <li>To violate any international, federal, provincial, or state regulations or laws</li>
                    <li>To transmit or procure the sending of any advertising or promotional material</li>
                    <li>To impersonate or attempt to impersonate the company, employees, or other users</li>
                    <li>To harass, abuse, insult, harm, defame, slander, disparage, intimidate, or discriminate</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Disclaimers and Limitations */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <Shield className="h-8 w-8 text-primary mr-3" />
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Disclaimers and Limitations</h2>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-3">No Medical Advice</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    SheCalculator does not provide medical advice. Our calculators and content are for informational 
                    purposes only and should not be used as a substitute for professional medical advice, diagnosis, 
                    or treatment.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-3">Accuracy of Information</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    While we strive to provide accurate calculators based on established formulas, we make no 
                    representations or warranties about the accuracy, reliability, completeness, or timeliness 
                    of any information on our website.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-3">Limitation of Liability</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    In no event shall SheCalculator, its affiliates, agents, directors, employees, suppliers, 
                    or licensors be liable for any indirect, incidental, special, consequential, or punitive damages 
                    arising from your use of the service.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-3">Service Availability</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    We do not guarantee that our service will be available at all times. We may experience hardware, 
                    software, or other problems or need to perform maintenance related to the service.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Intellectual Property */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Intellectual Property Rights</h2>
              
              <div className="space-y-4 text-gray-600 dark:text-gray-400">
                <p>
                  The service and its original content, features, and functionality are and will remain the exclusive 
                  property of SheCalculator and its licensors.
                </p>
                <p>
                  The service is protected by copyright, trademark, and other laws. Our trademarks and trade dress 
                  may not be used in connection with any product or service without our prior written consent.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Privacy Policy */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Privacy Policy</h2>
              
              <p className="text-gray-600 dark:text-gray-400">
                Your privacy is important to us. Please review our Privacy Policy, which also governs your use 
                of the service, to understand our practices. Our Privacy Policy explains how we collect, use, 
                and protect your information when you use our service.
              </p>
            </CardContent>
          </Card>

          {/* Termination */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Termination</h2>
              
              <div className="space-y-4 text-gray-600 dark:text-gray-400">
                <p>
                  We may terminate or suspend access immediately, without prior notice or liability, for any reason 
                  whatsoever, including without limitation if you breach the Terms.
                </p>
                <p>
                  Upon termination, your right to use the service will cease immediately. If you wish to terminate 
                  your account, you may simply discontinue using the service.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Changes to Terms */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Changes to Terms</h2>
              
              <div className="space-y-4 text-gray-600 dark:text-gray-400">
                <p>
                  We reserve the right, at our sole discretion, to modify or replace these Terms at any time. 
                  If a revision is material, we will try to provide at least 30 days notice prior to any new 
                  terms taking effect.
                </p>
                <p>
                  What constitutes a material change will be determined at our sole discretion. By continuing 
                  to access or use our service after those revisions become effective, you agree to be bound 
                  by the revised terms.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card className="border-primary-200 dark:border-primary-700 bg-primary-50 dark:bg-primary-900/20">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <Mail className="h-8 w-8 text-primary mr-3" />
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Contact Us</h2>
              </div>
              
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                If you have any questions about these Terms of Service, please contact us:
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Email</h3>
                  <p className="text-gray-600 dark:text-gray-400">legal@shecalculator.com</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Website</h3>
                  <p className="text-gray-600 dark:text-gray-400">www.shecalculator.com/contact</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Governing Law */}
          <div className="mt-8 text-center">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Governing Law</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  These Terms shall be interpreted and governed by the laws of the jurisdiction in which 
                  SheCalculator operates, without regard to its conflict of law provisions. Our failure to 
                  enforce any right or provision of these Terms will not be considered a waiver of those rights.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
