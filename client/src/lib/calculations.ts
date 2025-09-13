export const calculateBMI = (weight: number, height: number, weightUnit: string, heightUnit: string) => {
  // Convert to metric if needed
  let weightKg = weight;
  let heightM = height;

  if (weightUnit === 'lbs') {
    weightKg = weight * 0.453592;
  }
  
  if (heightUnit === 'ft') {
    heightM = height * 0.3048;
  } else if (heightUnit === 'cm') {
    heightM = height / 100;
  }

  const bmi = weightKg / (heightM * heightM);
  
  let category = '';
  let recommendations: string[] = [];
  
  if (bmi < 18.5) {
    category = 'Underweight';
    recommendations = [
      'Consider consulting with a healthcare provider about healthy weight gain',
      'Focus on nutrient-dense foods to increase calorie intake',
      'Include strength training to build lean muscle mass'
    ];
  } else if (bmi >= 18.5 && bmi < 25) {
    category = 'Normal Weight';
    recommendations = [
      'Maintain your current healthy weight through balanced nutrition',
      'Continue regular physical activity for overall wellness',
      'Focus on building muscle and cardiovascular health'
    ];
  } else if (bmi >= 25 && bmi < 30) {
    category = 'Overweight';
    recommendations = [
      'Consider a modest calorie reduction for gradual weight loss',
      'Increase physical activity with both cardio and strength training',
      'Focus on whole foods and portion control'
    ];
  } else {
    category = 'Obese';
    recommendations = [
      'Consult with a healthcare provider for personalized weight management',
      'Consider working with a registered dietitian',
      'Start with gentle, consistent exercise and gradually increase intensity'
    ];
  }

  const heightCm = heightUnit === 'ft' ? height * 30.48 : (heightUnit === 'cm' ? height : height * 100);
  const heightMinM = heightCm / 100;
  const healthyWeightRange = {
    min: 18.5 * heightMinM * heightMinM,
    max: 24.9 * heightMinM * heightMinM
  };

  return {
    bmi: parseFloat(bmi.toFixed(1)),
    category,
    healthyWeightRange,
    recommendations
  };
};

export const calculateBMR = (weight: number, height: number, age: number, weightUnit: string, heightUnit: string) => {
  let weightKg = weight;
  let heightCm = height;

  if (weightUnit === 'lbs') {
    weightKg = weight * 0.453592;
  }
  
  if (heightUnit === 'ft') {
    heightCm = height * 30.48;
  }

  // Mifflin-St Jeor Equation for Women
  const bmr = 10 * weightKg + 6.25 * heightCm - 5 * age - 161;

  const tdeeValues = {
    sedentary: bmr * 1.2,
    lightlyActive: bmr * 1.375,
    moderatelyActive: bmr * 1.55,
    veryActive: bmr * 1.725,
    extraActive: bmr * 1.9
  };

  return {
    bmr: Math.round(bmr),
    tdeeValues: {
      sedentary: Math.round(tdeeValues.sedentary),
      lightlyActive: Math.round(tdeeValues.lightlyActive),
      moderatelyActive: Math.round(tdeeValues.moderatelyActive),
      veryActive: Math.round(tdeeValues.veryActive),
      extraActive: Math.round(tdeeValues.extraActive)
    },
    recommendations: [
      'BMR represents calories burned at complete rest',
      'TDEE includes your daily activities and exercise',
      'For weight loss, eat 10-20% below your TDEE',
      'For weight gain, eat 10-20% above your TDEE'
    ]
  };
};

export const calculateBodyFat = (waist: number, neck: number, hip: number, height: number, heightUnit: string) => {
  let heightCm = height;
  if (heightUnit === 'ft') {
    heightCm = height * 30.48;
  } else if (heightUnit === 'in') {
    heightCm = height * 2.54;
  }

  // US Navy Method for women
  const bodyFatPercentage = 495 / (1.29579 - 0.35004 * Math.log10(waist + hip - neck) + 0.22100 * Math.log10(heightCm)) - 450;

  let category = '';
  if (bodyFatPercentage < 14) category = 'Essential Fat';
  else if (bodyFatPercentage < 21) category = 'Athletic';
  else if (bodyFatPercentage < 25) category = 'Fitness';
  else if (bodyFatPercentage < 32) category = 'Average';
  else category = 'Obese';

  return {
    bodyFatPercentage: parseFloat(bodyFatPercentage.toFixed(1)),
    category,
    recommendations: [
      'Body fat percentage varies by individual and activity level',
      'Focus on overall health and how you feel rather than just the number',
      'Combine cardio and strength training for optimal body composition',
      'Remember that healthy body fat ranges are different for women'
    ]
  };
};

