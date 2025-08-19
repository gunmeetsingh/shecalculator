import { BlogPost, CalculatorResult, ContactForm, InsertBlogPost, InsertCalculatorResult, InsertContactForm } from "@shared/schema";

export interface IStorage {
  // Blog posts
  getBlogPosts(): Promise<BlogPost[]>;
  getBlogPost(id: string): Promise<BlogPost | null>;
  getBlogPostBySlug(slug: string): Promise<BlogPost | null>;
  createBlogPost(post: InsertBlogPost): Promise<BlogPost>;
  updateBlogPost(id: string, post: Partial<InsertBlogPost>): Promise<BlogPost | null>;
  deleteBlogPost(id: string): Promise<boolean>;
  getFeaturedBlogPosts(): Promise<BlogPost[]>;
  getBlogPostsByCategory(category: string): Promise<BlogPost[]>;

  // Calculator results
  getCalculatorResults(): Promise<CalculatorResult[]>;
  getCalculatorResult(id: string): Promise<CalculatorResult | null>;
  createCalculatorResult(result: InsertCalculatorResult): Promise<CalculatorResult>;
  getCalculatorResultsByType(type: string): Promise<CalculatorResult[]>;

  // Contact forms
  getContactForms(): Promise<ContactForm[]>;
  createContactForm(form: InsertContactForm): Promise<ContactForm>;
}

class MemStorage implements IStorage {
  private blogPosts: BlogPost[] = [
    {
      id: "1",
      title: "Understanding Your Menstrual Cycle",
      slug: "understanding-menstrual-cycle",
      excerpt: "Learn how to track your cycle effectively and understand what your body is telling you each month.",
      content: "# Understanding Your Menstrual Cycle\n\nYour menstrual cycle is more than just your period...",
      author: "Dr. Sarah Johnson",
      publishedAt: new Date("2024-03-15"),
      category: "Health",
      tags: ["menstrual cycle", "women's health", "period tracking"],
      featured: true,
      imageUrl: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=240",
    },
    {
      id: "2",
      title: "Nutrition Tips for Women's Health",
      slug: "nutrition-tips-womens-health",
      excerpt: "Essential nutrients and dietary strategies to support women's unique nutritional needs throughout life.",
      content: "# Nutrition Tips for Women's Health\n\nWomen have unique nutritional needs...",
      author: "Lisa Martinez, RD",
      publishedAt: new Date("2024-03-12"),
      category: "Nutrition",
      tags: ["nutrition", "women's health", "diet"],
      featured: true,
      imageUrl: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=240",
    },
    {
      id: "3",
      title: "Pregnancy Planning: What You Need to Know",
      slug: "pregnancy-planning-guide",
      excerpt: "Comprehensive guide to preparing your body and mind for pregnancy, from nutrition to lifestyle changes.",
      content: "# Pregnancy Planning: What You Need to Know\n\nPlanning for pregnancy is an exciting journey...",
      author: "Dr. Emily Chen",
      publishedAt: new Date("2024-03-10"),
      category: "Pregnancy",
      tags: ["pregnancy", "planning", "fertility"],
      featured: true,
      imageUrl: "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=240",
    },
  ];
  
  private calculatorResults: CalculatorResult[] = [];
  private contactForms: ContactForm[] = [];

  async getBlogPosts(): Promise<BlogPost[]> {
    return [...this.blogPosts].sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());
  }

  async getBlogPost(id: string): Promise<BlogPost | null> {
    return this.blogPosts.find(post => post.id === id) || null;
  }

  async getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
    return this.blogPosts.find(post => post.slug === slug) || null;
  }

  async createBlogPost(post: InsertBlogPost): Promise<BlogPost> {
    const newPost: BlogPost = {
      ...post,
      id: Math.random().toString(36).substr(2, 9),
    };
    this.blogPosts.push(newPost);
    return newPost;
  }

  async updateBlogPost(id: string, post: Partial<InsertBlogPost>): Promise<BlogPost | null> {
    const index = this.blogPosts.findIndex(p => p.id === id);
    if (index === -1) return null;
    
    this.blogPosts[index] = { ...this.blogPosts[index], ...post };
    return this.blogPosts[index];
  }

  async deleteBlogPost(id: string): Promise<boolean> {
    const index = this.blogPosts.findIndex(post => post.id === id);
    if (index === -1) return false;
    
    this.blogPosts.splice(index, 1);
    return true;
  }

  async getFeaturedBlogPosts(): Promise<BlogPost[]> {
    return this.blogPosts.filter(post => post.featured);
  }

  async getBlogPostsByCategory(category: string): Promise<BlogPost[]> {
    return this.blogPosts.filter(post => post.category.toLowerCase() === category.toLowerCase());
  }

  async getCalculatorResults(): Promise<CalculatorResult[]> {
    return [...this.calculatorResults];
  }

  async getCalculatorResult(id: string): Promise<CalculatorResult | null> {
    return this.calculatorResults.find(result => result.id === id) || null;
  }

  async createCalculatorResult(result: InsertCalculatorResult): Promise<CalculatorResult> {
    const newResult: CalculatorResult = {
      ...result,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date(),
    };
    this.calculatorResults.push(newResult);
    return newResult;
  }

  async getCalculatorResultsByType(type: string): Promise<CalculatorResult[]> {
    return this.calculatorResults.filter(result => result.calculatorType === type);
  }

  async getContactForms(): Promise<ContactForm[]> {
    return [...this.contactForms];
  }

  async createContactForm(form: InsertContactForm): Promise<ContactForm> {
    const newForm: ContactForm = {
      ...form,
      createdAt: new Date(),
    };
    this.contactForms.push(newForm);
    return newForm;
  }
}

export const storage = new MemStorage();
