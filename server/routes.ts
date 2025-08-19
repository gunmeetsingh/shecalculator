import { Router } from "express";
import { z } from "zod";
import { storage } from "./storage";
import { insertBlogPostSchema, insertCalculatorResultSchema, insertContactFormSchema } from "@shared/schema";

export const router = Router();

// Blog routes
router.get("/api/blogs", async (req, res) => {
  try {
    const blogs = await storage.getBlogPosts();
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch blog posts" });
  }
});

router.get("/api/blogs/featured", async (req, res) => {
  try {
    const blogs = await storage.getFeaturedBlogPosts();
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch featured blog posts" });
  }
});

router.get("/api/blogs/category/:category", async (req, res) => {
  try {
    const { category } = req.params;
    const blogs = await storage.getBlogPostsByCategory(category);
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch blog posts by category" });
  }
});

router.get("/api/blogs/:slug", async (req, res) => {
  try {
    const { slug } = req.params;
    const blog = await storage.getBlogPostBySlug(slug);
    if (!blog) {
      return res.status(404).json({ error: "Blog post not found" });
    }
    res.json(blog);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch blog post" });
  }
});

router.post("/api/blogs", async (req, res) => {
  try {
    const validatedData = insertBlogPostSchema.parse(req.body);
    const blog = await storage.createBlogPost(validatedData);
    res.status(201).json(blog);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: "Invalid blog post data", details: error.errors });
    }
    res.status(500).json({ error: "Failed to create blog post" });
  }
});

// Calculator results routes
router.get("/api/calculator-results", async (req, res) => {
  try {
    const results = await storage.getCalculatorResults();
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch calculator results" });
  }
});

router.get("/api/calculator-results/type/:type", async (req, res) => {
  try {
    const { type } = req.params;
    const results = await storage.getCalculatorResultsByType(type);
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch calculator results by type" });
  }
});

router.post("/api/calculator-results", async (req, res) => {
  try {
    const validatedData = insertCalculatorResultSchema.parse(req.body);
    const result = await storage.createCalculatorResult(validatedData);
    res.status(201).json(result);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: "Invalid calculator result data", details: error.errors });
    }
    res.status(500).json({ error: "Failed to save calculator result" });
  }
});

// Contact form routes
router.get("/api/contact-forms", async (req, res) => {
  try {
    const forms = await storage.getContactForms();
    res.json(forms);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch contact forms" });
  }
});

router.post("/api/contact", async (req, res) => {
  try {
    const validatedData = insertContactFormSchema.parse(req.body);
    const form = await storage.createContactForm(validatedData);
    res.status(201).json({ message: "Contact form submitted successfully", id: form.name });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: "Invalid contact form data", details: error.errors });
    }
    res.status(500).json({ error: "Failed to submit contact form" });
  }
});