export const calculateOvulation = (lastPeriodDate: Date, cycleLength: number) => {
  const ovulationDate = new Date(lastPeriodDate);
  ovulationDate.setDate(lastPeriodDate.getDate() + cycleLength - 14);

  const fertileStart = new Date(ovulationDate);
  fertileStart.setDate(ovulationDate.getDate() - 5);
  
  const fertileEnd = new Date(ovulationDate);
  fertileEnd.setDate(ovulationDate.getDate() + 1);

  const nextPeriodDate = new Date(lastPeriodDate);
  nextPeriodDate.setDate(lastPeriodDate.getDate() + cycleLength);

  return {
    ovulationDate,
    fertileWindow: { start: fertileStart, end: fertileEnd },
    nextPeriodDate,
    recommendations: [
      'Track your cycle for 3-6 months for more accurate predictions',
      'Use ovulation predictor kits for more precise timing',
      'Monitor cervical mucus and basal body temperature',
      'Maintain a healthy lifestyle to support fertility'
    ]
  };
};

export const calculateDueDate = (lastPeriodDate: Date) => {
  const dueDate = new Date(lastPeriodDate);
  dueDate.setDate(lastPeriodDate.getDate() + 280); // 40 weeks

  const today = new Date();
  const diffTime = today.getTime() - lastPeriodDate.getTime();
  const diffWeeks = Math.floor(diffTime / (1000 * 60 * 60 * 24 * 7));
  const currentWeek = Math.max(0, diffWeeks);

  const trimester = currentWeek <= 12 ? 1 : currentWeek <= 26 ? 2 : 3;

  const milestones = [
    { week: 4, description: "Missed period, pregnancy test positive" },
    { week: 8, description: "First prenatal appointment" },
    { week: 12, description: "End of first trimester" },
    { week: 20, description: "Anatomy scan ultrasound" },
    { week: 28, description: "Start of third trimester" },
    { week: 36, description: "Baby is considered full-term soon" },
    { week: 40, description: "Expected due date" }
  ];

  return {
    dueDate,
    currentWeek,
    trimester,
    milestones,
    recommendations: [
      'Schedule regular prenatal appointments',
      'Take prenatal vitamins with folic acid',
      'Maintain a healthy diet and stay hydrated',
      'Get adequate rest and gentle exercise as approved by your doctor'
    ]
  };
};

export const calculateMacros = (calories: number, goal: string, activityLevel: string) => {
  let proteinRatio, carbRatio, fatRatio;

  switch (goal) {
    case 'weight-loss':
      proteinRatio = 0.35;
      carbRatio = 0.30;
      fatRatio = 0.35;
      break;
    case 'muscle-gain':
      proteinRatio = 0.30;
      carbRatio = 0.40;
      fatRatio = 0.30;
      break;
    case 'maintenance':
    default:
      proteinRatio = 0.25;
      carbRatio = 0.45;
      fatRatio = 0.30;
      break;
  }

  const proteinCalories = calories * proteinRatio;
  const carbCalories = calories * carbRatio;
  const fatCalories = calories * fatRatio;

  return {
    calories,
    protein: {
      grams: Math.round(proteinCalories / 4),
      calories: Math.round(proteinCalories),
      percentage: Math.round(proteinRatio * 100)
    },
    carbs: {
      grams: Math.round(carbCalories / 4),
      calories: Math.round(carbCalories),
      percentage: Math.round(carbRatio * 100)
    },
    fat: {
      grams: Math.round(fatCalories / 9),
      calories: Math.round(fatCalories),
      percentage: Math.round(fatRatio * 100)
    },
    recommendations: [
      'Adjust ratios based on your individual response',
      'Focus on whole food sources for each macronutrient',
      'Stay consistent with your macro targets for best results',
      'Consider tracking your food intake for accuracy'
    ]
  };
};

