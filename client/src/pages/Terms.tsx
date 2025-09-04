import { Card, CardContent } from "@/components/ui/card";
import SEO from "@/components/SEO";
import { FileText, AlertTriangle, Scale, Shield } from "lucide-react";

export default function Terms() {
  return (
    <>
      <SEO
        title="Terms of Service - SheCalculator Usage Terms & Conditions"
        description="Read SheCalculator's terms of service to understand your rights and responsibilities when using our women's health calculators and wellness tools."
        keywords="SheCalculator terms of service, usage terms, user agreement, calculator terms, health tools agreement"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Terms of Service
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Please read these terms carefully before using SheCalculator services.
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
              Last updated: March 15, 2024
            </p>
          </div>

          {/* Important Notice */}
          <Card className="mb-8 bg-gradient-to-r from-red-50 to-red-100 dark:from-red-900 dark:to-red-800 border-red-200 dark:border-red-700">
            <CardContent className="p-8">
              <div className="flex items-center mb-4">
                <AlertTriangle className="text-red-600 dark:text-red-400 mr-3" size={32} />
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Important Medical Disclaimer</h2>
              </div>
              <p className="text-gray-700 dark:text-gray-300 text-lg">
                SheCalculator provides educational tools and general health information only. Our calculators are NOT medical devices and should never replace professional medical advice, diagnosis, or treatment.
              </p>
            </CardContent>
          </Card>

          <div className="space-y-8">
            {/* Acceptance of Terms */}
            <Card>
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <FileText className="text-primary mr-3" size={24} />
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Acceptance of Terms</h2>
                </div>
                
                <div className="space-y-4 text-gray-600 dark:text-gray-400">
                  <p>
                    By accessing and using SheCalculator ("we," "our," or "us"), you accept and agree to be bound by the terms and provision of this agreement.
                  </p>
                  <p>
                    If you do not agree to abide by the above, please do not use this service. These terms apply to all visitors, users, and others who access or use the service.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Description of Service */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Description of Service</h2>
                
                <div className="space-y-4 text-gray-600 dark:text-gray-400">
                  <p>
                    SheCalculator provides free online calculators and educational content focused on women's health, wellness, pregnancy, nutrition, and financial planning. Our services include:
                  </p>
                  <ul className="space-y-2">
                    <li>• Health and fitness calculators (BMI, BMR, body fat, etc.)</li>
                    <li>• Pregnancy and fertility tracking tools</li>
                    <li>• Period and menstrual cycle calculators</li>
                    <li>• Nutrition and diet planning tools</li>
                    <li>• Beauty and body measurement calculators</li>
                    <li>• Financial planning calculators for women</li>
                    <li>• Educational articles and blog content</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Medical Disclaimer */}
            <Card>
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <Shield className="text-primary mr-3" size={24} />
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Medical Disclaimer</h2>
                </div>
                
                <div className="space-y-4 text-gray-600 dark:text-gray-400">
                  <p><strong>IMPORTANT:</strong> The information provided by SheCalculator is for educational and informational purposes only and should not be considered medical advice.</p>
                  
                  <div className="bg-yellow-50 dark:bg-yellow-900 border border-yellow-200 dark:border-yellow-700 rounded-lg p-4">
                    <h3 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">Key Points:</h3>
                    <ul className="space-y-1 text-yellow-800 dark:text-yellow-200 text-sm">
                      <li>• Always consult qualified healthcare professionals for medical advice</li>
                      <li>• Our calculators are screening tools, not diagnostic instruments</li>
                      <li>• Individual results may vary based on personal health factors</li>
                      <li>• For medical emergencies, contact emergency services immediately</li>
                      <li>• We do not provide medical diagnoses or treatment recommendations</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* User Responsibilities */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">User Responsibilities</h2>
                
                <div className="space-y-4 text-gray-600 dark:text-gray-400">
                  <p>As a user of SheCalculator, you agree to:</p>
                  <ul className="space-y-2">
                    <li>• Provide accurate information when using our calculators</li>
                    <li>• Use the service for personal, non-commercial purposes only</li>
                    <li>• Not attempt to reverse engineer or copy our calculators</li>
                    <li>• Respect intellectual property rights</li>
                    <li>• Not use the service for any illegal or unauthorized purpose</li>
                    <li>• Not transmit any malicious code or attempt to harm the system</li>
                    <li>• Understand that results are estimates and may not be perfectly accurate</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Intellectual Property */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Intellectual Property Rights</h2>
                
                <div className="space-y-4 text-gray-600 dark:text-gray-400">
                  <p>
                    The service and its original content, features, and functionality are and will remain the exclusive property of SheCalculator and its licensors. The service is protected by copyright, trademark, and other laws.
                  </p>
                  <p>
                    You may not duplicate, copy, or reuse any portion of the HTML/CSS, JavaScript, or visual design elements without express written permission from us.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Accuracy and Reliability */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Accuracy and Reliability</h2>
                
                <div className="space-y-4 text-gray-600 dark:text-gray-400">
                  <p>
                    While we strive to provide accurate calculations based on established formulas and scientific research, we cannot guarantee:
                  </p>
                  <ul className="space-y-2">
                    <li>• Perfect accuracy of all calculations</li>
                    <li>• That our tools will meet your specific needs</li>
                    <li>• Uninterrupted or error-free service</li>
                    <li>• That all information is current or complete</li>
                  </ul>
                  <p>
                    Users should verify important calculations with healthcare professionals and use multiple sources when making health decisions.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Limitation of Liability */}
            <Card>
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <Scale className="text-primary mr-3" size={24} />
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Limitation of Liability</h2>
                </div>
                
                <div className="space-y-4 text-gray-600 dark:text-gray-400">
                  <p>
                    In no event shall SheCalculator, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your use of the service.
                  </p>
                  <p>
                    This includes but is not limited to damages for:
                  </p>
                  <ul className="space-y-1">
                    <li>• Medical decisions based on our calculations</li>
                    <li>• Health outcomes related to our recommendations</li>
                    <li>• Financial decisions based on our financial calculators</li>
                    <li>• Service interruptions or errors</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Privacy and Data */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Privacy and Data</h2>
                
                <div className="space-y-4 text-gray-600 dark:text-gray-400">
                  <p>
                    Your privacy is important to us. Our collection and use of personal information is governed by our Privacy Policy, which is incorporated into these terms by reference.
                  </p>
                  <p>
                    Key privacy points:
                  </p>
                  <ul className="space-y-1">
                    <li>• We don't store your calculation inputs or results</li>
                    <li>• No personal health data is retained on our servers</li>
                    <li>• Anonymous usage analytics may be collected</li>
                    <li>• You control your newsletter subscriptions</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Third-Party Links */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Third-Party Links and Services</h2>
                
                <div className="space-y-4 text-gray-600 dark:text-gray-400">
                  <p>
                    Our service may contain links to third-party websites or services that are not owned or controlled by SheCalculator. We have no control over, and assume no responsibility for, the content, privacy policies, or practices of any third-party websites or services.
                  </p>
                  <p>
                    You acknowledge and agree that we shall not be responsible or liable for any damage or loss caused by your use of any third-party content, goods, or services.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Termination */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Termination</h2>
                
                <div className="space-y-4 text-gray-600 dark:text-gray-400">
                  <p>
                    We may terminate or suspend your access immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.
                  </p>
                  <p>
                    Upon termination, your right to use the service will cease immediately.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Changes to Terms */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Changes to Terms</h2>
                
                <div className="space-y-4 text-gray-600 dark:text-gray-400">
                  <p>
                    We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material, we will try to provide at least 30 days notice prior to any new terms taking effect.
                  </p>
                  <p>
                    By continuing to access or use our service after those revisions become effective, you agree to be bound by the revised terms.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Governing Law */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Governing Law</h2>
                
                <div className="text-gray-600 dark:text-gray-400">
                  <p>
                    These Terms shall be interpreted and governed by the laws of the jurisdiction where our company is established, without regard to its conflict of law provisions. Our failure to enforce any right or provision of these Terms will not be considered a waiver of those rights.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <Card className="bg-primary-50 dark:bg-primary-900 border-primary-200 dark:border-primary-700">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Contact Us</h2>
                
                <div className="text-gray-700 dark:text-gray-300">
                  <p className="mb-4">
                    If you have any questions about these Terms of Service, please contact us:
                  </p>
                  <ul className="space-y-2">
                    <li>• Email: legal@shecalculator.com</li>
                    <li>• Contact form: Available on our Contact page</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
