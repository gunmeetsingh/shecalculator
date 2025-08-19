// Common calculation utilities for health and fitness calculators

export interface BMIResult {
  bmi: number;
  category: string;
  healthyWeightRange: { min: number; max: number };
  categoryColor: string;
}

export interface BMRResult {
  bmr: number;
  description: string;
  factors: string[];
}

export interface TDEEResult {
  tdee: number;
  bmr: number;
  activityMultiplier: number;
  description: string;
}

export interface BodyFatResult {
  bodyFatPercentage: number;
  category: string;
  description: string;
  recommendations: string[];
}

export interface MacroResult {
  protein: number;
  carbs: number;
  fat: number;
  calories: number;
}

// BMI Calculations
export function calculateBMI(weight: number, height: number, weightUnit: 'kg' | 'lbs', heightUnit: 'cm' | 'ft'): BMIResult {
  // Convert to metric
  let weightKg = weightUnit === 'lbs' ? weight * 0.453592 : weight;
  let heightM = heightUnit === 'ft' ? height * 0.3048 : height / 100;

  const bmi = weightKg / (heightM * heightM);
  
  let category = '';
  let categoryColor = '';
  
  if (bmi < 18.5) {
    category = 'Underweight';
    categoryColor = 'text-blue-600 dark:text-blue-400';
  } else if (bmi < 25) {
    category = 'Normal Weight';
    categoryColor = 'text-green-600 dark:text-green-400';
  } else if (bmi < 30) {
    category = 'Overweight';
    categoryColor = 'text-orange-600 dark:text-orange-400';
  } else {
    category = 'Obese';
    categoryColor = 'text-red-600 dark:text-red-400';
  }

  const healthyWeightRange = {
    min: Math.round(18.5 * heightM * heightM),
    max: Math.round(24.9 * heightM * heightM)
  };

  if (weightUnit === 'lbs') {
    healthyWeightRange.min = Math.round(healthyWeightRange.min * 2.20462);
    healthyWeightRange.max = Math.round(healthyWeightRange.max * 2.20462);
  }

  return {
    bmi: Math.round(bmi * 10) / 10,
    category,
    healthyWeightRange,
    categoryColor
  };
}

// BMR Calculations (Mifflin-St Jeor Equation)
export function calculateBMR(weight: number, height: number, age: number, gender: 'female' | 'male', weightUnit: 'kg' | 'lbs', heightUnit: 'cm' | 'ft'): BMRResult {
  // Convert to metric
  let weightKg = weightUnit === 'lbs' ? weight * 0.453592 : weight;
  let heightCm = heightUnit === 'ft' ? height * 30.48 : height;

  let bmr;
  if (gender === 'female') {
    bmr = (10 * weightKg) + (6.25 * heightCm) - (5 * age) - 161;
  } else {
    bmr = (10 * weightKg) + (6.25 * heightCm) - (5 * age) + 5;
  }

  return {
    bmr: Math.round(bmr),
    description: `Your Basal Metabolic Rate (BMR) is the number of calories your body needs to maintain basic physiological functions at rest.`,
    factors: [
      'Age: Metabolism slows with age',
      'Gender: Men typically have higher BMR',
      'Body composition: More muscle = higher BMR',
      'Genetics: Individual metabolic differences'
    ]
  };
}

// TDEE Calculation
export function calculateTDEE(bmr: number, activityLevel: string): TDEEResult {
  let multiplier = 1.2;
  let description = '';

  switch (activityLevel) {
    case 'sedentary':
      multiplier = 1.2;
      description = 'Little to no exercise';
      break;
    case 'lightly_active':
      multiplier = 1.375;
      description = 'Light exercise 1-3 days/week';
      break;
    case 'moderately_active':
      multiplier = 1.55;
      description = 'Moderate exercise 3-5 days/week';
      break;
    case 'very_active':
      multiplier = 1.725;
      description = 'Hard exercise 6-7 days/week';
      break;
    case 'extremely_active':
      multiplier = 1.9;
      description = 'Very hard exercise, physical job';
      break;
  }

  return {
    tdee: Math.round(bmr * multiplier),
    bmr,
    activityMultiplier: multiplier,
    description
  };
}

