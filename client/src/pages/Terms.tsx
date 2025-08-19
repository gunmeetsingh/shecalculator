import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import SEO from "@/components/SEO";

export default function Terms() {
  return (
    <>
      <SEO
        title="Terms of Service - SheCalculator"
        description="Read SheCalculator's terms of service to understand the rules and guidelines for using our women's health and lifestyle calculators."
        keywords="terms of service, user agreement, SheCalculator terms, calculator usage terms"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Terms of Service
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Last updated: March 15, 2024
            </p>
          </div>

          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Acceptance of Terms</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <p>
                  By accessing and using SheCalculator ("the Service"), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Description of Service</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <p>
                  SheCalculator provides free online calculators specifically designed for women's health, fitness, pregnancy, nutrition, beauty, and financial planning. Our calculators are educational tools intended to provide general information and estimates.
                </p>
                <h4>Service Features Include:</h4>
                <ul>
                  <li>Health and fitness calculators (BMI, BMR, TDEE, etc.)</li>
                  <li>Pregnancy and fertility tracking tools</li>
                  <li>Period and cycle calculators</li>
                  <li>Nutrition and diet planning tools</li>
                  <li>Beauty and body measurement calculators</li>
                  <li>Financial planning calculators</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Medical Disclaimer</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <div className="bg-yellow-50 dark:bg-yellow-900 border border-yellow-200 dark:border-yellow-700 rounded-lg p-4 mb-4">
                  <h4 className="text-yellow-800 dark:text-yellow-200 font-semibold mb-2">Important Medical Disclaimer</h4>
                  <p className="text-yellow-700 dark:text-yellow-300 text-sm">
                    The information and calculators provided on this website are for educational and informational purposes only and are not intended as medical advice.
                  </p>
                </div>
                
                <h4>Not Medical Advice</h4>
                <p>
                  Results from our calculators should not be used as a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.
                </p>
                
                <h4>No Doctor-Patient Relationship</h4>
                <p>
                  Use of this website does not create a doctor-patient relationship between you and SheCalculator or any of its contributors.
                </p>
                
                <h4>Emergency Situations</h4>
                <p>
                  If you have a medical emergency, immediately call your doctor or emergency services. Do not rely on information from this website in emergency situations.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Use License</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <h4>Permitted Use</h4>
                <p>
                  You may use our calculators for personal, non-commercial purposes. You may:
                </p>
                <ul>
                  <li>Access and use the calculators for personal health and wellness planning</li>
                  <li>Share links to our calculators with others</li>
                  <li>Print results for your personal records</li>
                </ul>
                
                <h4>Prohibited Use</h4>
                <p>You may not:</p>
                <ul>
                  <li>Use the service for any unlawful purpose</li>
                  <li>Attempt to gain unauthorized access to our systems</li>
                  <li>Copy, modify, or distribute our calculator algorithms</li>
                  <li>Use automated systems to access the service excessively</li>
                  <li>Impersonate others or provide false information</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Accuracy and Reliability</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <h4>Best Efforts</h4>
                <p>
                  While we strive to provide accurate calculators based on established formulas and scientific methods, we cannot guarantee the accuracy, completeness, or reliability of any information or results.
                </p>
                
                <h4>User Responsibility</h4>
                <p>
                  You are responsible for:
                </p>
                <ul>
                  <li>Entering accurate information into calculators</li>
                  <li>Understanding the limitations of calculator results</li>
                  <li>Consulting professionals for important decisions</li>
                  <li>Verifying information independently when necessary</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Limitation of Liability</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <p>
                  To the fullest extent permitted by law, SheCalculator shall not be liable for any direct, indirect, incidental, special, consequential, or punitive damages arising out of or related to your use of the service, including but not limited to:
                </p>
                <ul>
                  <li>Reliance on calculator results</li>
                  <li>Medical or health-related decisions based on our tools</li>
                  <li>Financial decisions based on our calculators</li>
                  <li>Service interruptions or technical issues</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Privacy and Data</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <p>
                  Your privacy is important to us. Our collection and use of personal information is governed by our Privacy Policy, which is incorporated into these terms by reference.
                </p>
                <h4>Calculator Data</h4>
                <p>
                  Calculator inputs and results are processed locally in your browser and are not stored on our servers unless you explicitly choose to save them.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Intellectual Property</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <p>
                  The service and its original content, features, and functionality are owned by SheCalculator and are protected by international copyright, trademark, patent, trade secret, and other intellectual property laws.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Termination</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <p>
                  We may terminate or suspend your access to the service immediately, without prior notice, for any reason whatsoever, including without limitation if you breach the terms.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Changes to Terms</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <p>
                  We reserve the right to modify or replace these terms at any time. If a revision is material, we will try to provide at least 30 days' notice prior to any new terms taking effect.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <p>
                  If you have any questions about these Terms of Service, please contact us:
                </p>
                <ul>
                  <li>Email: legal@shecalculator.com</li>
                  <li>Address: 123 Wellness Ave, Health City, HC 12345</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
