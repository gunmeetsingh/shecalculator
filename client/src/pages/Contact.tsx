import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import SEO from "@/components/SEO";
import { Mail, MessageSquare, Clock, MapPin, Phone, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    category: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast({
        title: "Message Sent Successfully!",
        description: "Thank you for contacting us. We'll get back to you within 24 hours.",
      });
      
      // Reset form
      setFormData({
        name: "",
        email: "",
        subject: "",
        category: "",
        message: ""
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <>
      <SEO
        title="Contact SheCalculator - Get in Touch with Our Team"
        description="Contact SheCalculator for support, feedback, partnerships, or media inquiries. We're here to help you with your questions about our women's health calculators and tools."
        keywords="contact SheCalculator, customer support, feedback, partnerships, media inquiries, women's health support"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Contact Us
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              We'd love to hear from you! Whether you have questions, feedback, or need support, our team is here to help.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Information */}
            <div className="lg:col-span-1 space-y-6">
              <Card className="hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <Mail className="text-primary mr-3" size={24} />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Email Support</h3>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 mb-2">Get help with your account or calculators</p>
                  <a href="mailto:support@shecalculator.com" className="text-primary hover:text-primary-600 font-medium">
                    support@shecalculator.com
                  </a>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <MessageSquare className="text-primary mr-3" size={24} />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">General Inquiries</h3>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 mb-2">Questions about our platform or services</p>
                  <a href="mailto:hello@shecalculator.com" className="text-primary hover:text-primary-600 font-medium">
                    hello@shecalculator.com
                  </a>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <Clock className="text-primary mr-3" size={24} />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Response Time</h3>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400">
                    We typically respond within 24 hours during business days.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-primary-50 to-purple-50 dark:from-primary-900 dark:to-purple-900 border-0">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Quick Help</h3>
                  <div className="space-y-2 text-sm">
                    <p className="text-gray-600 dark:text-gray-400">• Check our FAQ section for common questions</p>
                    <p className="text-gray-600 dark:text-gray-400">• Browse our blog for health and wellness tips</p>
                    <p className="text-gray-600 dark:text-gray-400">• Follow us on social media for updates</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Send us a Message</h2>
                  
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="name">Name *</Label>
                        <Input
                          id="name"
                          type="text"
                          placeholder="Your full name"
                          value={formData.name}
                          onChange={(e) => handleChange("name", e.target.value)}
                          required
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="your@email.com"
                          value={formData.email}
                          onChange={(e) => handleChange("email", e.target.value)}
                          required
                          className="mt-1"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="category">Inquiry Type</Label>
                      <Select onValueChange={(value) => handleChange("category", value)}>
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select inquiry type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="support">Technical Support</SelectItem>
                          <SelectItem value="feedback">Feedback & Suggestions</SelectItem>
                          <SelectItem value="partnership">Partnership Opportunities</SelectItem>
                          <SelectItem value="media">Media Inquiries</SelectItem>
                          <SelectItem value="medical">Medical Questions</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="subject">Subject *</Label>
                      <Input
                        id="subject"
                        type="text"
                        placeholder="Brief description of your inquiry"
                        value={formData.subject}
                        onChange={(e) => handleChange("subject", e.target.value)}
                        required
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label htmlFor="message">Message *</Label>
                      <Textarea
                        id="message"
                        placeholder="Please provide details about your inquiry..."
                        value={formData.message}
                        onChange={(e) => handleChange("message", e.target.value)}
                        required
                        rows={6}
                        className="mt-1"
                      />
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full bg-primary hover:bg-primary-600 text-white py-3 font-semibold"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        "Sending..."
                      ) : (
                        <>
                          <Send className="mr-2" size={20} />
                          Send Message
                        </>
                      )}
                    </Button>
                  </form>

                  <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900 border border-yellow-200 dark:border-yellow-700 rounded-lg">
                    <p className="text-sm text-yellow-800 dark:text-yellow-200">
                      <strong>Note:</strong> For medical emergencies, please contact your healthcare provider immediately. SheCalculator cannot provide medical advice or emergency assistance.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Additional Information */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-8">
                <MessageSquare className="mx-auto mb-4 text-primary" size={48} />
                <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">Feedback</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Help us improve by sharing your suggestions and experiences with our calculators.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-8">
                <Mail className="mx-auto mb-4 text-primary" size={48} />
                <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">Partnerships</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Interested in partnering with us? We're always open to collaboration opportunities.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-8">
                <Phone className="mx-auto mb-4 text-primary" size={48} />
                <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">Media</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Press inquiries and media requests are welcome. We love sharing our story.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
