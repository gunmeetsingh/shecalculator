import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";
import { ArrowRight, Calendar, User } from "lucide-react";

export default function Blog() {
  const { data: blogs = [], isLoading } = useQuery({
    queryKey: ["/api/blogs"],
  });

  return (
    <>
      <SEO
        title="Blog - Women's Health, Wellness & Lifestyle Articles"
        description="Read our latest articles about women's health, pregnancy, nutrition, fitness, and lifestyle. Expert advice and tips for modern women."
        keywords="women's health blog, pregnancy articles, nutrition tips, fitness advice, women's wellness"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Health & Wellness Blog
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Expert advice, tips, and insights for women's health, pregnancy, nutrition, and lifestyle.
            </p>
          </div>

          {/* Blog Posts */}
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <Card key={i} className="animate-pulse">
                  <div className="h-48 bg-gray-300 dark:bg-gray-700"></div>
                  <CardContent className="p-6">
                    <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded mb-2"></div>
                    <div className="h-6 bg-gray-300 dark:bg-gray-700 rounded mb-3"></div>
                    <div className="h-16 bg-gray-300 dark:bg-gray-700 rounded"></div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : blogs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogs.map((blog: any) => (
                <Card key={blog.id} className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                  {blog.imageUrl && (
                    <img
                      src={blog.imageUrl}
                      alt={blog.title}
                      className="w-full h-48 object-cover"
                    />
                  )}
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-3">
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        {new Date(blog.publishedAt).toLocaleDateString()}
                      </div>
                      <div className="flex items-center">
                        <User className="h-4 w-4 mr-1" />
                        {blog.author}
                      </div>
                    </div>
                    <div className="mb-2">
                      <span className="inline-block px-2 py-1 text-xs font-semibold text-primary bg-primary-100 dark:bg-primary-900 rounded-full">
                        {blog.category}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-3 hover:text-primary transition-colors duration-200">
                      <Link href={`/blog/${blog.slug}`}>
                        <a>{blog.title}</a>
                      </Link>
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      {blog.excerpt}
                    </p>
                    <div className="flex flex-wrap gap-1 mb-4">
                      {blog.tags.slice(0, 3).map((tag: string) => (
                        <span
                          key={tag}
                          className="text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                    <Link href={`/blog/${blog.slug}`}>
                      <Button variant="ghost" className="p-0 h-auto font-semibold group">
                        Read More 
                        <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
                No blog posts available
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Check back soon for new articles about women's health and wellness.
              </p>
            </div>
          )}

          {/* Categories */}
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-8 text-center">
              Popular Topics
            </h2>
            <div className="flex flex-wrap justify-center gap-4">
              {["Health", "Pregnancy", "Nutrition", "Fitness", "Beauty", "Finance"].map((category) => (
                <Button key={category} variant="outline" size="sm">
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
