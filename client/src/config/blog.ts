export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  publishedAt: string;
  readTime: number;
  image?: string;
  author: {
    name: string;
    bio: string;
  };
  seo: {
    title: string;
    description: string;
    keywords: string;
  };
}

export const blogPosts: BlogPost[] = [
  {
    id: "understanding-menstrual-cycle",
    title: "Understanding Your Menstrual Cycle",
    slug: "understanding-menstrual-cycle",
    excerpt: "Learn how to track your cycle effectively and understand what your body is telling you each month.",
    content: `# Understanding Your Menstrual Cycle

Your menstrual cycle is a complex process that involves multiple hormones and body systems. Understanding these changes can help you better manage your health and plan for the future.

## What is a Normal Cycle?

A typical menstrual cycle ranges from 21 to 35 days, with the average being 28 days. The cycle is divided into several phases:

### Menstrual Phase (Days 1-5)
During this phase, the lining of your uterus (endometrium) sheds, resulting in menstrual bleeding.

### Follicular Phase (Days 1-13)
Your body begins preparing for ovulation by developing follicles in your ovaries.

### Ovulation (Around Day 14)
A mature egg is released from the ovary, making this your most fertile time.

### Luteal Phase (Days 15-28)
If pregnancy doesn't occur, hormone levels drop and the cycle begins again.

## Tracking Your Cycle

Regular tracking can help you:
- Predict your next period
- Identify your fertile window
- Notice any irregularities
- Plan activities around your cycle

Use our Period Tracker calculator to start monitoring your cycle today!`,
    category: "period-cycle",
    tags: ["menstrual cycle", "period tracking", "women's health"],
    publishedAt: "2024-03-15",
    readTime: 5,
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
    author: {
      name: "Dr. Sarah Johnson",
      bio: "Women's Health Specialist with over 10 years of experience"
    },
    seo: {
      title: "Understanding Your Menstrual Cycle - Complete Guide",
      description: "Learn everything about your menstrual cycle, from tracking to understanding hormonal changes. Expert advice for women's reproductive health.",
      keywords: "menstrual cycle, period tracking, women's health, reproductive health, ovulation"
    }
  },
  {
    id: "nutrition-tips-womens-health",
    title: "Nutrition Tips for Women's Health",
    slug: "nutrition-tips-womens-health",
    excerpt: "Essential nutrients and dietary strategies to support women's unique nutritional needs throughout life.",
    content: `# Nutrition Tips for Women's Health

Women have unique nutritional needs that change throughout their lives. From adolescence through menopause, proper nutrition plays a crucial role in maintaining health and preventing disease.

## Key Nutrients for Women

### Iron
Women need more iron than men due to menstrual blood loss. Good sources include:
- Lean red meat
- Poultry and fish
- Beans and lentils
- Fortified cereals

### Calcium
Essential for bone health, especially important for preventing osteoporosis:
- Dairy products
- Leafy green vegetables
- Fortified plant-based milks
- Sardines and canned salmon

### Folate
Crucial for women of childbearing age:
- Leafy greens
- Citrus fruits
- Fortified grains
- Beans and peas

## Nutrition Throughout Life Stages

### Reproductive Years
Focus on folate, iron, and maintaining a healthy weight.

### Pregnancy
Increased needs for folate, iron, calcium, and protein.

### Menopause
Emphasis on calcium, vitamin D, and heart-healthy nutrients.

Use our Calorie and Macro calculators to determine your specific nutritional needs!`,
    category: "nutrition-diet",
    tags: ["nutrition", "women's health", "healthy eating", "vitamins"],
    publishedAt: "2024-03-12",
    readTime: 7,
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
    author: {
      name: "Lisa Chen, RD",
      bio: "Registered Dietitian specializing in women's nutrition"
    },
    seo: {
      title: "Nutrition Tips for Women's Health - Essential Guide",
      description: "Discover essential nutrition tips for women's health. Learn about key nutrients, dietary strategies, and nutrition needs throughout life stages.",
      keywords: "women's nutrition, healthy eating, women's vitamins, nutrition tips, dietary needs"
    }
  },
  {
    id: "pregnancy-planning-guide",
    title: "Pregnancy Planning: What You Need to Know",
    slug: "pregnancy-planning-guide",
    excerpt: "Comprehensive guide to preparing your body and mind for pregnancy, from nutrition to lifestyle changes.",
    content: `# Pregnancy Planning: What You Need to Know

Planning for pregnancy is an exciting journey that requires careful preparation. Taking the right steps before conception can improve your chances of a healthy pregnancy and baby.

## Pre-Conception Health

### 3-6 Months Before Conception

**Start taking folic acid**: 400-800 mcg daily to prevent neural tube defects.

**Maintain a healthy weight**: Being over or underweight can affect fertility and pregnancy outcomes.

**Exercise regularly**: Moderate exercise improves overall health and fertility.

**Quit smoking and limit alcohol**: Both can affect fertility and fetal development.

### Medical Preparation

**See your healthcare provider** for a pre-conception checkup:
- Review medications
- Update vaccinations
- Screen for chronic conditions
- Discuss family medical history

**Dental health**: Pregnancy can affect oral health, so address any issues beforehand.

## Tracking Fertility

Understanding your menstrual cycle and fertile window is crucial:
- Track your periods
- Monitor ovulation signs
- Consider using fertility tracking apps

Our Ovulation Calculator can help you identify your most fertile days!

## Lifestyle Factors

### Nutrition
- Eat a balanced diet rich in fruits, vegetables, and whole grains
- Ensure adequate protein intake
- Limit processed foods and excess sugar

### Stress Management
- Practice relaxation techniques
- Maintain work-life balance
- Consider counseling if needed

### Environmental Factors
- Avoid harmful chemicals
- Limit exposure to radiation
- Choose organic foods when possible

## When to Seek Help

Consult a healthcare provider if:
- You've been trying to conceive for 12 months (or 6 months if over 35)
- You have irregular periods
- You have a history of pregnancy complications

Start your pregnancy planning journey with our fertility and pregnancy calculators!`,
    category: "pregnancy-fertility",
    tags: ["pregnancy planning", "fertility", "pre-conception health", "pregnancy preparation"],
    publishedAt: "2024-03-10",
    readTime: 8,
    image: "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
    author: {
      name: "Dr. Emily Rodriguez",
      bio: "Obstetrician-Gynecologist with expertise in reproductive health"
    },
    seo: {
      title: "Pregnancy Planning Guide - How to Prepare for Pregnancy",
      description: "Complete pregnancy planning guide covering pre-conception health, fertility tracking, and lifestyle preparation for a healthy pregnancy.",
      keywords: "pregnancy planning, pre-conception health, fertility preparation, getting pregnant, pregnancy tips"
    }
  }
];

export function getAllBlogPosts(): BlogPost[] {
  return blogPosts.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find(post => post.slug === slug);
}

export function getBlogPostsByCategory(category: string): BlogPost[] {
  return blogPosts.filter(post => post.category === category);
}

export function getFeaturedBlogPosts(): BlogPost[] {
  return blogPosts.slice(0, 3);
}
