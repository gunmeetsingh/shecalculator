import SEO from "@/components/SEO";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  HelpCircle, 
  Mail, 
  Book, 
  MessageCircle, 
  Clock, 
  CheckCircle,
  AlertCircle,
  Info
} from "lucide-react";

export default function Support() {
  return (
    <>
      <SEO
        title="Support & Help Center - SheCalculator"
        description="Get help with our women's health calculators. Find troubleshooting guides, contact information, and resources for using our tools effectively."
        keywords="support, help center, calculator help, troubleshooting, customer service, women's health"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Support & Help Center
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              We're here to help you get the most out of SheCalculator. Find answers, get support, and learn how to use our tools effectively.
            </p>
          </div>

          {/* Quick Help Options */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6 text-center">
                <HelpCircle className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">FAQ</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">Common questions and answers</p>
                <Button variant="outline" size="sm" asChild>
                  <a href="/faq">View FAQ</a>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6 text-center">
                <Book className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Health Guides</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">Educational resources</p>
                <Button variant="outline" size="sm" asChild>
                  <a href="/health-guides">Learn More</a>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6 text-center">
                <MessageCircle className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Contact Us</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">Get personalized help</p>
                <Button variant="outline" size="sm" asChild>
                  <a href="/contact">Contact Support</a>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6 text-center">
                <Clock className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Response Time</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">24-48 hours typically</p>
                <Button variant="outline" size="sm" disabled>
                  Support Hours
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Common Issues */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6 flex items-center">
                  <AlertCircle className="mr-3 text-orange-500" />
                  Common Issues
                </h2>
                <div className="space-y-4">
                  <div className="border-l-4 border-primary pl-4">
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100">Calculator Not Loading</h3>
                    <p className="text-gray-600 dark:text-gray-400">Try refreshing the page or clearing your browser cache. Ensure JavaScript is enabled.</p>
                  </div>
                  <div className="border-l-4 border-primary pl-4">
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100">Inaccurate Results</h3>
                    <p className="text-gray-600 dark:text-gray-400">Double-check your input values and units. Remember, results are estimates for informational purposes.</p>
                  </div>
                  <div className="border-l-4 border-primary pl-4">
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100">Mobile Display Issues</h3>
                    <p className="text-gray-600 dark:text-gray-400">Our site is mobile-optimized. Try rotating your device or zooming out if elements appear cut off.</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6 flex items-center">
                  <CheckCircle className="mr-3 text-green-500" />
                  Best Practices
                </h2>
                <div className="space-y-4">
                  <div className="border-l-4 border-green-500 pl-4">
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100">Accurate Measurements</h3>
                    <p className="text-gray-600 dark:text-gray-400">Use consistent measuring methods and times for best results. Morning measurements are often most accurate.</p>
                  </div>
                  <div className="border-l-4 border-green-500 pl-4">
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100">Regular Tracking</h3>
                    <p className="text-gray-600 dark:text-gray-400">For cycle and period tracking, consistency over time provides more reliable patterns and predictions.</p>
                  </div>
                  <div className="border-l-4 border-green-500 pl-4">
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100">Consult Professionals</h3>
                    <p className="text-gray-600 dark:text-gray-400">Always discuss significant changes or concerns with healthcare providers for personalized medical advice.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Information */}
          <Card className="bg-gradient-to-r from-primary-50 to-purple-50 dark:from-primary-900 dark:to-purple-900 border-0">
            <CardContent className="p-8">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4 flex items-center justify-center">
                  <Mail className="mr-3" />
                  Need Personal Assistance?
                </h2>
                <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                  Our support team is ready to help you with any questions about our calculators, technical issues, or general guidance on using our tools effectively.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">General Support</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">For technical issues and general questions</p>
                  <a 
                    href="mailto:support@shecalculator.com" 
                    className="inline-block bg-primary hover:bg-primary-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors duration-200"
                  >
                    support@shecalculator.com
                  </a>
                </div>

                <div className="text-center">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Feedback & Suggestions</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">Help us improve our calculators and services</p>
                  <a 
                    href="mailto:feedback@shecalculator.com" 
                    className="inline-block bg-primary hover:bg-primary-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors duration-200"
                  >
                    feedback@shecalculator.com
                  </a>
                </div>
              </div>

              <div className="mt-8 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg flex items-start">
                <Info className="h-5 w-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-blue-700 dark:text-blue-300">
                  <strong>Important:</strong> For medical emergencies or urgent health concerns, please contact your healthcare provider or emergency services immediately. Our calculators and support are for informational purposes only.
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}