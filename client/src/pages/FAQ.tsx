import SEO from "@/components/SEO";
import { Card, CardContent } from "@/components/ui/card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const faqs = [
  {
    id: 1,
    question: "Are the calculators on SheCalculator medically accurate?",
    answer: "Our calculators are based on established medical formulas and scientific research. However, they provide estimates for informational purposes only and should not replace professional medical advice. Always consult with healthcare providers for medical decisions."
  },
  {
    id: 2,
    question: "Is my personal data secure when using the calculators?",
    answer: "Yes, your privacy is our priority. All calculations are performed locally in your browser, and we do not store or transmit your personal health data. Your information stays completely private and secure."
  },
  {
    id: 3,
    question: "Can I use these calculators during pregnancy?",
    answer: "Many of our calculators are specifically designed for pregnancy and fertility tracking. However, during pregnancy, it's especially important to consult with your healthcare provider before making any decisions based on calculator results."
  },
  {
    id: 4,
    question: "How often should I track my menstrual cycle?",
    answer: "For accurate tracking, input your period data every month. Our Period Tracker and Cycle Length Calculator become more accurate over time as you provide more data points. Track for at least 3-6 months for reliable patterns."
  },
  {
    id: 5,
    question: "Are the nutrition calculators suitable for special diets?",
    answer: "Our nutrition calculators provide general guidance based on standard dietary recommendations. If you have specific dietary restrictions, medical conditions, or follow special diets, consult with a registered dietitian for personalized advice."
  },
  {
    id: 6,
    question: "Can I save my calculator results?",
    answer: "Currently, our calculators don't save results automatically for privacy reasons. We recommend taking screenshots or notes of important results for your records."
  },
  {
    id: 7,
    question: "What's the difference between BMI and body fat percentage?",
    answer: "BMI calculates body weight relative to height, while body fat percentage measures the proportion of fat in your body composition. Body fat percentage provides a more accurate picture of health, especially for athletic individuals with higher muscle mass."
  },
  {
    id: 8,
    question: "How accurate are ovulation predictions?",
    answer: "Our Ovulation Calculator provides estimates based on average cycle lengths. Individual cycles can vary, so it's best used as a guide alongside other fertility awareness methods. For precise timing, consider ovulation predictor kits or fertility tracking."
  },
  {
    id: 9,
    question: "Can men use any of these calculators?",
    answer: "While our platform focuses on women's health, some calculators like BMI, BMR, and general nutrition calculators can be used by anyone. However, many are specifically designed for women's unique physiological needs."
  },
  {
    id: 10,
    question: "How do I contact support if I have issues?",
    answer: "You can reach our support team through the Contact page. We typically respond within 24-48 hours to help resolve any technical issues or answer questions about our calculators."
  }
];

export default function FAQ() {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (id: number) => {
    setOpenItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  return (
    <>
      <SEO
        title="Frequently Asked Questions - SheCalculator"
        description="Get answers to common questions about our women's health calculators, privacy, accuracy, and how to use our tools effectively."
        keywords="FAQ, frequently asked questions, calculator help, women's health, pregnancy calculators, period tracking"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Find answers to common questions about our calculators, privacy, and how to get the most accurate results for your health and wellness journey.
            </p>
          </div>

          {/* FAQ Items */}
          <div className="space-y-4">
            {faqs.map((faq) => (
              <Card key={faq.id} className="overflow-hidden">
                <Collapsible 
                  open={openItems.includes(faq.id)}
                  onOpenChange={() => toggleItem(faq.id)}
                >
                  <CollapsibleTrigger className="w-full text-left p-6 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-200">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 pr-4">
                        {faq.question}
                      </h3>
                      {openItems.includes(faq.id) ? (
                        <ChevronUp className="h-5 w-5 text-gray-500 flex-shrink-0" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-gray-500 flex-shrink-0" />
                      )}
                    </div>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <CardContent className="px-6 pb-6 pt-0">
                      <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                        {faq.answer}
                      </p>
                    </CardContent>
                  </CollapsibleContent>
                </Collapsible>
              </Card>
            ))}
          </div>

          {/* Contact CTA */}
          <Card className="mt-12 bg-gradient-to-r from-primary-50 to-purple-50 dark:from-primary-900 dark:to-purple-900 border-0">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                Still Have Questions?
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Can't find what you're looking for? Our support team is here to help.
              </p>
              <a 
                href="/contact" 
                className="inline-block bg-primary hover:bg-primary-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors duration-200"
              >
                Contact Support
              </a>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}