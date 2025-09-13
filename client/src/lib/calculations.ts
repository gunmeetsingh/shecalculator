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

// State Benefits Database - Phase 2 Implementation
interface StateBenefitProgram {
  name: string;
  benefitRate: number;
  maxWeeklyBenefit: number;
  maxWeeks: number;
  waitingPeriod: number;
  eligibilityRequirements: {
    minimumEarnings: number;
    minimumWorkWeeks: number;
    contributionRequired: boolean;
  };
  programs: {
    disability?: {
      rate: number;
      maxWeekly: number;
      maxWeeks: number;
    };
    familyLeave?: {
      rate: number;
      maxWeekly: number;
      maxWeeks: number;
    };
  };
}

const STATE_BENEFITS: Record<string, StateBenefitProgram> = {
  california: {
    name: "California",
    benefitRate: 0.60,
    maxWeeklyBenefit: 1540,
    maxWeeks: 52,
    waitingPeriod: 7,
    eligibilityRequirements: {
      minimumEarnings: 300,
      minimumWorkWeeks: 5,
      contributionRequired: true
    },
    programs: {
      disability: { rate: 0.60, maxWeekly: 1540, maxWeeks: 52 },
      familyLeave: { rate: 0.60, maxWeekly: 1540, maxWeeks: 8 }
    }
  },
  "new york": {
    name: "New York",
    benefitRate: 0.67,
    maxWeeklyBenefit: 1131,
    maxWeeks: 12,
    waitingPeriod: 0,
    eligibilityRequirements: {
      minimumEarnings: 2600,
      minimumWorkWeeks: 26,
      contributionRequired: true
    },
    programs: {
      familyLeave: { rate: 0.67, maxWeekly: 1131, maxWeeks: 12 }
    }
  },
  "new jersey": {
    name: "New Jersey",
    benefitRate: 0.85,
    maxWeeklyBenefit: 1013,
    maxWeeks: 12,
    waitingPeriod: 0,
    eligibilityRequirements: {
      minimumEarnings: 220,
      minimumWorkWeeks: 20,
      contributionRequired: true
    },
    programs: {
      disability: { rate: 0.66, maxWeekly: 903, maxWeeks: 26 },
      familyLeave: { rate: 0.85, maxWeekly: 1013, maxWeeks: 12 }
    }
  },
  "rhode island": {
    name: "Rhode Island",
    benefitRate: 0.60,
    maxWeeklyBenefit: 978,
    maxWeeks: 30,
    waitingPeriod: 7,
    eligibilityRequirements: {
      minimumEarnings: 11520,
      minimumWorkWeeks: 20,
      contributionRequired: true
    },
    programs: {
      disability: { rate: 0.60, maxWeekly: 978, maxWeeks: 30 },
      familyLeave: { rate: 0.60, maxWeekly: 978, maxWeeks: 5 }
    }
  },
  massachusetts: {
    name: "Massachusetts",
    benefitRate: 0.50,
    maxWeeklyBenefit: 1084,
    maxWeeks: 12,
    waitingPeriod: 7,
    eligibilityRequirements: {
      minimumEarnings: 5100,
      minimumWorkWeeks: 30,
      contributionRequired: true
    },
    programs: {
      familyLeave: { rate: 0.50, maxWeekly: 1084, maxWeeks: 12 }
    }
  },
  connecticut: {
    name: "Connecticut",
    benefitRate: 0.95,
    maxWeeklyBenefit: 900,
    maxWeeks: 12,
    waitingPeriod: 0,
    eligibilityRequirements: {
      minimumEarnings: 2325,
      minimumWorkWeeks: 15,
      contributionRequired: true
    },
    programs: {
      familyLeave: { rate: 0.95, maxWeekly: 900, maxWeeks: 12 }
    }
  },
  maryland: {
    name: "Maryland",
    benefitRate: 0.90,
    maxWeeklyBenefit: 1000,
    maxWeeks: 12,
    waitingPeriod: 0,
    eligibilityRequirements: {
      minimumEarnings: 900,
      minimumWorkWeeks: 20,
      contributionRequired: true
    },
    programs: {
      familyLeave: { rate: 0.90, maxWeekly: 1000, maxWeeks: 12 }
    }
  },
  oregon: {
    name: "Oregon",
    benefitRate: 1.00,
    maxWeeklyBenefit: 1544,
    maxWeeks: 12,
    waitingPeriod: 7,
    eligibilityRequirements: {
      minimumEarnings: 1000,
      minimumWorkWeeks: 20,
      contributionRequired: true
    },
    programs: {
      familyLeave: { rate: 1.00, maxWeekly: 1544, maxWeeks: 12 }
    }
  },
  washington: {
    name: "Washington",
    benefitRate: 0.90,
    maxWeeklyBenefit: 1327,
    maxWeeks: 16,
    waitingPeriod: 7,
    eligibilityRequirements: {
      minimumEarnings: 1000,
      minimumWorkWeeks: 12,
      contributionRequired: true
    },
    programs: {
      familyLeave: { rate: 0.90, maxWeekly: 1327, maxWeeks: 12 }
    }
  }
};

