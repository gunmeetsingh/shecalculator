import SEO from '@/components/SEO';
import { Card, CardContent } from '@/components/ui/card';
import { Shield, Eye, Lock, Users, Database, Mail } from 'lucide-react';

export default function PrivacyPolicy() {
  return (
    <>
      <SEO
        title="Privacy Policy - SheCalculator Data Protection & Privacy"
        description="Learn how SheCalculator protects your privacy and handles your data. We're committed to keeping your personal health information secure and private."
        keywords="privacy policy, data protection, SheCalculator privacy, health data security"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <Shield className="h-12 w-12 text-primary mr-4" />
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100">
                Privacy Policy
              </h1>
            </div>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Your privacy is important to us. This policy explains how we collect, use, and protect your information.
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-500 mt-4">
              Last updated: March 15, 2024
            </p>
          </div>

          {/* Privacy Overview */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <Eye className="h-8 w-8 text-primary mr-3" />
                <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Privacy Overview</h2>
              </div>
              <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-700 rounded-lg p-6">
                <h3 className="font-semibold text-green-800 dark:text-green-200 mb-3">Our Privacy Promise</h3>
                <ul className="space-y-2 text-green-700 dark:text-green-300 text-sm">
                  <li>• We do not store any personal health data from calculator inputs</li>
                  <li>• All calculations are performed locally in your browser</li>
                  <li>• We only collect basic website analytics data</li>
                  <li>• We never sell your personal information to third parties</li>
                  <li>• You can use our calculators completely anonymously</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Information We Collect */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Information We Collect</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-3">Calculator Data</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-3">
                    When you use our calculators, we <strong>do not store</strong> any of the personal health information you enter. 
                    All calculations are performed in your browser and the data remains on your device.
                  </p>
                  <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700 rounded-lg p-4">
                    <p className="text-blue-800 dark:text-blue-200 text-sm">
                      <strong>Example:</strong> When you use our BMI calculator, your height and weight are processed locally 
                      and never sent to our servers.
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-3">Website Analytics</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-3">
                    We collect anonymous usage data to improve our website, including:
                  </p>
                  <ul className="list-disc list-inside space-y-1 text-gray-600 dark:text-gray-400 ml-4">
                    <li>Pages visited and time spent on site</li>
                    <li>Device type and browser information</li>
                    <li>General location (country/region level)</li>
                    <li>Referral sources (how you found our site)</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-3">Contact Information</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    If you contact us through our contact form or email, we collect the information you provide 
                    (name, email, message) solely to respond to your inquiry.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* How We Use Information */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <Database className="h-8 w-8 text-primary mr-3" />
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">How We Use Information</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">Website Improvement</h3>
                  <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                    <li>• Analyze which calculators are most useful</li>
                    <li>• Identify technical issues and bugs</li>
                    <li>• Optimize page loading and performance</li>
                    <li>• Understand user preferences and needs</li>
                  </ul>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">Communication</h3>
                  <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                    <li>• Respond to your questions and feedback</li>
                    <li>• Send important updates about our service</li>
                    <li>• Provide customer support when needed</li>
                    <li>• Share health education content (if subscribed)</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Data Protection */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <Lock className="h-8 w-8 text-primary mr-3" />
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Data Protection</h2>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-3">Security Measures</h3>
                  <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                    <li>• SSL encryption for all data transmission</li>
                    <li>• Regular security audits and updates</li>
                    <li>• Limited access to any collected data</li>
                    <li>• Secure hosting with reputable providers</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-3">Data Retention</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-3">
                    We retain different types of data for different periods:
                  </p>
                  <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="font-medium text-gray-900 dark:text-gray-100">Calculator inputs:</span>
                        <span className="text-gray-600 dark:text-gray-400 ml-2">Not stored</span>
                      </div>
                      <div>
                        <span className="font-medium text-gray-900 dark:text-gray-100">Analytics data:</span>
                        <span className="text-gray-600 dark:text-gray-400 ml-2">26 months</span>
                      </div>
                      <div>
                        <span className="font-medium text-gray-900 dark:text-gray-100">Contact messages:</span>
                        <span className="text-gray-600 dark:text-gray-400 ml-2">2 years</span>
                      </div>
                      <div>
                        <span className="font-medium text-gray-900 dark:text-gray-100">Newsletter emails:</span>
                        <span className="text-gray-600 dark:text-gray-400 ml-2">Until unsubscribed</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Third Party Services */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <Users className="h-8 w-8 text-primary mr-3" />
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Third-Party Services</h2>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-3">Analytics</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-3">
                    We use Google Analytics to understand how our website is used. Google Analytics collects 
                    anonymous usage data and may use cookies. You can opt out of Google Analytics tracking 
                    by using their opt-out browser add-on.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-3">Advertising</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-3">
                    We may display advertisements through Google AdSense. These ads may use cookies to show 
                    relevant advertisements. You can control ad personalization through your Google Ad Settings.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-3">Hosting and CDN</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Our website is hosted on secure servers that may collect standard web server logs 
                    including IP addresses, browser types, and timestamps for security and performance purposes.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Your Rights */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Your Rights and Choices</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">Access and Control</h3>
                  <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                    <li>• Request information about data we have</li>
                    <li>• Update or correct your contact information</li>
                    <li>• Delete your contact information</li>
                    <li>• Unsubscribe from communications</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">Browser Controls</h3>
                  <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                    <li>• Disable cookies in your browser</li>
                    <li>• Use private/incognito browsing</li>
                    <li>• Install ad blockers if desired</li>
                    <li>• Use VPN services for additional privacy</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card className="border-primary-200 dark:border-primary-700 bg-primary-50 dark:bg-primary-900/20">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <Mail className="h-8 w-8 text-primary mr-3" />
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Contact Us About Privacy</h2>
              </div>
              
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                If you have questions about this privacy policy or want to exercise your privacy rights, 
                please contact us:
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Email</h3>
                  <p className="text-gray-600 dark:text-gray-400">privacy@shecalculator.com</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Response Time</h3>
                  <p className="text-gray-600 dark:text-gray-400">We respond within 30 days</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Policy Updates */}
          <div className="mt-8 text-center">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Policy Updates</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  We may update this privacy policy occasionally. When we do, we'll post the updated policy 
                  on this page and update the "last updated" date. Significant changes will be announced 
                  on our website or via email if you've subscribed to our communications.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