// Body Fat Percentage (Navy Method for Women)
export function calculateBodyFat(waist: number, neck: number, height: number, gender: 'female' | 'male', unit: 'cm' | 'inches'): BodyFatResult {
  // Convert to inches if needed
  let waistIn = unit === 'cm' ? waist * 0.393701 : waist;
  let neckIn = unit === 'cm' ? neck * 0.393701 : neck;
  let heightIn = unit === 'cm' ? height * 0.393701 : height;

  let bodyFatPercentage;
  if (gender === 'female') {
    bodyFatPercentage = 495 / (1.29579 - 0.35004 * Math.log10(waistIn + 0 - neckIn) + 0.22100 * Math.log10(heightIn)) - 450;
  } else {
    bodyFatPercentage = 495 / (1.0324 - 0.19077 * Math.log10(waistIn - neckIn) + 0.15456 * Math.log10(heightIn)) - 450;
  }

  let category = '';
  let recommendations: string[] = [];

  if (gender === 'female') {
    if (bodyFatPercentage < 14) {
      category = 'Essential Fat';
      recommendations = ['Consult healthcare provider', 'May need to increase body fat for health'];
    } else if (bodyFatPercentage < 21) {
      category = 'Athlete';
      recommendations = ['Excellent for athletes', 'Maintain with regular exercise'];
    } else if (bodyFatPercentage < 25) {
      category = 'Fitness';
      recommendations = ['Very good fitness level', 'Continue current routine'];
    } else if (bodyFatPercentage < 32) {
      category = 'Average';
      recommendations = ['Consider increasing exercise', 'Focus on strength training'];
    } else {
      category = 'Above Average';
      recommendations = ['Consider diet and exercise plan', 'Consult fitness professional'];
    }
  }

  return {
    bodyFatPercentage: Math.round(bodyFatPercentage * 10) / 10,
    category,
    description: `Body fat percentage is a measure of fitness level and overall health.`,
    recommendations
  };
}

// Macro Calculator
export function calculateMacros(calories: number, goal: 'maintain' | 'lose' | 'gain', activityLevel: string): MacroResult {
  let proteinRatio, carbRatio, fatRatio;

  // Adjust based on goal
  switch (goal) {
    case 'lose':
      proteinRatio = 0.35;
      carbRatio = 0.35;
      fatRatio = 0.30;
      break;
    case 'gain':
      proteinRatio = 0.25;
      carbRatio = 0.45;
      fatRatio = 0.30;
      break;
    default: // maintain
      proteinRatio = 0.30;
      carbRatio = 0.40;
      fatRatio = 0.30;
  }

  const proteinCalories = calories * proteinRatio;
  const carbCalories = calories * carbRatio;
  const fatCalories = calories * fatRatio;

  return {
    protein: Math.round(proteinCalories / 4), // 4 calories per gram
    carbs: Math.round(carbCalories / 4), // 4 calories per gram
    fat: Math.round(fatCalories / 9), // 9 calories per gram
    calories
  };
}

// Water Intake Calculator
export function calculateWaterIntake(weight: number, activityLevel: string, weightUnit: 'kg' | 'lbs'): number {
  // Convert to kg if needed
  let weightKg = weightUnit === 'lbs' ? weight * 0.453592 : weight;
  
  // Base water intake: 35ml per kg
  let baseIntake = weightKg * 35;
  
  // Add extra for activity
  let activityBonus = 0;
  switch (activityLevel) {
    case 'lightly_active':
      activityBonus = 350;
      break;
    case 'moderately_active':
      activityBonus = 500;
      break;
    case 'very_active':
      activityBonus = 750;
      break;
    case 'extremely_active':
      activityBonus = 1000;
      break;
  }
  
  return Math.round(baseIntake + activityBonus);
}