export const calculateMaternityLeavePay = (
  annualSalary: number, 
  leaveWeeks: number, 
  employmentState: string, 
  hasEmployerBenefits: boolean,
  employerPayPercentage: number = 0
) => {
  const weeklySalary = annualSalary / 52;
  const stateKey = employmentState.toLowerCase();
  const stateProgram = STATE_BENEFITS[stateKey];
  
  let stateWeeklyBenefit = 0;
  let stateBenefitRate = 0;
  let maxWeeklyBenefit = 0;
  let eligibilityIssues: string[] = [];
  let isEligible = true;
  let programDetails: string[] = [];
  
  if (stateProgram) {
    const { eligibilityRequirements, programs } = stateProgram;
    
    // Check eligibility requirements
    if (annualSalary < eligibilityRequirements.minimumEarnings) {
      eligibilityIssues.push(`Minimum annual earnings: $${eligibilityRequirements.minimumEarnings.toLocaleString()}`);
      isEligible = false;
    }
    
    if (eligibilityRequirements.contributionRequired) {
      programDetails.push("State payroll tax contributions required");
    }
    
    if (isEligible) {
      // Calculate benefits based on available programs with proper week caps
      let totalStateBenefits = 0;
      let coveredWeeks = 0;
      
      if (programs.disability) {
        const maxDisabilityWeeks = Math.min(leaveWeeks, programs.disability.maxWeeks);
        const weeklyDisabilityBenefit = Math.min(weeklySalary * programs.disability.rate, programs.disability.maxWeekly);
        totalStateBenefits += weeklyDisabilityBenefit * maxDisabilityWeeks;
        coveredWeeks = Math.max(coveredWeeks, maxDisabilityWeeks);
        programDetails.push(`Disability Insurance: ${Math.round(programs.disability.rate * 100)}% of wages, up to ${maxDisabilityWeeks} weeks`);
      }
      
      if (programs.familyLeave) {
        const maxFamilyWeeks = Math.min(leaveWeeks, programs.familyLeave.maxWeeks);
        const weeklyFamilyBenefit = Math.min(weeklySalary * programs.familyLeave.rate, programs.familyLeave.maxWeekly);
        // For states with both programs, family leave typically follows disability
        const familyStartWeek = programs.disability ? Math.min(leaveWeeks, programs.disability.maxWeeks) : 0;
        const actualFamilyWeeks = Math.min(maxFamilyWeeks, Math.max(0, leaveWeeks - familyStartWeek));
        totalStateBenefits += weeklyFamilyBenefit * actualFamilyWeeks;
        coveredWeeks = Math.max(coveredWeeks, familyStartWeek + actualFamilyWeeks);
        programDetails.push(`Paid Family Leave: ${Math.round(programs.familyLeave.rate * 100)}% of wages, up to ${actualFamilyWeeks} weeks`);
      }
      
      // Calculate effective weekly state benefit (for display purposes)
      const effectiveStateWeeks = Math.min(leaveWeeks, coveredWeeks || stateProgram.maxWeeks);
      stateWeeklyBenefit = effectiveStateWeeks > 0 ? totalStateBenefits / effectiveStateWeeks : 0;
      stateBenefitRate = stateProgram.benefitRate;
      maxWeeklyBenefit = stateProgram.maxWeeklyBenefit;
    }
  } else {
    // No state program available
    programDetails.push("FMLA provides job protection but no paid benefits");
    eligibilityIssues.push("No state paid family leave program available");
  }
  
  // Calculate employer benefits for all leave weeks
  const employerWeeklyBenefit = hasEmployerBenefits 
    ? (weeklySalary * employerPayPercentage / 100)
    : 0;
  const totalEmployerBenefits = employerWeeklyBenefit * leaveWeeks;
  
  // Calculate total benefits using corrected state benefits
  let totalStateBenefits = 0;
  if (stateProgram && isEligible) {
    // Recalculate total state benefits with proper caps
    if (stateProgram.programs.disability) {
      const disabilityWeeks = Math.min(leaveWeeks, stateProgram.programs.disability.maxWeeks);
      const weeklyDisabilityBenefit = Math.min(weeklySalary * stateProgram.programs.disability.rate, stateProgram.programs.disability.maxWeekly);
      totalStateBenefits += weeklyDisabilityBenefit * disabilityWeeks;
    }
    
    if (stateProgram.programs.familyLeave) {
      const familyStartWeek = stateProgram.programs.disability ? Math.min(leaveWeeks, stateProgram.programs.disability.maxWeeks) : 0;
      const familyWeeks = Math.min(stateProgram.programs.familyLeave.maxWeeks, Math.max(0, leaveWeeks - familyStartWeek));
      const weeklyFamilyBenefit = Math.min(weeklySalary * stateProgram.programs.familyLeave.rate, stateProgram.programs.familyLeave.maxWeekly);
      totalStateBenefits += weeklyFamilyBenefit * familyWeeks;
    }
  }
  
  const totalLeavePay = totalStateBenefits + totalEmployerBenefits;
  const totalRegularPay = weeklySalary * leaveWeeks;
  const incomeGap = totalRegularPay - totalLeavePay;
  const replacementRate = totalLeavePay / totalRegularPay * 100;
  
  // Update weekly benefit for display (average across leave weeks)
  const totalWeeklyBenefit = leaveWeeks > 0 ? totalLeavePay / leaveWeeks : 0;
  
  // Generate recommendations based on state and situation
  const recommendations = [
    incomeGap > 0 
      ? `Consider saving $${Math.round(incomeGap)} to cover your income gap`
      : 'Your benefits should cover most of your regular income during leave',
    stateProgram 
      ? `Apply for ${stateProgram.name} benefits ${stateProgram.waitingPeriod > 0 ? stateProgram.waitingPeriod + 1 : 2}-4 weeks before your leave starts`
      : 'Check if your employer offers voluntary short-term disability insurance',
    hasEmployerBenefits 
      ? 'Verify how employer benefits coordinate with state programs'
      : 'Ask your employer about available maternity leave benefits',
    stateProgram?.programs.disability && stateProgram?.programs.familyLeave
      ? 'You may be eligible for both disability and family leave benefits'
      : 'Consider the tax implications of maternity benefits in your planning'
  ];
  
  // Phase 3: Advanced Financial Planning Features
  // Tax impact calculations (benefits are generally taxable)
  const stateTaxRate = 0.05; // Average state tax rate
  const federalTaxRate = 0.12; // Typical tax bracket for middle income
  const totalTaxRate = stateTaxRate + federalTaxRate;
  
  const taxOnBenefits = totalLeavePay * totalTaxRate;
  const afterTaxBenefits = totalLeavePay - taxOnBenefits;
  const afterTaxIncomeGap = totalRegularPay - afterTaxBenefits;
  
  // Savings recommendations with timeline
  const monthsBeforeLeave = 6; // Recommended savings period
  const monthlySavingsNeeded = afterTaxIncomeGap > 0 ? afterTaxIncomeGap / monthsBeforeLeave : 0;
  
  // Emergency fund recommendation (3-6 months expenses)
  const monthlyExpenses = weeklySalary * 4 * 0.7; // Assume 70% of income for expenses
  const emergencyFundNeeded = monthlyExpenses * 3;
  
  // Return to work planning
  const childcareWeeklyCost = 350; // Average weekly childcare cost
  const postLeaveMonthlyImpact = childcareWeeklyCost * 4.33; // Weeks to month conversion
  
  // Phase 3: Multi-scenario comparison data with corrected calculations
  const scenarios = [6, 8, 12, 16].map(weeks => {
    // Calculate scenario benefits with proper state program caps
    let scenarioStateBenefits = 0;
    if (stateProgram && isEligible) {
      if (stateProgram.programs.disability) {
        const disabilityWeeks = Math.min(weeks, stateProgram.programs.disability.maxWeeks);
        const weeklyDisabilityBenefit = Math.min(weeklySalary * stateProgram.programs.disability.rate, stateProgram.programs.disability.maxWeekly);
        scenarioStateBenefits += weeklyDisabilityBenefit * disabilityWeeks;
      }
      
      if (stateProgram.programs.familyLeave) {
        const familyStartWeek = stateProgram.programs.disability ? Math.min(weeks, stateProgram.programs.disability.maxWeeks) : 0;
        const familyWeeks = Math.min(stateProgram.programs.familyLeave.maxWeeks, Math.max(0, weeks - familyStartWeek));
        const weeklyFamilyBenefit = Math.min(weeklySalary * stateProgram.programs.familyLeave.rate, stateProgram.programs.familyLeave.maxWeekly);
        scenarioStateBenefits += weeklyFamilyBenefit * familyWeeks;
      }
    }
    
    const scenarioEmployerBenefits = employerWeeklyBenefit * weeks;
    const scenarioTotalBenefits = scenarioStateBenefits + scenarioEmployerBenefits;
    const scenarioRegularPay = weeklySalary * weeks;
    const scenarioGap = scenarioRegularPay - scenarioTotalBenefits;
    const scenarioTax = scenarioTotalBenefits * totalTaxRate;
    const scenarioAfterTaxGap = scenarioRegularPay - (scenarioTotalBenefits - scenarioTax);
    
    return {
      weeks,
      totalBenefits: Math.round(scenarioTotalBenefits),
      totalRegularPay: Math.round(scenarioRegularPay),
      incomeGap: Math.round(scenarioGap),
      afterTaxGap: Math.round(scenarioAfterTaxGap),
      replacementRate: Math.round((scenarioTotalBenefits / scenarioRegularPay) * 100),
      monthlySavingsRequired: Math.round(scenarioAfterTaxGap > 0 ? scenarioAfterTaxGap / 6 : 0)
    };
  });
  
  // Financial planning phases
  const planningPhases = {
    preLeave: {
      timeline: "6 months before leave",
      tasks: [
        "Start saving for income gap",
        "Review and optimize health insurance options",
        "Research state benefit application process",
        "Create leave budget and expense plan",
        "Build emergency fund if not already established"
      ],
      financialGoals: {
        savingsTarget: Math.round(monthlySavingsNeeded),
        emergencyFund: Math.round(emergencyFundNeeded),
        totalPreparation: Math.round(monthlySavingsNeeded + emergencyFundNeeded)
      }
    },
    duringLeave: {
      timeline: "During maternity leave",
      tasks: [
        "Apply for state benefits on time",
        "Coordinate employer and state benefits",
        "Monitor benefit payments and resolve issues",
        "Track expenses and stick to leave budget",
        "Prepare for return-to-work transition"
      ],
      financialGoals: {
        weeklyBudget: Math.round(totalWeeklyBenefit),
        monthlyBudget: Math.round(totalWeeklyBenefit * 4.33),
        totalLeaveIncome: Math.round(totalLeavePay)
      }
    },
    postLeave: {
      timeline: "Returning to work",
      tasks: [
        "Research childcare options and costs",
        "Adjust budget for new family expenses",
        "Review and update financial goals",
        "Consider flexible work arrangements",
        "Plan for future family financial needs"
      ],
      financialGoals: {
        childcareBudget: Math.round(postLeaveMonthlyImpact),
        adjustedMonthlyBudget: Math.round((weeklySalary * 4.33) - postLeaveMonthlyImpact),
        netIncomeChange: Math.round((weeklySalary * 4.33) - postLeaveMonthlyImpact - (weeklySalary * 4.33))
      }
    }
  };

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
    isEligible,
    eligibilityIssues,
    programDetails,
    stateName: stateProgram?.name || "Other State",
    waitingPeriod: stateProgram?.waitingPeriod || 0,
    maxStateBenefitWeeks: stateProgram?.maxWeeks || 0,
    leaveWeeks, // Include actual leave weeks for export functions
    recommendations,
    // Phase 3: Advanced Financial Planning Data
    taxImpact: {
      estimatedTaxes: Math.round(taxOnBenefits),
      afterTaxBenefits: Math.round(afterTaxBenefits),
      afterTaxGap: Math.round(afterTaxIncomeGap),
      taxRate: Math.round(totalTaxRate * 100)
    },
    savingsPlanning: {
      monthsToSave: monthsBeforeLeave,
      monthlySavingsNeeded: Math.round(monthlySavingsNeeded),
      emergencyFundNeeded: Math.round(emergencyFundNeeded),
      totalSavingsGoal: Math.round(monthlySavingsNeeded * monthsBeforeLeave + emergencyFundNeeded)
    },
    scenarios,
    planningPhases,
    returnToWork: {
      estimatedChildcareCost: Math.round(postLeaveMonthlyImpact),
      netIncomeAfterChildcare: Math.round((weeklySalary * 4.33) - postLeaveMonthlyImpact),
      budgetAdjustmentNeeded: Math.round(postLeaveMonthlyImpact)
    }
  };
};
