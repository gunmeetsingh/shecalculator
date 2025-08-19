import { LucideIcon, Heart, Scale, Activity, Target, Venus, Baby, Calendar, Droplets, Apple, TrendingUp, Scissors, Flower, Calculator, DollarSign } from "lucide-react";

export interface Calculator {
  id: string;
  name: string;
  description: string;
  href: string;
  category: string;
  icon: LucideIcon;
  color: string;
  featured?: boolean;
}

export const calculators: Calculator[] = [
  // Health & Fitness
  {
    id: "bmi",
    name: "BMI Calculator",
    description: "Calculate your Body Mass Index and understand your weight status",
    href: "/calculator/bmi",
    category: "health-fitness",
    icon: Scale,
    color: "bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400",
    featured: true,
  },
  {
    id: "bmr",
    name: "BMR Calculator",
    description: "Calculate your Basal Metabolic Rate for women",
    href: "/calculator/bmr",
    category: "health-fitness",
    icon: Activity,
    color: "bg-orange-100 dark:bg-orange-900 text-orange-600 dark:text-orange-400",
    featured: true,
  },
  {
    id: "body-fat",
    name: "Body Fat Calculator",
    description: "Estimate your body fat percentage using various methods",
    href: "/calculator/body-fat",
    category: "health-fitness",
    icon: Target,
    color: "bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-400",
  },
  {
    id: "ideal-weight",
    name: "Ideal Weight Calculator",
    description: "Calculate your ideal weight range based on height and body frame",
    href: "/calculator/ideal-weight",
    category: "health-fitness",
    icon: Heart,
    color: "bg-pink-100 dark:bg-pink-900 text-pink-600 dark:text-pink-400",
  },
  {
    id: "tdee",
    name: "TDEE Calculator",
    description: "Calculate your Total Daily Energy Expenditure",
    href: "/calculator/tdee",
    category: "health-fitness",
    icon: TrendingUp,
    color: "bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400",
  },

  // Pregnancy & Fertility
  {
    id: "ovulation",
    name: "Ovulation Calculator",
    description: "Track your fertility window and ovulation dates",
    href: "/calculator/ovulation",
    category: "pregnancy-fertility",
    icon: Venus,
    color: "bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-400",
    featured: true,
  },
  {
    id: "due-date",
    name: "Due Date Calculator",
    description: "Calculate your baby's due date and pregnancy milestones",
    href: "/calculator/due-date",
    category: "pregnancy-fertility",
    icon: Baby,
    color: "bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-400",
    featured: true,
  },
  {
    id: "conception-date",
    name: "Conception Date Calculator",
    description: "Calculate when conception likely occurred",
    href: "/calculator/conception-date",
    category: "pregnancy-fertility",
    icon: Heart,
    color: "bg-pink-100 dark:bg-pink-900 text-pink-600 dark:text-pink-400",
  },
  {
    id: "pregnancy-weight-gain",
    name: "Pregnancy Weight Gain Calculator",
    description: "Track healthy weight gain during pregnancy",
    href: "/calculator/pregnancy-weight-gain",
    category: "pregnancy-fertility",
    icon: TrendingUp,
    color: "bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400",
  },
  {
    id: "kick-counter",
    name: "Kick Counter",
    description: "Track your baby's movements and kicks",
    href: "/calculator/kick-counter",
    category: "pregnancy-fertility",
    icon: Activity,
    color: "bg-orange-100 dark:bg-orange-900 text-orange-600 dark:text-orange-400",
  },

  // Period & Cycle
  {
    id: "period-tracker",
    name: "Period Tracker",
    description: "Monitor your menstrual cycle patterns and symptoms",
    href: "/calculator/period-tracker",
    category: "period-cycle",
    icon: Calendar,
    color: "bg-accent-100 dark:bg-accent-900 text-accent-600 dark:text-accent-400",
    featured: true,
  },
  {
    id: "cycle-length",
    name: "Cycle Length Calculator",
    description: "Calculate your average menstrual cycle length",
    href: "/calculator/cycle-length",
    category: "period-cycle",
    icon: Target,
    color: "bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-400",
  },
  {
    id: "safe-days",
    name: "Safe Days Calculator",
    description: "Calculate your safe days for natural family planning",
    href: "/calculator/safe-days",
    category: "period-cycle",
    icon: Heart,
    color: "bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400",
  },
  {
    id: "pms-symptoms",
    name: "PMS Symptoms Tracker",
    description: "Track and analyze your PMS symptoms",
    href: "/calculator/pms-symptoms",
    category: "period-cycle",
    icon: Activity,
    color: "bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-400",
  },

  // Nutrition & Diet
  {
    id: "macro",
    name: "Macro Calculator",
    description: "Calculate your daily macronutrient needs",
    href: "/calculator/macro",
    category: "nutrition-diet",
    icon: Target,
    color: "bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400",
    featured: true,
  },
  {
    id: "calorie",
    name: "Calorie Calculator",
    description: "Calculate your daily calorie needs for weight goals",
    href: "/calculator/calorie",
    category: "nutrition-diet",
    icon: Apple,
    color: "bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-400",
    featured: true,
  },
  {
    id: "water-intake",
    name: "Water Intake Calculator",
    description: "Calculate your daily water intake needs",
    href: "/calculator/water-intake",
    category: "nutrition-diet",
    icon: Droplets,
    color: "bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400",
  },
  {
    id: "intermittent-fasting",
    name: "Intermittent Fasting Calculator",
    description: "Plan your intermittent fasting schedule",
    href: "/calculator/intermittent-fasting",
    category: "nutrition-diet",
    icon: Calendar,
    color: "bg-orange-100 dark:bg-orange-900 text-orange-600 dark:text-orange-400",
  },
  {
    id: "weight-loss",
    name: "Weight Loss Calculator",
    description: "Calculate timeline and calories for weight loss goals",
    href: "/calculator/weight-loss",
    category: "nutrition-diet",
    icon: TrendingUp,
    color: "bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400",
  },

  // Beauty & Body
  {
    id: "hair-growth",
    name: "Hair Growth Calculator",
    description: "Track and predict your hair growth progress",
    href: "/calculator/hair-growth",
    category: "beauty-body",
    icon: Scissors,
    color: "bg-pink-100 dark:bg-pink-900 text-pink-600 dark:text-pink-400",
  },
  {
    id: "nail-growth",
    name: "Nail Growth Calculator",
    description: "Monitor your nail growth and health",
    href: "/calculator/nail-growth",
    category: "beauty-body",
    icon: Flower,
    color: "bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-400",
  },
  {
    id: "waist-hip-ratio",
    name: "Waist-to-Hip Ratio Calculator",
    description: "Assess your body fat distribution and health risks",
    href: "/calculator/waist-hip-ratio",
    category: "beauty-body",
    icon: Target,
    color: "bg-pink-100 dark:bg-pink-900 text-pink-600 dark:text-pink-400",
    featured: true,
  },
  {
    id: "bust-size",
    name: "Bust Size Calculator",
    description: "Find your perfect bra size and fit",
    href: "/calculator/bust-size",
    category: "beauty-body",
    icon: Heart,
    color: "bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-400",
  },

  // Finance
  {
    id: "maternity-leave-pay",
    name: "Maternity Leave Pay Calculator",
    description: "Calculate your maternity leave benefits and pay",
    href: "/calculator/maternity-leave-pay",
    category: "finance",
    icon: DollarSign,
    color: "bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400",
  },
  {
    id: "childcare-cost",
    name: "Childcare Cost Calculator",
    description: "Calculate and budget for childcare expenses",
    href: "/calculator/childcare-cost",
    category: "finance",
    icon: Calculator,
    color: "bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400",
  },
  {
    id: "education-savings",
    name: "Education Savings Calculator",
    description: "Plan and calculate education savings for your children",
    href: "/calculator/education-savings",
    category: "finance",
    icon: TrendingUp,
    color: "bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-400",
  },
  {
    id: "wedding-budget",
    name: "Wedding Budget Calculator",
    description: "Plan and track your wedding expenses",
    href: "/calculator/wedding-budget",
    category: "finance",
    icon: Heart,
    color: "bg-pink-100 dark:bg-pink-900 text-pink-600 dark:text-pink-400",
  },
];

export function getAllCalculators(): Calculator[] {
  return calculators;
}

export function getCalculatorsByCategory(category: string): Calculator[] {
  return calculators.filter(calc => calc.category === category);
}

export function getFeaturedCalculators(): Calculator[] {
  return calculators.filter(calc => calc.featured);
}

export function getCalculatorById(id: string): Calculator | undefined {
  return calculators.find(calc => calc.id === id);
}
