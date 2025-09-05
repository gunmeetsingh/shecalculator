// Blog post exports for centralized access
export { post as understandingMenstrualCyclePost } from "./understanding-menstrual-cycle";
export { post as nutritionTipsPost } from "./nutrition-tips-womens-health";
export { post as pregnancyPlanningPost } from "./pregnancy-planning-guide";

// Import all posts
import { post as menstrualCyclePost } from "./understanding-menstrual-cycle";
import { post as nutritionPost } from "./nutrition-tips-womens-health";
import { post as pregnancyPost } from "./pregnancy-planning-guide";

export interface BlogPost {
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
  featured: boolean;
  socialImage?: string;
  twitterCard?: string;
}

// All blog posts array
export const allBlogPosts: BlogPost[] = [
  menstrualCyclePost,
  nutritionPost,
  pregnancyPost,
];

// Utility functions
export function getAllBlogPosts(): BlogPost[] {
  return allBlogPosts.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return allBlogPosts.find(post => post.slug === slug);
}

export function getBlogPostsByCategory(category: string): BlogPost[] {
  return allBlogPosts.filter(post => post.category === category);
}

export function getFeaturedBlogPosts(): BlogPost[] {
  return allBlogPosts.filter(post => post.featured);
}

export function getRecentBlogPosts(limit: number = 3): BlogPost[] {
  return getAllBlogPosts().slice(0, limit);
}

// Categories for filtering
export const blogCategories = [
  "All",
  "Health & Fitness", 
  "Pregnancy & Fertility",
  "Period & Cycle",
  "Nutrition & Diet",
  "Beauty & Body",
  "Finance"
];