import SEO from "@/components/SEO";
import { Card, CardContent } from "@/components/ui/card";
import { Cookie, Info, Settings, Shield } from "lucide-react";

export default function CookiePolicy() {
  return (
    <>
      <SEO
        title="Cookie Policy - SheCalculator"
        description="Learn about how SheCalculator uses cookies to improve your experience. Understand our cookie practices and your choices regarding cookie usage."
        keywords="cookie policy, privacy, website cookies, data collection, user preferences"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <Cookie className="h-16 w-16 text-primary mx-auto mb-6" />
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Cookie Policy
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              This policy explains how SheCalculator uses cookies and similar technologies to enhance your experience on our website.
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
              Last updated: January 2024
            </p>
          </div>

          {/* What Are Cookies */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
                <Info className="mr-3 text-primary" />
                What Are Cookies?
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Cookies are small text files that are stored on your device when you visit our website. They help us provide you with a better experience by remembering your preferences and understanding how you use our site.
              </p>
              <p className="text-gray-600 dark:text-gray-400">
                Cookies do not contain any personal information that can identify you individually. They are simply small pieces of data that help websites function properly and provide personalized experiences.
              </p>
            </CardContent>
          </Card>

          {/* Types of Cookies */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6 flex items-center">
                <Settings className="mr-3 text-primary" />
                Types of Cookies We Use
              </h2>
              
              <div className="space-y-6">
                <div className="border-l-4 border-green-500 pl-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                    Essential Cookies (Always Active)
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-2">
                    These cookies are necessary for the website to function properly. They enable basic features and security.
                  </p>
                  <ul className="text-sm text-gray-500 dark:text-gray-400 space-y-1">
                    <li>• Session management</li>
                    <li>• Security features</li>
                    <li>• Form submission</li>
                    <li>• Calculator functionality</li>
                  </ul>
                </div>

                <div className="border-l-4 border-blue-500 pl-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                    Preference Cookies
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-2">
                    These cookies remember your preferences and settings to provide a personalized experience.
                  </p>
                  <ul className="text-sm text-gray-500 dark:text-gray-400 space-y-1">
                    <li>• Theme preferences (light/dark mode)</li>
                    <li>• Language settings</li>
                    <li>• Calculator default values</li>
                    <li>• Layout preferences</li>
                  </ul>
                </div>

                <div className="border-l-4 border-yellow-500 pl-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                    Analytics Cookies
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-2">
                    These cookies help us understand how you use our website so we can improve it.
                  </p>
                  <ul className="text-sm text-gray-500 dark:text-gray-400 space-y-1">
                    <li>• Page visit statistics</li>
                    <li>• Popular calculator usage</li>
                    <li>• User flow analysis</li>
                    <li>• Performance monitoring</li>
                  </ul>
                </div>

                <div className="border-l-4 border-purple-500 pl-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                    Third-Party Cookies
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-2">
                    Some cookies are set by third-party services we use to enhance our website.
                  </p>
                  <ul className="text-sm text-gray-500 dark:text-gray-400 space-y-1">
                    <li>• Google Analytics (when enabled)</li>
                    <li>• Content delivery networks</li>
                    <li>• Social media plugins</li>
                    <li>• Advertisement services (future)</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Managing Cookies */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
                <Shield className="mr-3 text-primary" />
                Managing Your Cookie Preferences
              </h2>
              
              <div className="space-y-4">
                <p className="text-gray-600 dark:text-gray-400">
                  You have control over the cookies we use on your device. Here are your options:
                </p>
                
                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Browser Settings</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    Most browsers allow you to control cookies through their settings. You can choose to block or delete cookies, though this may affect website functionality.
                  </p>
                </div>
                
                <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Our Cookie Preferences</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    We respect your privacy choices. Essential cookies cannot be disabled as they're required for basic functionality, but you can opt out of other types.
                  </p>
                </div>
                
                <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg">
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Third-Party Opt-Out</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    For third-party cookies, you can opt out directly with the service providers or use browser extensions that block tracking cookies.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Data Storage */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                Local Data Storage
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                In addition to cookies, we may use local storage technologies to enhance your experience:
              </p>
              <ul className="text-gray-600 dark:text-gray-400 space-y-2">
                <li><strong>Local Storage:</strong> Saves your theme preferences and calculator settings</li>
                <li><strong>Session Storage:</strong> Temporarily stores data during your visit</li>
                <li><strong>Browser Cache:</strong> Stores images and files to improve loading times</li>
              </ul>
              <p className="text-gray-600 dark:text-gray-400 mt-4">
                <strong>Important:</strong> We do not store sensitive health data or personal information in local storage. All calculator results remain private to your device.
              </p>
            </CardContent>
          </Card>

          {/* Updates */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                Policy Updates
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                We may update this Cookie Policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. When we make changes, we will update the "Last updated" date at the top of this policy.
              </p>
            </CardContent>
          </Card>

          {/* Contact */}
          <Card className="bg-gradient-to-r from-primary-50 to-purple-50 dark:from-primary-900 dark:to-purple-900 border-0">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                Questions About Our Cookie Policy?
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                If you have any questions about how we use cookies or this policy, please don't hesitate to contact us.
              </p>
              <a 
                href="/contact"
                className="inline-block bg-primary hover:bg-primary-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors duration-200"
              >
                Contact Us
              </a>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}