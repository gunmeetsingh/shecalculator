import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import path from "path";
import fs from "fs";

export async function registerRoutes(app: Express): Promise<Server> {
  // Dynamic Sitemap Generation
  app.get('/sitemap.xml', async (req, res) => {
    try {
      res.setHeader('Content-Type', 'application/xml');
      res.setHeader('Cache-Control', 'public, max-age=3600'); // Cache for 1 hour
      
      const sitemap = await generateSitemap();
      res.send(sitemap);
    } catch (error) {
      console.error('Error generating sitemap:', error);
      res.status(500).send('Error generating sitemap');
    }
  });

  // put application routes here
  // prefix all routes with /api

  // use storage to perform CRUD operations on the storage interface
  // e.g. storage.insertUser(user) or storage.getUserByUsername(username)

  const httpServer = createServer(app);

  return httpServer;
}

async function generateSitemap(): Promise<string> {
  const baseUrl = 'https://shecalculator.com';
  const currentDate = new Date().toISOString().split('T')[0];
  
  // Get dynamic content
  const blogPosts = await getBlogPosts();
  const healthGuides = await getHealthGuides();
  const calculators = getCalculators();
  
  const urls = [
    // Homepage
    { url: '', priority: '1.0', changefreq: 'weekly' },
    
    // Main sections
    { url: '/calculators', priority: '0.9', changefreq: 'weekly' },
    { url: '/health-guides', priority: '0.9', changefreq: 'weekly' },
    { url: '/blog', priority: '0.9', changefreq: 'daily' },
    
    // Calculator pages
    ...calculators.map(calc => ({
      url: calc.href,
      priority: calc.featured ? '0.8' : '0.7',
      changefreq: 'monthly'
    })),
    
    // Health guide pages
    ...healthGuides.map(guide => ({
      url: `/health-guides/${guide.slug}`,
      priority: '0.8',
      changefreq: 'monthly'
    })),
    
    // Blog posts
    ...blogPosts.map(post => ({
      url: `/blog/${post.slug}`,
      priority: '0.7',
      changefreq: 'monthly'
    })),
    
    // Category pages
    { url: '/categories/health-fitness', priority: '0.7', changefreq: 'weekly' },
    { url: '/categories/pregnancy-fertility', priority: '0.7', changefreq: 'weekly' },
    { url: '/categories/period-cycle', priority: '0.7', changefreq: 'weekly' },
    { url: '/categories/nutrition-diet', priority: '0.7', changefreq: 'weekly' },
    { url: '/categories/beauty-body', priority: '0.7', changefreq: 'weekly' },
    { url: '/categories/finance', priority: '0.7', changefreq: 'weekly' },
    
    // Static pages
    { url: '/about', priority: '0.6', changefreq: 'monthly' },
    { url: '/contact', priority: '0.6', changefreq: 'monthly' },
    { url: '/faq', priority: '0.6', changefreq: 'monthly' },
    { url: '/privacy', priority: '0.3', changefreq: 'yearly' },
    { url: '/terms', priority: '0.3', changefreq: 'yearly' },
    { url: '/disclaimer', priority: '0.3', changefreq: 'yearly' },
    { url: '/support', priority: '0.5', changefreq: 'monthly' },
    { url: '/cookie-policy', priority: '0.3', changefreq: 'yearly' },
  ];

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
${urls.map(({ url, priority, changefreq }) => `
  <url>
    <loc>${baseUrl}${url}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`).join('')}
</urlset>`;

  return sitemapXml;
}

async function getBlogPosts() {
  try {
    // Import blog posts dynamically
    const clientPath = path.resolve(process.cwd(), 'client/src/content/blog');
    const files = fs.readdirSync(clientPath);
    const blogFiles = files.filter(file => file.endsWith('.ts') && file !== 'index.ts');
    
    const posts = [];
    for (const file of blogFiles) {
      try {
        const module = await import(path.join(clientPath, file));
        if (module.post) {
          posts.push(module.post);
        }
      } catch (err) {
        console.warn(`Could not load blog post from ${file}`);
      }
    }
    
    return posts;
  } catch (error) {
    console.warn('Could not load blog posts:', error);
    return [];
  }
}

async function getHealthGuides() {
  try {
    // Import health guides dynamically
    const clientPath = path.resolve(process.cwd(), 'client/src/content/health-guides');
    const files = fs.readdirSync(clientPath);
    const guideFiles = files.filter(file => file.endsWith('.ts') && file !== 'index.ts');
    
    const guides = [];
    for (const file of guideFiles) {
      try {
        const module = await import(path.join(clientPath, file));
        if (module.guide) {
          guides.push(module.guide);
        }
      } catch (err) {
        console.warn(`Could not load health guide from ${file}`);
      }
    }
    
    return guides;
  } catch (error) {
    console.warn('Could not load health guides:', error);
    return [];
  }
}

function getCalculators() {
  // Static calculator configuration
  return [
    { href: '/calculators/bmi', featured: true },
    { href: '/calculators/bmr', featured: true },
    { href: '/calculators/body-fat', featured: false },
    { href: '/calculators/ideal-weight', featured: false },
    { href: '/calculators/tdee', featured: false },
    { href: '/calculators/ovulation', featured: true },
    { href: '/calculators/due-date', featured: true },
    { href: '/calculators/conception', featured: false },
    { href: '/calculators/pregnancy-weight-gain', featured: false },
    { href: '/calculators/period-tracker', featured: true },
    { href: '/calculators/cycle-length', featured: false },
    { href: '/calculators/macro', featured: true },
    { href: '/calculators/calorie', featured: true },
    { href: '/calculators/water-intake', featured: false },
    { href: '/calculators/waist-hip-ratio', featured: true },
    { href: '/calculators/hair-growth', featured: false },
    { href: '/calculators/maternity-leave-pay', featured: false },
    { href: '/calculators/childcare-cost', featured: false },
    { href: '/calculators/education-savings', featured: false },
    { href: '/calculators/wedding-budget', featured: false },
  ];
}
