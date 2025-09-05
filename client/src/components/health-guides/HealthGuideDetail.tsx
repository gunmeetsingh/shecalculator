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

  const formatContent = (content: string) => {
    // Split content into sections and format
    const sections = content.split('\n\n');
    return sections.map((section, index) => {
      if (section.startsWith('# ')) {
        return <h1 key={index} className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-6">{section.slice(2)}</h1>;
      } else if (section.startsWith('## ')) {
        return <h2 key={index} className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4 mt-8">{section.slice(3)}</h2>;
      } else if (section.startsWith('### ')) {
        return <h3 key={index} className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-3 mt-6">{section.slice(4)}</h3>;
      } else if (section.startsWith('#### ')) {
        return <h4 key={index} className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2 mt-4">{section.slice(5)}</h4>;
      } else if (section.startsWith('- ')) {
        const items = section.split('\n').filter(line => line.startsWith('- '));
        return (
          <ul key={index} className="list-disc pl-6 mb-4 space-y-1">
            {items.map((item, itemIndex) => (
              <li key={itemIndex} className="text-gray-700 dark:text-gray-300">{item.slice(2)}</li>
            ))}
          </ul>
        );
      } else if (section.includes('**') && section.includes(':**')) {
        // Handle definition lists
        const lines = section.split('\n');
        return (
          <div key={index} className="mb-4">
            {lines.map((line, lineIndex) => {
              if (line.includes('**') && line.includes(':**')) {
                const [term, definition] = line.split(':**');
                return (
                  <div key={lineIndex} className="mb-2">
                    <strong className="text-gray-900 dark:text-gray-100">{term.replace(/\*\*/g, '')}:</strong>
                    <span className="text-gray-700 dark:text-gray-300 ml-1">{definition}</span>
                  </div>
                );
              } else if (line.trim()) {
                return <p key={lineIndex} className="text-gray-700 dark:text-gray-300 mb-2">{line}</p>;
              }
              return null;
            })}
          </div>
        );
      } else if (section.trim()) {
        // Format bold text and other markdown-like formatting
        const formattedSection = section
          .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
          .replace(/\*(.*?)\*/g, '<em>$1</em>');
        
        return (
          <p 
            key={index} 
            className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: formattedSection }}
          />
        );
      }
      return null;
    }).filter(Boolean);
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
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-3">
              <Card>
                <CardContent className="p-8">
                  <div className="prose prose-lg max-w-none dark:prose-invert">
                    {formatContent(guide.content)}
                  </div>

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
              <div className="sticky top-6 space-y-6">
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