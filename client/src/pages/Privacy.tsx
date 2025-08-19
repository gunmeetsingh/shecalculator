import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import SEO from "@/components/SEO";

export default function Privacy() {
  return (
    <>
      <SEO
        title="Privacy Policy - SheCalculator"
        description="Read SheCalculator's privacy policy to understand how we collect, use, and protect your personal information when using our women's health calculators."
        keywords="privacy policy, data protection, SheCalculator privacy, personal information"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Privacy Policy
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Last updated: March 15, 2024
            </p>
          </div>

          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Information We Collect</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <h4>Calculator Usage Data</h4>
                <p>
                  When you use our calculators, we may collect non-personal information such as:
                </p>
                <ul>
                  <li>Calculator type and usage frequency</li>
                  <li>General demographic information (age ranges, location)</li>
                  <li>Device and browser information</li>
                  <li>Usage patterns and preferences</li>
                </ul>
                
                <h4>Personal Information</h4>
                <p>
                  We only collect personal information when you voluntarily provide it, such as:
                </p>
                <ul>
                  <li>Contact information when you reach out to us</li>
                  <li>Email address if you subscribe to updates</li>
                  <li>Feedback and suggestions you submit</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>How We Use Your Information</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <p>We use the information we collect to:</p>
                <ul>
                  <li>Provide and improve our calculator services</li>
                  <li>Respond to your inquiries and support requests</li>
                  <li>Send updates about new calculators or features (if subscribed)</li>
                  <li>Analyze usage patterns to enhance user experience</li>
                  <li>Ensure the security and integrity of our platform</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Data Storage and Security</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <h4>Calculator Data</h4>
                <p>
                  All calculator inputs and results are processed locally in your browser. We do not store your personal health calculations, measurements, or results on our servers.
                </p>
                
                <h4>Security Measures</h4>
                <p>
                  We implement appropriate technical and organizational measures to protect your information, including:
                </p>
                <ul>
                  <li>Encryption of data in transit and at rest</li>
                  <li>Regular security assessments and updates</li>
                  <li>Access controls and authentication measures</li>
                  <li>Secure hosting and infrastructure</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Cookies and Tracking</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <h4>Essential Cookies</h4>
                <p>
                  We use essential cookies to:
                </p>
                <ul>
                  <li>Remember your theme preferences (dark/light mode)</li>
                  <li>Maintain calculator sessions</li>
                  <li>Ensure proper website functionality</li>
                </ul>
                
                <h4>Analytics and Advertising</h4>
                <p>
                  We may use third-party services like Google Analytics and Google AdSense, which may set their own cookies. These help us understand user behavior and display relevant advertisements.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Third-Party Services</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <p>
                  Our website may include services from third parties, including:
                </p>
                <ul>
                  <li><strong>Google Analytics:</strong> For website usage analytics</li>
                  <li><strong>Google AdSense:</strong> For displaying advertisements</li>
                  <li><strong>Content Delivery Networks:</strong> For faster content delivery</li>
                </ul>
                <p>
                  These third parties have their own privacy policies, and we encourage you to review them.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Your Rights</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <p>You have the right to:</p>
                <ul>
                  <li>Access the personal information we hold about you</li>
                  <li>Request correction of any inaccurate information</li>
                  <li>Request deletion of your personal information</li>
                  <li>Object to or restrict certain types of processing</li>
                  <li>Withdraw consent where processing is based on consent</li>
                </ul>
                <p>
                  To exercise these rights, please contact us using the information provided in our Contact page.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Children's Privacy</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <p>
                  Our services are not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13. If you are a parent or guardian and believe your child has provided us with personal information, please contact us.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Changes to This Policy</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <p>
                  We may update this privacy policy from time to time. We will notify you of any significant changes by posting the new policy on this page and updating the "Last updated" date.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Contact Us</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <p>
                  If you have any questions about this privacy policy or our privacy practices, please contact us:
                </p>
                <ul>
                  <li>Email: privacy@shecalculator.com</li>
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
