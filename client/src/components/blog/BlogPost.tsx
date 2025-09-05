import { Link } from "wouter";
import { Calendar, Clock, User, ArrowLeft, Tag } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";
import SocialShare from "./SocialShare";
import RelatedPosts from "./RelatedPosts";

interface BlogPostProps {
  post: {
    slug: string;
    title: string;
    excerpt: string;
    seo: {
      title: string;
      description: string;
      keywords: string;
      canonical: string;
    };
    content: string;
    featuredImage?: {
      src: string;
      alt: string;
      width: number;
      height: number;
    };
    author: {
      name: string;
      bio: string;
    };
    category: string;
    tags: string[];
    publishedAt: string;
    readTime: number;
    socialImage?: string;
    twitterCard?: string;
  };
}

function formatMarkdownContent(content: string) {
  // Simple markdown-to-HTML converter for basic formatting
  let html = content
    // Headers
    .replace(/^### (.*$)/gim, '<h3 class="text-xl font-semibold text-gray-900 dark:text-gray-100 mt-8 mb-4">$1</h3>')
    .replace(/^## (.*$)/gim, '<h2 class="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-8 mb-6">$1</h2>')
    .replace(/^# (.*$)/gim, '<h1 class="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-8">$1</h1>')
    // Bold text
    .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-gray-900 dark:text-gray-100">$1</strong>')
    // Bullet lists
    .replace(/^\- (.*$)/gim, '<li class="text-gray-600 dark:text-gray-400 mb-2">$1</li>')
    // Wrap consecutive list items in ul tags
    .replace(/(<li.*?<\/li>\s*)+/g, (match) => `<ul class="list-disc list-inside mb-6 space-y-2">${match}</ul>`)
    // Paragraphs
    .replace(/\n\n/g, '</p><p class="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">')
    // Links to calculators
    .replace(/Period Tracker calculator/g, '<a href="/calculators/period-tracker" class="text-primary hover:text-primary-600 font-medium underline">Period Tracker calculator</a>')
    .replace(/Ovulation Calculator/g, '<a href="/calculators/ovulation" class="text-primary hover:text-primary-600 font-medium underline">Ovulation Calculator</a>')
    .replace(/Calorie and Macro calculators/g, '<a href="/calculators/calorie" class="text-primary hover:text-primary-600 font-medium underline">Calorie</a> and <a href="/calculators/macro" class="text-primary hover:text-primary-600 font-medium underline">Macro calculators</a>');
  
  // Wrap in paragraph tags if not already wrapped
  if (!html.startsWith('<')) {
    html = `<p class="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">${html}</p>`;
  }
  
  return html;
}

export default function BlogPost({ post }: BlogPostProps) {
  const publishedDate = new Date(post.publishedAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  // Create structured data for the blog post (JSON-LD)
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": post.title,
    "description": post.excerpt,
    "image": post.featuredImage?.src || post.socialImage,
    "datePublished": post.publishedAt,
    "author": {
      "@type": "Person",
      "name": post.author.name,
      "description": post.author.bio
    },
    "publisher": {
      "@type": "Organization",
      "name": "SheCalculator",
      "url": "https://shecalculator.com"
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://shecalculator.com/blog/${post.slug}`
    },
    "keywords": post.tags.join(", "),
    "articleSection": post.category,
    "wordCount": post.content.split(' ').length,
    "timeRequired": `PT${post.readTime}M`
  };

  return (
    <>
      <SEO
        title={post.seo.title}
        description={post.seo.description}
        keywords={post.seo.keywords}
        image={post.socialImage}
        canonical={post.seo.canonical}
        structuredData={structuredData}
      />

      <article className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb Navigation */}
          <nav className="mb-8">
            <Link href="/blog">
              <Button variant="ghost" className="hover:bg-gray-100 dark:hover:bg-gray-800 p-2">
                <ArrowLeft size={20} className="mr-2" />
                Back to Blog
              </Button>
            </Link>
          </nav>

          {/* Featured Image */}
          {post.featuredImage && (
            <div className="mb-8 rounded-lg overflow-hidden shadow-lg">
              <img
                src={post.featuredImage.src}
                alt={post.featuredImage.alt}
                width={post.featuredImage.width}
                height={post.featuredImage.height}
                className="w-full h-64 md:h-96 object-cover"
              />
            </div>
          )}

          {/* Article Header */}
          <header className="mb-8">
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-4">
              <div className="flex items-center">
                <Calendar size={16} className="mr-2" />
                <time dateTime={post.publishedAt}>{publishedDate}</time>
              </div>
              <div className="flex items-center">
                <Clock size={16} className="mr-2" />
                <span>{post.readTime} min read</span>
              </div>
              <div className="flex items-center">
                <Tag size={16} className="mr-2" />
                <span className="capitalize">{post.category.replace('-', ' ')}</span>
              </div>
            </div>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4 leading-tight">
              {post.title}
            </h1>
            
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
              {post.excerpt}
            </p>

            {/* Author Info */}
            <div className="flex items-center p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center mr-4">
                  <User size={24} className="text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-gray-100">{post.author.name}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{post.author.bio}</p>
                </div>
              </div>
            </div>
          </header>

          {/* Article Content */}
          <Card className="mb-8">
            <CardContent className="p-8 lg:p-12">
              <div 
                className="prose prose-gray dark:prose-invert max-w-none"
                dangerouslySetInnerHTML={{ __html: formatMarkdownContent(post.content) }}
              />
            </CardContent>
          </Card>

          {/* Social Sharing */}
          <SocialShare 
            url={`/blog/${post.slug}`}
            title={post.title}
            description={post.excerpt}
          />

          {/* Tags */}
          <div className="my-8">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-full text-sm"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Related Posts */}
          <RelatedPosts 
            currentPostSlug={post.slug}
            currentPostCategory={post.category}
            currentPostTags={post.tags}
          />

          {/* Call to Action */}
          <Card className="bg-gradient-to-r from-primary-50 to-purple-50 dark:from-primary-900 dark:to-purple-900 border-0">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                Explore Our Health Calculators
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Get personalized insights with our comprehensive collection of women's health calculators.
              </p>
              <Link href="/calculators">
                <Button className="bg-primary hover:bg-primary-600 text-white px-8 py-3">
                  View All Calculators
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </article>
    </>
  );
}