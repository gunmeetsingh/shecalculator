import { Link } from "wouter";
import SEO from "@/components/SEO";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft, 
  Clock, 
  Calendar, 
  User, 
  Share2, 
  BookOpen,
  AlertTriangle,
  ExternalLink
} from "lucide-react";
import type { HealthGuide } from "@/content/health-guides";
import "./HealthGuideDetail.css";

interface HealthGuideDetailProps {
  guide: HealthGuide;
}

export default function HealthGuideDetail({ guide }: HealthGuideDetailProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  };

  const formatMarkdownContent = (content: string) => {
    // Enhanced markdown-to-HTML converter for health guides
    let html = content
      // Headers with better spacing and typography
      .replace(/^#### (.*$)/gim, '<h4 class="text-lg font-bold text-gray-900 dark:text-gray-100 mt-6 mb-3 border-l-4 border-primary pl-4">$1</h4>')
      .replace(/^### (.*$)/gim, '<h3 class="text-xl font-bold text-gray-900 dark:text-gray-100 mt-8 mb-4 border-l-4 border-primary pl-4">$1</h3>')
      .replace(/^## (.*$)/gim, '<h2 class="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-10 mb-6 pb-2 border-b border-gray-200 dark:border-gray-700">$1</h2>')
      .replace(/^# (.*$)/gim, '<h1 class="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-8 pb-4 border-b-2 border-primary">$1</h1>')
      
      // Bold and italic text
      .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-gray-900 dark:text-gray-100">$1</strong>')
      .replace(/\*(.*?)\*/g, '<em class="italic text-gray-700 dark:text-gray-300">$1</em>')
      
      // Handle definition lists (term: definition)
      .replace(/^([^:\n]+):\s*$/gim, '<dt class="font-semibold text-gray-900 dark:text-gray-100 mt-4 mb-1">$1:</dt>')
      
      // Special formatting for key points and tips
      .replace(/^\*\*(.*?):\*\*(.*$)/gim, '<div class="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-400 p-4 mb-4"><strong class="text-blue-900 dark:text-blue-100 font-semibold">$1:</strong><span class="text-blue-800 dark:text-blue-200">$2</span></div>')
      
      // Bullet lists with better styling
      .replace(/^\- (.*$)/gim, '<li class="text-gray-700 dark:text-gray-300 mb-2 leading-relaxed">$1</li>')
      
      // Numbered lists
      .replace(/^\d+\.\s(.*$)/gim, '<li class="text-gray-700 dark:text-gray-300 mb-2 leading-relaxed">$1</li>')
      
      // Wrap consecutive list items in ul tags
      .replace(/(<li.*?<\/li>\s*)+/g, (match) => `<ul class="list-disc list-inside mb-6 space-y-2 pl-4">${match}</ul>`)
      
      // Code snippets or formulas
      .replace(/`([^`]+)`/g, '<code class="bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 px-2 py-1 rounded text-sm font-mono">$1</code>')
      
      // Quotes or important notes
      .replace(/^> (.*$)/gim, '<blockquote class="border-l-4 border-gray-300 dark:border-gray-600 pl-6 italic text-gray-600 dark:text-gray-400 my-4">$1</blockquote>')
      
      // Paragraphs with better spacing
      .replace(/\n\n/g, '</p><p class="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed text-base">')
      
      // Links to calculators (enhanced from blog version)
      .replace(/BMI Calculator/g, '<a href="/calculators/bmi" class="text-primary hover:text-primary-600 font-medium underline decoration-2 underline-offset-2">BMI Calculator</a>')
      .replace(/Body Fat Calculator/g, '<a href="/calculators/body-fat" class="text-primary hover:text-primary-600 font-medium underline decoration-2 underline-offset-2">Body Fat Calculator</a>')
      .replace(/Period Tracker/g, '<a href="/calculators/period-tracker" class="text-primary hover:text-primary-600 font-medium underline decoration-2 underline-offset-2">Period Tracker</a>')
      .replace(/Ovulation Calculator/g, '<a href="/calculators/ovulation" class="text-primary hover:text-primary-600 font-medium underline decoration-2 underline-offset-2">Ovulation Calculator</a>')
      .replace(/Due Date Calculator/g, '<a href="/calculators/due-date" class="text-primary hover:text-primary-600 font-medium underline decoration-2 underline-offset-2">Due Date Calculator</a>')
      .replace(/Calorie Calculator/g, '<a href="/calculators/calorie" class="text-primary hover:text-primary-600 font-medium underline decoration-2 underline-offset-2">Calorie Calculator</a>')
      .replace(/Macro Calculator/g, '<a href="/calculators/macro" class="text-primary hover:text-primary-600 font-medium underline decoration-2 underline-offset-2">Macro Calculator</a>')
      .replace(/Waist-to-Hip Ratio Calculator/g, '<a href="/calculators/waist-hip-ratio" class="text-primary hover:text-primary-600 font-medium underline decoration-2 underline-offset-2">Waist-to-Hip Ratio Calculator</a>');
    
    // Wrap in paragraph tags if not already wrapped
    if (!html.startsWith('<')) {
      html = `<p class="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed text-base">${html}</p>`;
    }
    
    return html;
  };

  return (
    <>
      <SEO
        title={guide.seo.title}
        description={guide.seo.description}
        keywords={guide.seo.keywords}
        canonical={guide.seo.canonical}
        image={guide.socialImage}
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        {/* Header */}
        <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between mb-6">
              <Link href="/health-guides">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Health Guides
                </Button>
              </Link>
              
              <Button variant="outline" size="sm">
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
            </div>

            <div className="space-y-4">
              <Badge variant="secondary" className="text-sm">
                {guide.category}
              </Badge>
              
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 leading-tight">
                {guide.title}
              </h1>
              
              <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
                {guide.description}
              </p>

              <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500 dark:text-gray-400">
                <div className="flex items-center">
                  <User className="h-4 w-4 mr-2" />
                  {guide.author.name}
                </div>
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-2" />
                  {formatDate(guide.publishedAt)}
                </div>
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-2" />
                  {guide.readTime} min read
                </div>
                <div className="flex items-center">
                  <BookOpen className="h-4 w-4 mr-2" />
                  {guide.category}
                </div>
              </div>

              {guide.topics && guide.topics.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {guide.topics.map((topic, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {topic}
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Featured Image */}
        {guide.featuredImage && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="aspect-video rounded-lg overflow-hidden">
              <img
                src={guide.featuredImage.src}
                alt={guide.featuredImage.alt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        )}

        {/* Content */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Main Content */}
            <div className="lg:col-span-3">
              <Card className="shadow-lg">
                <CardContent className="p-8 lg:p-12">
                  <article className="prose prose-lg max-w-none">
                    <div 
                      className="health-guide-content"
                      dangerouslySetInnerHTML={{ __html: formatMarkdownContent(guide.content) }}
                    />
                  </article>

                  {/* Medical Disclaimer */}
                  {guide.medicalDisclaimer && (
                    <Card className="mt-8 bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800">
                      <CardContent className="p-4">
                        <div className="flex items-start">
                          <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-400 mr-3 mt-0.5 flex-shrink-0" />
                          <div className="text-sm text-amber-800 dark:text-amber-200">
                            <strong className="font-semibold">Medical Disclaimer:</strong> This guide is for educational purposes only and is not intended as medical advice. Always consult with qualified healthcare professionals before making health-related decisions or changes to your lifestyle.
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {/* Related Calculators */}
                  {guide.relatedCalculators && guide.relatedCalculators.length > 0 && (
                    <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                        Related Calculators
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {guide.relatedCalculators.map((calculator, index) => (
                          <Link key={index} href={`/calculators/${calculator}`}>
                            <Button variant="outline" className="w-full justify-between">
                              <span className="capitalize">{calculator.replace('-', ' ')} Calculator</span>
                              <ExternalLink className="h-4 w-4" />
                            </Button>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-8 space-y-6">
                {/* Author Info */}
                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                      About the Author
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                      {guide.author.name}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {guide.author.bio}
                    </p>
                  </CardContent>
                </Card>

                {/* Quick Actions */}
                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
                      Take Action
                    </h3>
                    <div className="space-y-3">
                      <Button asChild className="w-full">
                        <Link href="/calculators">
                          <BookOpen className="h-4 w-4 mr-2" />
                          Try Our Calculators
                        </Link>
                      </Button>
                      <Button variant="outline" asChild className="w-full">
                        <Link href="/health-guides">
                          View More Guides
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Share */}
                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
                      Share This Guide
                    </h3>
                    <Button variant="outline" className="w-full">
                      <Share2 className="h-4 w-4 mr-2" />
                      Share Guide
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}