// Ovulation Calculator
export function calculateOvulation(lastPeriodDate: Date, cycleLength: number) {
  const ovulationDay = new Date(lastPeriodDate);
  ovulationDay.setDate(ovulationDay.getDate() + cycleLength - 14);
  
  const fertileWindowStart = new Date(ovulationDay);
  fertileWindowStart.setDate(fertileWindowStart.getDate() - 5);
  
  const fertileWindowEnd = new Date(ovulationDay);
  fertileWindowEnd.setDate(fertileWindowEnd.getDate() + 1);
  
  const nextPeriod = new Date(lastPeriodDate);
  nextPeriod.setDate(nextPeriod.getDate() + cycleLength);
  
  return {
    ovulationDate: ovulationDay,
    fertileWindowStart,
    fertileWindowEnd,
    nextPeriodDate: nextPeriod
  };
}

// Due Date Calculator
export function calculateDueDate(lastPeriodDate: Date): Date {
  const dueDate = new Date(lastPeriodDate);
  dueDate.setDate(dueDate.getDate() + 280); // 40 weeks
  return dueDate;
}

// Conception Date Calculator
export function calculateConceptionDate(dueDate: Date): Date {
  const conceptionDate = new Date(dueDate);
  conceptionDate.setDate(conceptionDate.getDate() - 266); // 38 weeks
  return conceptionDate;
}

// Ideal Weight Calculator (Devine Formula)
export function calculateIdealWeight(height: number, gender: 'female' | 'male', heightUnit: 'cm' | 'ft'): number {
  // Convert to inches
  let heightInches = heightUnit === 'cm' ? height * 0.393701 : height * 12;
  
  let idealWeight;
  if (gender === 'female') {
    idealWeight = 45.5 + 2.3 * (heightInches - 60);
  } else {
    idealWeight = 50 + 2.3 * (heightInches - 60);
  }
  
  return Math.max(idealWeight, 45.5); // Minimum weight
}

// Waist to Hip Ratio
export function calculateWaistHipRatio(waist: number, hip: number): { ratio: number; category: string; riskLevel: string } {
  const ratio = waist / hip;
  let category = '';
  let riskLevel = '';
  
  // For women
  if (ratio < 0.80) {
    category = 'Excellent';
    riskLevel = 'Low risk';
  } else if (ratio < 0.85) {
    category = 'Good';
    riskLevel = 'Low risk';
  } else if (ratio < 0.90) {
    category = 'Average';
    riskLevel = 'Moderate risk';
  } else {
    category = 'At Risk';
    riskLevel = 'High risk';
  }
  
  return {
    ratio: Math.round(ratio * 100) / 100,
    category,
    riskLevel
  };
}

// Pregnancy Weight Gain Calculator
export function calculatePregnancyWeightGain(prePregnancyBMI: number, currentWeek: number): { 
  totalGainMin: number; 
  totalGainMax: number; 
  currentGainMin: number; 
  currentGainMax: number;
  category: string;
} {
  let category = '';
  let totalGainMin = 0;
  let totalGainMax = 0;
  let weeklyGain = 0;
  
  if (prePregnancyBMI < 18.5) {
    category = 'Underweight';
    totalGainMin = 28;
    totalGainMax = 40;
    weeklyGain = 0.5;
  } else if (prePregnancyBMI < 25) {
    category = 'Normal Weight';
    totalGainMin = 25;
    totalGainMax = 35;
    weeklyGain = 0.4;
  } else if (prePregnancyBMI < 30) {
    category = 'Overweight';
    totalGainMin = 15;
    totalGainMax = 25;
    weeklyGain = 0.3;
  } else {
    category = 'Obese';
    totalGainMin = 11;
    totalGainMax = 20;
    weeklyGain = 0.2;
  }
  
  // First trimester: 1-4 lbs total
  // Second and third trimester: weekly gain as calculated
  let currentGainMin = 0;
  let currentGainMax = 0;
  
  if (currentWeek <= 12) {
    currentGainMin = 1;
    currentGainMax = 4;
  } else {
    const weeksAfter12 = currentWeek - 12;
    currentGainMin = 2 + (weeksAfter12 * (weeklyGain - 0.1));
    currentGainMax = 4 + (weeksAfter12 * (weeklyGain + 0.1));
  }
  
  return {
    totalGainMin,
    totalGainMax,
    currentGainMin: Math.round(currentGainMin * 10) / 10,
    currentGainMax: Math.round(currentGainMax * 10) / 10,
    category
  };
}
