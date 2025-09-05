import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";
import { useState } from "react";
import { Calendar, Search, Clock, User } from "lucide-react";
import { getAllBlogPosts, blogCategories, type BlogPost } from "@/content/blog";

export default function Blog() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  
  const blogPosts = getAllBlogPosts();

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.category.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Create mapping from kebab-case to Title Case with "&"
    const categoryMapping: { [key: string]: string } = {
      "health-fitness": "Health & Fitness",
      "pregnancy-fertility": "Pregnancy & Fertility", 
      "period-cycle": "Period & Cycle",
      "nutrition-diet": "Nutrition & Diet",
      "beauty-body": "Beauty & Body",
      "finance": "Finance"
    };
    
    const postCategoryFormatted = categoryMapping[post.category] || post.category;
    
    const matchesCategory =
      selectedCategory === "All" || postCategoryFormatted === selectedCategory;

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
              {blogCategories.map(category => (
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

          {/* Featured Article */}
          {filteredPosts.length > 0 && (
            <Card className="mb-12 overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="md:flex">
                <div className="md:w-1/2">
                  {filteredPosts[0].featuredImage && (
                    <img 
                      src={filteredPosts[0].featuredImage.src} 
                      alt={filteredPosts[0].featuredImage.alt}
                      className="w-full h-64 md:h-full object-cover"
                    />
                  )}
                </div>
                <div className="md:w-1/2 p-8">
                  <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-2">
                    <span className="bg-primary text-white px-2 py-1 rounded text-xs font-medium mr-3">
                      Featured
                    </span>
                    <Calendar className="mr-2" size={16} />
                    <span>{new Date(filteredPosts[0].publishedAt).toLocaleDateString()}</span>
                    <Clock className="ml-4 mr-2" size={16} />
                    <span>{filteredPosts[0].readTime} min read</span>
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
                      <span className="text-sm text-gray-600 dark:text-gray-400">{filteredPosts[0].author.name}</span>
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
              <Card key={post.slug} className="overflow-hidden hover:shadow-xl transition-shadow duration-300 h-full">
                {post.featuredImage && (
                  <img 
                    src={post.featuredImage.src} 
                    alt={post.featuredImage.alt}
                    className="w-full h-48 object-cover"
                  />
                )}
                <CardContent className="p-6 flex flex-col h-full">
                  <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-2">
                    <span className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded text-xs font-medium mr-3 capitalize">
                      {post.category.replace('-', ' ')}
                    </span>
                    <Calendar className="mr-2" size={14} />
                    <span>{new Date(post.publishedAt).toLocaleDateString()}</span>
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
                      <span>{post.readTime} min read</span>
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