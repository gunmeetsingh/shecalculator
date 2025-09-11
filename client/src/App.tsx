import { Route, Switch, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/ThemeProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// Pages
import Home from "@/pages/Home";
import AllCalculators from "@/pages/AllCalculators";
import NotFound from "@/pages/not-found";
import Blog from "@/pages/Blog";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import Privacy from "@/pages/Privacy";
import Terms from "@/pages/Terms";
import FAQ from "@/pages/FAQ";
import Support from "@/pages/Support";
import HealthGuides from "@/pages/HealthGuides";
import CookiePolicy from "@/pages/CookiePolicy";
import Disclaimer from "@/pages/Disclaimer";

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
import MacroCalculator from "@/pages/calculators/MacroCalculator";
import CalorieCalculator from "@/pages/calculators/CalorieCalculator";
import WaterIntakeCalculator from "@/pages/calculators/WaterIntakeCalculator";
import PeriodTracker from "@/pages/calculators/PeriodTracker";
import CycleLengthCalculator from "@/pages/calculators/CycleLengthCalculator";
import WaistHipRatioCalculator from "@/pages/calculators/WaistHipRatioCalculator";
import HairGrowthCalculator from "@/pages/calculators/HairGrowthCalculator";
import MaternityLeavePayCalculator from "@/pages/calculators/MaternityLeavePayCalculator";
import ChildcareCostCalculator from "@/pages/calculators/ChildcareCostCalculator";
import EducationSavingsCalculator from "@/pages/calculators/EducationSavingsCalculator";
import WeddingBudgetCalculator from "@/pages/calculators/WeddingBudgetCalculator";
import BlogPostPage from "@/pages/blog/BlogPostPage";
import HealthGuideDetailPage from "@/pages/health-guides/HealthGuideDetailPage";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 0,
    },
  },
});

// ScrollToTop component to handle route change scrolling
function ScrollToTop() {
  const [location] = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);
  
  return null;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="light" storageKey="shecalculator-theme">
        <div className="min-h-screen bg-background font-sans antialiased">
          <ScrollToTop />
          <Header />
          <main>
            <Switch>
              <Route path="/" component={Home} />
              <Route path="/calculators" component={AllCalculators} />
              <Route path="/blog" component={Blog} />
              <Route path="/blog/:slug" component={BlogPostPage} />
              <Route path="/about" component={About} />
              <Route path="/contact" component={Contact} />
              <Route path="/privacy" component={Privacy} />
              <Route path="/terms" component={Terms} />
              <Route path="/faq" component={FAQ} />
              <Route path="/support" component={Support} />
              <Route path="/health-guides" component={HealthGuides} />
              <Route path="/health-guides/:slug" component={HealthGuideDetailPage} />
              <Route path="/cookie-policy" component={CookiePolicy} />
              <Route path="/disclaimer" component={Disclaimer} />
              
              {/* Category Pages */}
              <Route path="/categories/health-fitness" component={HealthFitness} />
              <Route path="/categories/pregnancy-fertility" component={PregnancyFertility} />
              <Route path="/categories/period-cycle" component={PeriodCycle} />
              <Route path="/categories/nutrition-diet" component={NutritionDiet} />
              <Route path="/categories/beauty-body" component={BeautyBody} />
              <Route path="/categories/finance" component={Finance} />
              
              {/* Calculator Pages */}
              <Route path="/calculators/bmi" component={BMICalculator} />
              <Route path="/calculators/bmr" component={BMRCalculator} />
              <Route path="/calculators/body-fat" component={BodyFatCalculator} />
              <Route path="/calculators/ideal-weight" component={IdealWeightCalculator} />
              <Route path="/calculators/tdee" component={TDEECalculator} />
              <Route path="/calculators/ovulation" component={OvulationCalculator} />
              <Route path="/calculators/due-date" component={DueDateCalculator} />
              <Route path="/calculators/conception" component={ConceptionCalculator} />
              <Route path="/calculators/pregnancy-weight-gain" component={PregnancyWeightGainCalculator} />
              <Route path="/calculators/macro" component={MacroCalculator} />
              <Route path="/calculators/calorie" component={CalorieCalculator} />
              <Route path="/calculators/water-intake" component={WaterIntakeCalculator} />
              <Route path="/calculators/period-tracker" component={PeriodTracker} />
              <Route path="/calculators/cycle-length" component={CycleLengthCalculator} />
              <Route path="/calculators/waist-hip-ratio" component={WaistHipRatioCalculator} />
              <Route path="/calculators/hair-growth" component={HairGrowthCalculator} />
              <Route path="/calculators/maternity-leave-pay" component={MaternityLeavePayCalculator} />
              <Route path="/calculators/childcare-cost" component={ChildcareCostCalculator} />
              <Route path="/calculators/education-savings" component={EducationSavingsCalculator} />
              <Route path="/calculators/wedding-budget" component={WeddingBudgetCalculator} />
              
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
