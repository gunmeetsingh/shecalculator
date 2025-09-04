import { Calculator } from "@/types";
import { 
  Heart, 
  Baby, 
  Calendar, 
  Scale, 
  Flame, 
  Apple, 
  PieChart, 
  Ruler, 
  Activity, 
  Target,
  Flower,
  CalendarDays,
  Droplets,
  Clock,
  TrendingUp,
  Scissors,
  Eye,
  DollarSign,
  GraduationCap,
  Home,
  CreditCard
} from "lucide-react";

export const calculators: Calculator[] = [
  // Health & Fitness
  {
    id: "bmi",
    name: "BMI Calculator for Women",
    description: "Calculate your body mass index with women-specific insights",
    category: "health-fitness",
    href: "/calculators/bmi",
    icon: Scale,
    color: "bg-green-100 dark:bg-green-900 text-green-500",
    keywords: "BMI calculator women, body mass index, weight status, healthy weight",
    featured: true
  },
  {
    id: "bmr",
    name: "BMR Calculator for Women",
    description: "Calculate your basal metabolic rate for accurate calorie planning",
    category: "health-fitness",
    href: "/calculators/bmr",
    icon: Flame,
    color: "bg-orange-100 dark:bg-orange-900 text-orange-500",
    keywords: "BMR calculator women, basal metabolic rate, metabolism, calorie needs",
    featured: true
  },
  {
    id: "body-fat",
    name: "Body Fat Calculator",
    description: "Estimate your body fat percentage using multiple methods",
    category: "health-fitness",
    href: "/calculators/body-fat",
    icon: Activity,
    color: "bg-blue-100 dark:bg-blue-900 text-blue-500",
    keywords: "body fat calculator, body composition, lean mass, fat percentage",
    featured: false
  },
  {
    id: "ideal-weight",
    name: "Ideal Weight Calculator",
    description: "Find your ideal weight range based on height and body frame",
    category: "health-fitness",
    href: "/calculators/ideal-weight",
    icon: Target,
    color: "bg-purple-100 dark:bg-purple-900 text-purple-500",
    keywords: "ideal weight calculator, healthy weight range, target weight",
    featured: false
  },
  {
    id: "tdee",
    name: "TDEE Calculator",
    description: "Calculate your total daily energy expenditure",
    category: "health-fitness",
    href: "/calculators/tdee",
    icon: TrendingUp,
    color: "bg-indigo-100 dark:bg-indigo-900 text-indigo-500",
    keywords: "TDEE calculator, total daily energy expenditure, calorie burn",
    featured: false
  },

  // Pregnancy & Fertility
  {
    id: "ovulation",
    name: "Ovulation Calculator",
    description: "Track your fertility window and ovulation dates",
    category: "pregnancy-fertility",
    href: "/calculators/ovulation",
    icon: Flower,
    color: "bg-primary-100 dark:bg-primary-900 text-primary-500",
    keywords: "ovulation calculator, fertility window, fertile days, conception",
    featured: true
  },
  {
    id: "due-date",
    name: "Pregnancy Due Date Calculator",
    description: "Calculate your baby's due date and pregnancy timeline",
    category: "pregnancy-fertility",
    href: "/calculators/due-date",
    icon: Baby,
    color: "bg-purple-100 dark:bg-purple-900 text-purple-500",
    keywords: "due date calculator, pregnancy timeline, baby due date",
    featured: true
  },
  {
    id: "conception",
    name: "Conception Date Calculator",
    description: "Estimate when conception occurred based on due date",
    category: "pregnancy-fertility",
    href: "/calculators/conception",
    icon: Heart,
    color: "bg-pink-100 dark:bg-pink-900 text-pink-500",
    keywords: "conception calculator, conception date, pregnancy dating",
    featured: false
  },
  {
    id: "pregnancy-weight-gain",
    name: "Pregnancy Weight Gain Calculator",
    description: "Track healthy weight gain during pregnancy",
    category: "pregnancy-fertility",
    href: "/calculators/pregnancy-weight-gain",
    icon: TrendingUp,
    color: "bg-emerald-100 dark:bg-emerald-900 text-emerald-500",
    keywords: "pregnancy weight gain, healthy pregnancy weight, prenatal weight",
    featured: false
  },

  // Period & Cycle
  {
    id: "period-tracker",
    name: "Period Tracker",
    description: "Monitor your menstrual cycle patterns and symptoms",
    category: "period-cycle",
    href: "/calculators/period-tracker",
    icon: Calendar,
    color: "bg-accent-100 dark:bg-accent-900 text-accent-500",
    keywords: "period tracker, menstrual cycle, cycle tracking, period calendar",
    featured: true
  },
  {
    id: "cycle-length",
    name: "Cycle Length Calculator",
    description: "Calculate your average menstrual cycle length",
    category: "period-cycle",
    href: "/calculators/cycle-length",
    icon: CalendarDays,
    color: "bg-rose-100 dark:bg-rose-900 text-rose-500",
    keywords: "cycle length calculator, menstrual cycle length, period length",
    featured: false
  },

  // Nutrition & Diet
  {
    id: "macro",
    name: "Macro Calculator",
    description: "Calculate your optimal macronutrient distribution",
    category: "nutrition-diet",
    href: "/calculators/macro",
    icon: PieChart,
    color: "bg-blue-100 dark:bg-blue-900 text-blue-500",
    keywords: "macro calculator, macronutrients, protein carbs fat, diet planning",
    featured: true
  },
  {
    id: "calorie",
    name: "Calorie Calculator for Women",
    description: "Calculate your daily calorie needs for your goals",
    category: "nutrition-diet",
    href: "/calculators/calorie",
    icon: Apple,
    color: "bg-red-100 dark:bg-red-900 text-red-500",
    keywords: "calorie calculator women, daily calories, weight loss calories",
    featured: true
  },
  {
    id: "water-intake",
    name: "Water Intake Calculator",
    description: "Calculate your optimal daily water intake",
    category: "nutrition-diet",
    href: "/calculators/water-intake",
    icon: Droplets,
    color: "bg-cyan-100 dark:bg-cyan-900 text-cyan-500",
    keywords: "water intake calculator, daily water needs, hydration calculator",
    featured: false
  },

  // Beauty & Body
  {
    id: "waist-hip-ratio",
    name: "Waist-to-Hip Ratio Calculator",
    description: "Assess your body fat distribution and health risks",
    category: "beauty-body",
    href: "/calculators/waist-hip-ratio",
    icon: Ruler,
    color: "bg-pink-100 dark:bg-pink-900 text-pink-500",
    keywords: "waist hip ratio calculator, body fat distribution, health assessment",
    featured: true
  },
  {
    id: "hair-growth",
    name: "Hair Growth Calculator",
    description: "Track and predict your hair growth progress",
    category: "beauty-body",
    href: "/calculators/hair-growth",
    icon: Scissors,
    color: "bg-amber-100 dark:bg-amber-900 text-amber-500",
    keywords: "hair growth calculator, hair length prediction, hair growth rate",
    featured: false
  },

  // Finance
  {
    id: "maternity-leave-pay",
    name: "Maternity Leave Pay Calculator",
    description: "Calculate your maternity leave benefits and income",
    category: "finance",
    href: "/calculators/maternity-leave-pay",
    icon: DollarSign,
    color: "bg-emerald-100 dark:bg-emerald-900 text-emerald-500",
    keywords: "maternity leave calculator, maternity pay, pregnancy benefits",
    featured: false
  },
  {
    id: "childcare-cost",
    name: "Childcare Cost Calculator",
    description: "Estimate monthly and annual childcare expenses",
    category: "finance",
    href: "/calculators/childcare-cost",
    icon: Baby,
    color: "bg-violet-100 dark:bg-violet-900 text-violet-500",
    keywords: "childcare cost calculator, daycare costs, babysitting expenses",
    featured: false
  },
  {
    id: "education-savings",
    name: "Education Savings Calculator",
    description: "Plan and save for your child's education expenses",
    category: "finance",
    href: "/calculators/education-savings",
    icon: GraduationCap,
    color: "bg-teal-100 dark:bg-teal-900 text-teal-500",
    keywords: "education savings calculator, college savings, 529 plan calculator",
    featured: false
  },
  {
    id: "wedding-budget",
    name: "Wedding Budget Calculator",
    description: "Plan your wedding expenses and budget allocation",
    category: "finance",
    href: "/calculators/wedding-budget",
    icon: Heart,
    color: "bg-pink-100 dark:bg-pink-900 text-pink-500",
    keywords: "wedding budget calculator, wedding planning, marriage costs",
    featured: false
  }
];

