import { Link } from "wouter";
import { Calendar, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { post as menstrualCyclePost } from "@/content/blog/understanding-menstrual-cycle";
import { post as nutritionPost } from "@/content/blog/nutrition-tips-womens-health";
import { post as pregnancyPost } from "@/content/blog/pregnancy-planning-guide";

interface RelatedPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  readTime: number;
  featuredImage?: {
    src: string;
    alt: string;
  };
  author: {
    name: string;
  };
}

interface RelatedPostsProps {
  currentPostSlug: string;
  currentPostCategory: string;
  currentPostTags: string[];
}

// This would normally come from a service that filters posts
function getRelatedPosts(currentSlug: string, category: string, tags: string[]): RelatedPost[] {
  const allPosts = [menstrualCyclePost, nutritionPost, pregnancyPost];
  
  // Filter out current post
  const otherPosts = allPosts.filter(post => post.slug !== currentSlug);
  
  // Score posts based on relevance
  const scoredPosts = otherPosts.map(post => {
    let score = 0;
    
    // Same category gets highest score
    if (post.category === category) {
      score += 10;
    }
    
    // Shared tags get medium score
    const sharedTags = post.tags.filter((tag: string) => tags.includes(tag));
    score += sharedTags.length * 3;
    
    // Featured posts get slight boost
    if (post.featured) {
      score += 1;
    }
    
    return { ...post, score };
  });
  
  // Sort by score and return top 2
  return scoredPosts
    .sort((a, b) => b.score - a.score)
    .slice(0, 2);
}

export default function RelatedPosts({ currentPostSlug, currentPostCategory, currentPostTags }: RelatedPostsProps) {
  const relatedPosts = getRelatedPosts(currentPostSlug, currentPostCategory, currentPostTags);
  
  if (relatedPosts.length === 0) {
    return null;
  }

  return (
    <div className="mb-8">
      <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
        Related Articles
      </h3>
      
      <div className="grid gap-6 md:grid-cols-2">
        {relatedPosts.map((post) => {
          const publishedDate = new Date(post.publishedAt).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
          });

          return (
            <Card key={post.slug} className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
              {post.featuredImage && (
                <div className="h-48 overflow-hidden">
                  <img
                    src={post.featuredImage.src}
                    alt={post.featuredImage.alt}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                </div>
              )}
              
              <CardContent className="p-6">
                <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-3">
                  <span className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded text-xs font-medium mr-3 capitalize">
                    {post.category.replace('-', ' ')}
                  </span>
                  <Calendar size={14} className="mr-1" />
                  <span className="mr-3">{publishedDate}</span>
                  <Clock size={14} className="mr-1" />
                  <span>{post.readTime} min</span>
                </div>
                
                <h4 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-3 hover:text-primary transition-colors duration-200">
                  <Link href={`/blog/${post.slug}`}>
                    {post.title}
                  </Link>
                </h4>
                
                <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    By {post.author.name}
                  </span>
                  <Link 
                    href={`/blog/${post.slug}`}
                    className="text-primary hover:text-primary-600 font-semibold transition-colors duration-200"
                  >
                    Read More →
                  </Link>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}