import { Card, CardContent } from "@/components/ui/card";
import SEO from "@/components/SEO";
import { Shield, Eye, Database, Lock, UserCheck, AlertTriangle } from "lucide-react";

export default function Privacy() {
  return (
    <>
      <SEO
        title="Privacy Policy - SheCalculator Data Protection & Privacy"
        description="Learn how SheCalculator protects your privacy and handles your data. Our comprehensive privacy policy explains our commitment to keeping your health information secure."
        keywords="SheCalculator privacy policy, data protection, health data privacy, user privacy rights"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Privacy Policy
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Your privacy is important to us. This policy explains how we collect, use, and protect your information.
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
              Last updated: March 15, 2024
            </p>
          </div>

          {/* Privacy Overview */}
          <Card className="mb-8 bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900 dark:to-green-800 border-0">
            <CardContent className="p-8">
              <div className="flex items-center mb-4">
                <Shield className="text-green-600 dark:text-green-400 mr-3" size={32} />
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Privacy First Approach</h2>
              </div>
              <p className="text-gray-700 dark:text-gray-300 text-lg">
                SheCalculator is designed with privacy by default. We don't store your personal health calculations or track individual users. Your data belongs to you.
              </p>
            </CardContent>
          </Card>

          <div className="space-y-8">
            {/* Information We Collect */}
            <Card>
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <Database className="text-primary mr-3" size={24} />
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Information We Collect</h2>
                </div>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">Personal Information We DON'T Store</h3>
                    <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                      <li>• Health measurements or calculator inputs</li>
                      <li>• Personal health results or recommendations</li>
                      <li>• Individual calculation history</li>
                      <li>• Medical or health status information</li>
                      <li>• Pregnancy or fertility data</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">Information We May Collect</h3>
                    <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                      <li>• <strong>Usage Analytics:</strong> Anonymous data about which calculators are used most</li>
                      <li>• <strong>Technical Information:</strong> Browser type, device type, and general location (country level)</li>
                      <li>• <strong>Contact Information:</strong> Email address when you contact us voluntarily</li>
                      <li>• <strong>Newsletter Subscriptions:</strong> Email address if you choose to subscribe</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* How We Use Information */}
            <Card>
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <Eye className="text-primary mr-3" size={24} />
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">How We Use Information</h2>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-2 h-2 bg-primary rounded-full mt-2 mr-3"></div>
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100">Improve Our Service</h4>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">Understanding which calculators are popular helps us improve and add new features</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-2 h-2 bg-primary rounded-full mt-2 mr-3"></div>
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100">Respond to Inquiries</h4>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">Contact information is used only to respond to your questions and support requests</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-2 h-2 bg-primary rounded-full mt-2 mr-3"></div>
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100">Send Newsletters</h4>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">Email addresses are used only for newsletters you explicitly subscribe to</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-2 h-2 bg-primary rounded-full mt-2 mr-3"></div>
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100">Legal Compliance</h4>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">We may use information to comply with legal obligations or protect our rights</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Data Security */}
            <Card>
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <Lock className="text-primary mr-3" size={24} />
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Data Security</h2>
                </div>
                
                <div className="space-y-4 text-gray-600 dark:text-gray-400">
                  <p>
                    We implement appropriate technical and organizational security measures to protect any information we collect:
                  </p>
                  <ul className="space-y-2">
                    <li>• <strong>Encryption:</strong> All data transmission is protected with SSL/TLS encryption</li>
                    <li>• <strong>Access Controls:</strong> Limited access to any collected data by authorized personnel only</li>
                    <li>• <strong>Regular Audits:</strong> We regularly review our security practices and procedures</li>
                    <li>• <strong>Data Minimization:</strong> We collect only the minimum information necessary</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Third-Party Services */}
            <Card>
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <UserCheck className="text-primary mr-3" size={24} />
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Third-Party Services</h2>
                </div>
                
                <div className="space-y-4 text-gray-600 dark:text-gray-400">
                  <p>We may use the following third-party services:</p>
                  
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100">Google Analytics</h4>
                      <p className="text-sm">For anonymous usage statistics. You can opt out using Google's tools.</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100">Google AdSense</h4>
                      <p className="text-sm">For displaying relevant advertisements. Ads are not based on your health calculations.</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100">Email Service Providers</h4>
                      <p className="text-sm">For sending newsletters and support responses to consenting users.</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Your Rights */}
            <Card>
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <Shield className="text-primary mr-3" size={24} />
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Your Rights</h2>
                </div>
                
                <div className="space-y-4 text-gray-600 dark:text-gray-400">
                  <p>You have the following rights regarding your information:</p>
                  <ul className="space-y-2">
                    <li>• <strong>Access:</strong> Request information about what data we have about you</li>
                    <li>• <strong>Correction:</strong> Request correction of inaccurate information</li>
                    <li>• <strong>Deletion:</strong> Request deletion of your information</li>
                    <li>• <strong>Opt-out:</strong> Unsubscribe from newsletters at any time</li>
                    <li>• <strong>Data Portability:</strong> Request a copy of your data in a portable format</li>
                  </ul>
                  <p className="mt-4">
                    To exercise these rights, please contact us at privacy@shecalculator.com.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Cookies */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Cookies and Tracking</h2>
                
                <div className="space-y-4 text-gray-600 dark:text-gray-400">
                  <p>We use cookies and similar technologies for:</p>
                  <ul className="space-y-2">
                    <li>• <strong>Essential Cookies:</strong> Required for the website to function properly</li>
                    <li>• <strong>Preference Cookies:</strong> Remember your settings (like dark mode)</li>
                    <li>• <strong>Analytics Cookies:</strong> Understand how visitors use our site</li>
                    <li>• <strong>Advertising Cookies:</strong> Display relevant advertisements</li>
                  </ul>
                  <p className="mt-4">
                    You can control cookies through your browser settings. Note that disabling certain cookies may affect website functionality.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Children's Privacy */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Children's Privacy</h2>
                
                <div className="text-gray-600 dark:text-gray-400">
                  <p>
                    SheCalculator is designed for adults and is not intended for children under 13. We do not knowingly collect personal information from children under 13. If you believe we have collected information from a child under 13, please contact us immediately.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Changes to Privacy Policy */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Changes to This Policy</h2>
                
                <div className="text-gray-600 dark:text-gray-400">
                  <p>
                    We may update this privacy policy from time to time. We will notify you of any changes by posting the new privacy policy on this page and updating the "last updated" date. We encourage you to review this policy periodically.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <Card className="bg-primary-50 dark:bg-primary-900 border-primary-200 dark:border-primary-700">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <AlertTriangle className="text-primary mr-3" size={24} />
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Questions About Privacy?</h2>
                </div>
                
                <div className="text-gray-700 dark:text-gray-300">
                  <p className="mb-4">
                    If you have any questions about this privacy policy or our privacy practices, please contact us:
                  </p>
                  <ul className="space-y-2">
                    <li>• Email: privacy@shecalculator.com</li>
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
