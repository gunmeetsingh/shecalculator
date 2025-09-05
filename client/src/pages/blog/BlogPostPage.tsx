import { useRoute } from "wouter";
import BlogPost from "@/components/blog/BlogPost";
import NotFound from "@/pages/not-found";

// Import all blog posts
import { post as menstrualCyclePost } from "@/content/blog/understanding-menstrual-cycle";
import { post as nutritionPost } from "@/content/blog/nutrition-tips-womens-health";
import { post as pregnancyPost } from "@/content/blog/pregnancy-planning-guide";

// Create a posts map for easy lookup
const posts = {
  "understanding-menstrual-cycle": menstrualCyclePost,
  "nutrition-tips-womens-health": nutritionPost,
  "pregnancy-planning-guide": pregnancyPost,
};

export default function BlogPostPage() {
  const [match, params] = useRoute("/blog/:slug");
  
  if (!match || !params?.slug) {
    return <NotFound />;
  }

  const post = posts[params.slug as keyof typeof posts];
  
  if (!post) {
    return <NotFound />;
  }

  return <BlogPost post={post} />;
}