export const calculateWaterIntake = (weight: number, activityLevel: string, climate: string, weightUnit: string) => {
  let weightKg = weight;
  if (weightUnit === 'lbs') {
    weightKg = weight * 0.453592;
  }

  // Base calculation: 35ml per kg of body weight
  let baseIntake = weightKg * 35;

  // Adjust for activity level
  const activityMultiplier = {
    'sedentary': 1.0,
    'light': 1.2,
    'moderate': 1.4,
    'intense': 1.6
  }[activityLevel] || 1.0;

  // Adjust for climate
  const climateMultiplier = {
    'cool': 1.0,
    'moderate': 1.1,
    'hot': 1.3
  }[climate] || 1.0;

  const totalIntakeML = baseIntake * activityMultiplier * climateMultiplier;
  const totalIntakeCups = totalIntakeML / 240; // 1 cup = 240ml
  const totalIntakeLiters = totalIntakeML / 1000;

  return {
    totalIntakeML: Math.round(totalIntakeML),
    totalIntakeCups: Math.round(totalIntakeCups),
    totalIntakeLiters: parseFloat(totalIntakeLiters.toFixed(1)),
    recommendations: [
      'Drink water throughout the day, not all at once',
      'Increase intake during exercise or hot weather',
      'Monitor urine color - pale yellow indicates good hydration',
      'Include water-rich foods like fruits and vegetables'
    ]
  };
};

export const calculateMaternityLeavePay = (
  annualSalary: number, 
  leaveWeeks: number, 
  employmentState: string, 
  hasEmployerBenefits: boolean,
  employerPayPercentage: number = 0
) => {
  const weeklySalary = annualSalary / 52;
  
  // Basic state benefit calculations (simplified for Phase 1)
  let stateWeeklyBenefit = 0;
  let stateBenefitRate = 0;
  let maxWeeklyBenefit = 0;
  
  // Common state programs (simplified)
  switch (employmentState.toLowerCase()) {
    case 'california':
      stateBenefitRate = 0.60; // 60% of wages
      maxWeeklyBenefit = 1540; // 2024 max
      break;
    case 'new york':
      stateBenefitRate = 0.67; // 67% of average weekly wage
      maxWeeklyBenefit = 1131; // 2024 max
      break;
    case 'new jersey':
      stateBenefitRate = 0.85; // 85% of average weekly wage
      maxWeeklyBenefit = 1013; // 2024 max
      break;
    case 'rhode island':
      stateBenefitRate = 0.60; // 60% of wages
      maxWeeklyBenefit = 978; // 2024 max
      break;
    default:
      // No state benefits - FMLA only (unpaid)
      stateBenefitRate = 0;
      maxWeeklyBenefit = 0;
      break;
  }
  
  stateWeeklyBenefit = Math.min(weeklySalary * stateBenefitRate, maxWeeklyBenefit);
  
  // Employer benefits
  const employerWeeklyBenefit = hasEmployerBenefits 
    ? (weeklySalary * employerPayPercentage / 100)
    : 0;
  
  // Total weekly benefit (some states allow combining, simplified here)
  const totalWeeklyBenefit = stateWeeklyBenefit + employerWeeklyBenefit;
  
  // Calculate totals
  const totalLeavePay = totalWeeklyBenefit * leaveWeeks;
  const totalRegularPay = weeklySalary * leaveWeeks;
  const incomeGap = totalRegularPay - totalLeavePay;
  const replacementRate = totalLeavePay / totalRegularPay * 100;
  
  return {
    weeklySalary: Math.round(weeklySalary),
    stateWeeklyBenefit: Math.round(stateWeeklyBenefit),
    employerWeeklyBenefit: Math.round(employerWeeklyBenefit),
    totalWeeklyBenefit: Math.round(totalWeeklyBenefit),
    totalLeavePay: Math.round(totalLeavePay),
    totalRegularPay: Math.round(totalRegularPay),
    incomeGap: Math.round(incomeGap),
    replacementRate: Math.round(replacementRate),
    stateBenefitRate: Math.round(stateBenefitRate * 100),
    recommendations: [
      incomeGap > 0 
        ? `Consider saving $${Math.round(incomeGap)} to cover your income gap`
        : 'Your benefits should cover your regular income during leave',
      'Apply for state benefits 2-4 weeks before your leave starts',
      'Check if your employer requires coordination with state benefits',
      'Consider the tax implications of maternity benefits in your planning'
    ]
  };
};
