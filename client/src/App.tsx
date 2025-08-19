import { Route, Switch } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/ThemeProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// Pages
import Home from "@/pages/Home";
import AllCalculators from "@/pages/AllCalculators";
import Blog from "@/pages/Blog";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import Privacy from "@/pages/Privacy";
import Terms from "@/pages/Terms";
import NotFound from "@/pages/not-found";

// Category Pages
import HealthFitness from "@/pages/categories/HealthFitness";
import PregnancyFertility from "@/pages/categories/PregnancyFertility";
import PeriodCycle from "@/pages/categories/PeriodCycle";
import NutritionDiet from "@/pages/categories/NutritionDiet";
import BeautyBody from "@/pages/categories/BeautyBody";
import Finance from "@/pages/categories/Finance";

// Calculator Pages
import BMICalculator from "@/pages/calculators/BMICalculator";
import BMRCalculator from "@/pages/calculators/BMRCalculator";
import BodyFatCalculator from "@/pages/calculators/BodyFatCalculator";
import IdealWeightCalculator from "@/pages/calculators/IdealWeightCalculator";
import TDEECalculator from "@/pages/calculators/TDEECalculator";
import OvulationCalculator from "@/pages/calculators/OvulationCalculator";
import DueDateCalculator from "@/pages/calculators/DueDateCalculator";
import ConceptionCalculator from "@/pages/calculators/ConceptionCalculator";
import PregnancyWeightGainCalculator from "@/pages/calculators/PregnancyWeightGainCalculator";
import KickCounterCalculator from "@/pages/calculators/KickCounterCalculator";
import PeriodTrackerCalculator from "@/pages/calculators/PeriodTrackerCalculator";
import CycleLengthCalculator from "@/pages/calculators/CycleLengthCalculator";
import SafeDaysCalculator from "@/pages/calculators/SafeDaysCalculator";
import PMSSymptomsCalculator from "@/pages/calculators/PMSSymptomsCalculator";
import MacroCalculator from "@/pages/calculators/MacroCalculator";
import CalorieCalculator from "@/pages/calculators/CalorieCalculator";
import WaterIntakeCalculator from "@/pages/calculators/WaterIntakeCalculator";
import IntermittentFastingCalculator from "@/pages/calculators/IntermittentFastingCalculator";
import WeightLossCalculator from "@/pages/calculators/WeightLossCalculator";
import HairGrowthCalculator from "@/pages/calculators/HairGrowthCalculator";
import NailGrowthCalculator from "@/pages/calculators/NailGrowthCalculator";
import WaistHipRatioCalculator from "@/pages/calculators/WaistHipRatioCalculator";
import BustSizeCalculator from "@/pages/calculators/BustSizeCalculator";
import MaternityLeavePayCalculator from "@/pages/calculators/MaternityLeavePayCalculator";
import ChildcareCostCalculator from "@/pages/calculators/ChildcareCostCalculator";
import EducationSavingsCalculator from "@/pages/calculators/EducationSavingsCalculator";
import WeddingBudgetCalculator from "@/pages/calculators/WeddingBudgetCalculator";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 1,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <div className="min-h-screen bg-background font-inter">
          <Header />
          <main>
            <Switch>
              <Route path="/" component={Home} />
              <Route path="/calculators" component={AllCalculators} />
              <Route path="/blog" component={Blog} />
              <Route path="/about" component={About} />
              <Route path="/contact" component={Contact} />
              <Route path="/privacy" component={Privacy} />
              <Route path="/terms" component={Terms} />
              
              {/* Category Routes */}
              <Route path="/category/health-fitness" component={HealthFitness} />
              <Route path="/category/pregnancy-fertility" component={PregnancyFertility} />
              <Route path="/category/period-cycle" component={PeriodCycle} />
              <Route path="/category/nutrition-diet" component={NutritionDiet} />
              <Route path="/category/beauty-body" component={BeautyBody} />
              <Route path="/category/finance" component={Finance} />
              
              {/* Calculator Routes */}
              <Route path="/calculator/bmi" component={BMICalculator} />
              <Route path="/calculator/bmr" component={BMRCalculator} />
              <Route path="/calculator/body-fat" component={BodyFatCalculator} />
              <Route path="/calculator/ideal-weight" component={IdealWeightCalculator} />
              <Route path="/calculator/tdee" component={TDEECalculator} />
              <Route path="/calculator/ovulation" component={OvulationCalculator} />
              <Route path="/calculator/due-date" component={DueDateCalculator} />
              <Route path="/calculator/conception-date" component={ConceptionCalculator} />
              <Route path="/calculator/pregnancy-weight-gain" component={PregnancyWeightGainCalculator} />
              <Route path="/calculator/kick-counter" component={KickCounterCalculator} />
              <Route path="/calculator/period-tracker" component={PeriodTrackerCalculator} />
              <Route path="/calculator/cycle-length" component={CycleLengthCalculator} />
              <Route path="/calculator/safe-days" component={SafeDaysCalculator} />
              <Route path="/calculator/pms-symptoms" component={PMSSymptomsCalculator} />
              <Route path="/calculator/macro" component={MacroCalculator} />
              <Route path="/calculator/calorie" component={CalorieCalculator} />
              <Route path="/calculator/water-intake" component={WaterIntakeCalculator} />
              <Route path="/calculator/intermittent-fasting" component={IntermittentFastingCalculator} />
              <Route path="/calculator/weight-loss" component={WeightLossCalculator} />
              <Route path="/calculator/hair-growth" component={HairGrowthCalculator} />
              <Route path="/calculator/nail-growth" component={NailGrowthCalculator} />
              <Route path="/calculator/waist-hip-ratio" component={WaistHipRatioCalculator} />
              <Route path="/calculator/bust-size" component={BustSizeCalculator} />
              <Route path="/calculator/maternity-leave-pay" component={MaternityLeavePayCalculator} />
              <Route path="/calculator/childcare-cost" component={ChildcareCostCalculator} />
              <Route path="/calculator/education-savings" component={EducationSavingsCalculator} />
              <Route path="/calculator/wedding-budget" component={WeddingBudgetCalculator} />
              
              <Route component={NotFound} />
            </Switch>
          </main>
          <Footer />
          <Toaster />
        </div>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
