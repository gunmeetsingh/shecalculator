import { z } from "zod";

// Blog post schema
export const blogPostSchema = z.object({
  id: z.string(),
  title: z.string(),
  slug: z.string(),
  excerpt: z.string(),
  content: z.string(),
  author: z.string(),
  publishedAt: z.date(),
  category: z.string(),
  tags: z.array(z.string()),
  featured: z.boolean().default(false),
  imageUrl: z.string().optional(),
});

export type BlogPost = z.infer<typeof blogPostSchema>;

// Calculator result schema
export const calculatorResultSchema = z.object({
  id: z.string(),
  calculatorType: z.string(),
  userId: z.string().optional(),
  inputs: z.record(z.any()),
  results: z.record(z.any()),
  createdAt: z.date(),
});

export type CalculatorResult = z.infer<typeof calculatorResultSchema>;

// Contact form schema
export const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
  createdAt: z.date().default(() => new Date()),
});

export type ContactForm = z.infer<typeof contactFormSchema>;

// Insert schemas
export const insertBlogPostSchema = blogPostSchema.omit({ id: true });
export const insertCalculatorResultSchema = calculatorResultSchema.omit({ id: true, createdAt: true });
export const insertContactFormSchema = contactFormSchema.omit({ createdAt: true });

// Insert types
export type InsertBlogPost = z.infer<typeof insertBlogPostSchema>;
export type InsertCalculatorResult = z.infer<typeof insertCalculatorResultSchema>;
export type InsertContactForm = z.infer<typeof insertContactFormSchema>;
