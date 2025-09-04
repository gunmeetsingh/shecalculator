import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";
import { useState } from "react";
import { Calendar, Search, Clock, User } from "lucide-react";

// Mock blog posts data - in a real app, this would come from an API or CMS
const blogPosts = [
  {
    id: 1,
    title: "Understanding Your Menstrual Cycle: A Complete Guide",
    excerpt: "Learn how to track your cycle effectively and understand what your body is telling you each month. This comprehensive guide covers cycle phases, tracking methods, and health insights.",
    content: "Your menstrual cycle is a key indicator of your overall health...",
    category: "Period & Cycle",
    author: "Dr. Sarah Johnson",
    date: "2024-03-15",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
    slug: "understanding-menstrual-cycle"
  },
  {
    id: 2,
    title: "Nutrition Tips for Women's Health Throughout Life",
    excerpt: "Essential nutrients and dietary strategies to support women's unique nutritional needs from adolescence through menopause and beyond.",
    content: "Women have unique nutritional requirements that change throughout life...",
    category: "Nutrition & Diet",
    author: "Lisa Martinez, RD",
    date: "2024-03-12",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
    slug: "nutrition-tips-women"
  },
  {
    id: 3,
    title: "Pregnancy Planning: What You Need to Know",
    excerpt: "Comprehensive guide to preparing your body and mind for pregnancy, from nutrition and supplements to lifestyle changes and medical checkups.",
    content: "Planning for pregnancy involves several important considerations...",
    category: "Pregnancy & Fertility",
    author: "Dr. Emily Chen",
    date: "2024-03-10",
    readTime: "10 min read",
    image: "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
    slug: "pregnancy-planning"
  },
  {
    id: 4,
    title: "BMI vs Body Fat Percentage: Which Matters More?",
    excerpt: "Understanding the differences between BMI and body fat percentage, and why both metrics matter for women's health assessment.",
    content: "While BMI is widely used, body fat percentage provides additional insights...",
    category: "Health & Fitness",
    author: "Dr. Michael Thompson",
    date: "2024-03-08",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
    slug: "bmi-vs-body-fat-percentage"
  },
  {
    id: 5,
    title: "Financial Planning for New Mothers",
    excerpt: "Essential financial considerations for new and expecting mothers, including maternity leave planning, childcare costs, and family budgeting.",
    content: "Becoming a mother brings many financial considerations...",
    category: "Finance",
    author: "Jennifer Adams, CFP",
    date: "2024-03-05",
    readTime: "9 min read",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
    slug: "financial-planning-new-mothers"
  },
  {
    id: 6,
    title: "Building a Sustainable Fitness Routine for Busy Women",
    excerpt: "Practical tips for creating and maintaining a fitness routine that fits into a busy lifestyle, with workouts that can be done anywhere.",
    content: "Finding time for fitness as a busy woman can be challenging...",
    category: "Health & Fitness",
    author: "Rachel Kim, PT",
    date: "2024-03-03",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
    slug: "sustainable-fitness-routine"
  }
];

const categories = ["All", "Health & Fitness", "Pregnancy & Fertility", "Period & Cycle", "Nutrition & Diet", "Beauty & Body", "Finance"];

export default function Blog() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <SEO
        title="Blog - Women's Health, Wellness & Lifestyle Articles"
        description="Read expert articles about women's health, pregnancy, nutrition, fitness, and financial wellness. Get evidence-based insights and practical tips for every life stage."
        keywords="women's health blog, pregnancy articles, nutrition tips, fitness advice, financial planning women, wellness blog"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Women's Health & Wellness Blog
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Expert insights, practical tips, and evidence-based advice for women's health, wellness, and lifestyle at every stage of life.
            </p>
          </div>

          {/* Search and Filter */}
          <div className="mb-8 flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 text-gray-400" size={20} />
              <Input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map(category => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  onClick={() => setSelectedCategory(category)}
                  size="sm"
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>

          {/* Adsense Banner */}
          <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-4 text-center mb-8">
            <div className="bg-gray-200 dark:bg-gray-700 rounded p-4 text-xs text-gray-500">
              Advertisement Space (728x90) - Blog Header
            </div>
          </div>

          {/* Featured Article */}
          {filteredPosts.length > 0 && (
            <Card className="mb-12 overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="md:flex">
                <div className="md:w-1/2">
                  <img 
                    src={filteredPosts[0].image} 
                    alt={filteredPosts[0].title}
                    className="w-full h-64 md:h-full object-cover"
                  />
                </div>
                <div className="md:w-1/2 p-8">
                  <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-2">
                    <span className="bg-primary text-white px-2 py-1 rounded text-xs font-medium mr-3">
                      Featured
                    </span>
                    <Calendar className="mr-2" size={16} />
                    <span>{new Date(filteredPosts[0].date).toLocaleDateString()}</span>
                    <Clock className="ml-4 mr-2" size={16} />
                    <span>{filteredPosts[0].readTime}</span>
                  </div>
                  <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4 hover:text-primary transition-colors duration-200">
                    <Link href={`/blog/${filteredPosts[0].slug}`}>{filteredPosts[0].title}</Link>
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
                    {filteredPosts[0].excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <User className="mr-2" size={16} />
                      <span className="text-sm text-gray-600 dark:text-gray-400">{filteredPosts[0].author}</span>
                    </div>
                    <Link href={`/blog/${filteredPosts[0].slug}`} className="text-primary hover:text-primary-600 font-semibold transition-colors duration-200">
                      Read More →
                    </Link>
                  </div>
                </div>
              </div>
            </Card>
          )}

          {/* Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.slice(1).map((post) => (
              <Card key={post.id} className="overflow-hidden hover:shadow-xl transition-shadow duration-300 h-full">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-48 object-cover"
                />
                <CardContent className="p-6 flex flex-col h-full">
                  <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-2">
                    <span className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded text-xs font-medium mr-3">
                      {post.category}
                    </span>
                    <Calendar className="mr-2" size={14} />
                    <span>{new Date(post.date).toLocaleDateString()}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-3 hover:text-primary transition-colors duration-200 flex-grow">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3 flex-grow">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between mt-auto">
                    <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                      <Clock className="mr-1" size={14} />
                      <span>{post.readTime}</span>
                    </div>
                    <Link href={`/blog/${post.slug}`} className="text-primary hover:text-primary-600 font-semibold transition-colors duration-200">
                      Read More →
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* No Results */}
          {filteredPosts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 dark:text-gray-400 mb-4">No articles found matching your search.</p>
              <Button onClick={() => { setSearchTerm(""); setSelectedCategory("All"); }}>
                Clear Filters
              </Button>
            </div>
          )}

          {/* Newsletter Signup */}
          <Card className="mt-16 bg-gradient-to-r from-primary-50 to-purple-50 dark:from-primary-900 dark:to-purple-900 border-0">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                Stay Updated with Our Newsletter
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-2xl mx-auto">
                Get the latest articles, health tips, and calculator updates delivered directly to your inbox. Join thousands of women taking control of their health and wellness.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <Input
                  type="email"
                  placeholder="Enter your email address"
                  className="flex-1"
                />
                <Button className="bg-primary hover:bg-primary-600 text-white px-6">
                  Subscribe
                </Button>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-3">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