export const categories = {
  "health-fitness": {
    name: "Health & Fitness",
    description: "Calculate BMI, BMR, body fat, and track your fitness goals",
    icon: Heart,
    color: "bg-green-100 dark:bg-green-900 text-green-500"
  },
  "pregnancy-fertility": {
    name: "Pregnancy & Fertility", 
    description: "Track ovulation, pregnancy milestones, and fertility windows",
    icon: Baby,
    color: "bg-purple-100 dark:bg-purple-900 text-purple-500"
  },
  "period-cycle": {
    name: "Period & Cycle",
    description: "Monitor your menstrual cycle and reproductive health",
    icon: Calendar,
    color: "bg-primary-100 dark:bg-primary-900 text-primary-500"
  },
  "nutrition-diet": {
    name: "Nutrition & Diet",
    description: "Plan your nutrition with macro and calorie calculators",
    icon: Apple,
    color: "bg-red-100 dark:bg-red-900 text-red-500"
  },
  "beauty-body": {
    name: "Beauty & Body",
    description: "Track hair growth, measurements, and beauty goals",
    icon: Eye,
    color: "bg-pink-100 dark:bg-pink-900 text-pink-500"
  },
  "finance": {
    name: "Finance",
    description: "Plan for maternity, childcare, education, and wedding costs",
    icon: DollarSign,
    color: "bg-emerald-100 dark:bg-emerald-900 text-emerald-500"
  }
};

export const getCalculatorsByCategory = (categoryId: string) => {
  return calculators.filter(calc => calc.category === categoryId);
};

export const getFeaturedCalculators = () => {
  return calculators.filter(calc => calc.featured);
};

export const getCalculatorById = (id: string) => {
  return calculators.find(calc => calc.id === id);
};
