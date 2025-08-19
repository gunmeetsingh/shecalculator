export interface Calculator {
  id: string;
  name: string;
  description: string;
  category: string;
  href: string;
  icon: any;
  color: string;
  keywords: string;
  featured: boolean;
}

export interface BMIResult {
  bmi: number;
  category: string;
  healthyWeightRange: { min: number; max: number };
  recommendations: string[];
}

export interface BMRResult {
  bmr: number;
  tdeeValues: {
    sedentary: number;
    lightlyActive: number;
    moderatelyActive: number;
    veryActive: number;
    extraActive: number;
  };
  recommendations: string[];
}

export interface BodyFatResult {
  bodyFatPercentage: number;
  category: string;
  leanBodyMass: number;
  fatMass: number;
  recommendations: string[];
}

export interface MacroResult {
  calories: number;
  protein: { grams: number; calories: number; percentage: number };
  carbs: { grams: number; calories: number; percentage: number };
  fat: { grams: number; calories: number; percentage: number };
  recommendations: string[];
}

export interface OvulationResult {
  ovulationDate: Date;
  fertileWindow: { start: Date; end: Date };
  nextPeriodDate: Date;
  recommendations: string[];
}

export interface DueDateResult {
  dueDate: Date;
  currentWeek: number;
  trimester: number;
  milestones: Array<{ week: number; description: string }>;
  recommendations: string[];
}
