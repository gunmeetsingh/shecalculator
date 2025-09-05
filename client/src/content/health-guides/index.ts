// Health guide exports for centralized access
export { guide as understandingBMIGuide } from "./understanding-bmi";
export { guide as menstrualCycleTrackingGuide } from "./menstrual-cycle-tracking";
export { guide as pregnancyPlanningGuide } from "./pregnancy-planning";
export { guide as nutritionForWomenGuide } from "./nutrition-for-women";
export { guide as bodyCompositionGuide } from "./body-composition-vs-weight";
export { guide as financialWellnessGuide } from "./financial-wellness-for-women";

// Import all guides
import { guide as bmiGuide } from "./understanding-bmi";
import { guide as cycleGuide } from "./menstrual-cycle-tracking";
import { guide as pregnancyGuide } from "./pregnancy-planning";
import { guide as nutritionGuide } from "./nutrition-for-women";
import { guide as bodyGuide } from "./body-composition-vs-weight";
import { guide as financeGuide } from "./financial-wellness-for-women";

export interface HealthGuide {
  slug: string;
  title: string;
  description: string;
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
  topics: string[];
  publishedAt: string;
  updatedAt?: string;
  readTime: number;
  featured: boolean;
  socialImage?: string;
  twitterCard?: string;
  relatedCalculators?: string[];
  medicalDisclaimer: boolean;
}

// All health guides array
export const allHealthGuides: HealthGuide[] = [
  bmiGuide,
  cycleGuide,
  pregnancyGuide,
  nutritionGuide,
  bodyGuide,
  financeGuide,
];

// Utility functions
export function getAllHealthGuides(): HealthGuide[] {
  return allHealthGuides.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
}

export function getHealthGuideBySlug(slug: string): HealthGuide | undefined {
  return allHealthGuides.find(guide => guide.slug === slug);
}

export function getHealthGuidesByCategory(category: string): HealthGuide[] {
  return allHealthGuides.filter(guide => guide.category === category);
}

export function getFeaturedHealthGuides(): HealthGuide[] {
  return allHealthGuides.filter(guide => guide.featured);
}

export function getRecentHealthGuides(limit: number = 3): HealthGuide[] {
  return getAllHealthGuides().slice(0, limit);
}

export function getRelatedHealthGuides(currentSlug: string, limit: number = 3): HealthGuide[] {
  const currentGuide = getHealthGuideBySlug(currentSlug);
  if (!currentGuide) return [];
  
  return allHealthGuides
    .filter(guide => guide.slug !== currentSlug && guide.category === currentGuide.category)
    .slice(0, limit);
}

// Categories for filtering
export const healthGuideCategories = [
  "All",
  "Health & Fitness", 
  "Pregnancy & Fertility",
  "Period & Cycle",
  "Nutrition & Diet",
  "Beauty & Body",
  "Finance"
];