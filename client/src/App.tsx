import React from "react";
import { BrowserRouter as Router, Route, Switch } from "react-router-dom";

// Core pages
import Home from "./pages/Home";
import AllCalculators from "./pages/AllCalculators";
import Blog from "./pages/Blog";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";

// Calculator pages
import BMICalculator from "./calculators/HealthFitness/BMICalculator";
import BMRCalculator from "./calculators/HealthFitness/BMRCalculator";
import BodyFatCalculator from "./calculators/HealthFitness/BodyFatCalculator";
import IdealWeightCalculator from "./calculators/HealthFitness/IdealWeightCalculator";
import TDEECalculator from "./calculators/HealthFitness/TDEECalculator";

import MacroCalculator from "./calculators/nutrition-diet/MacroCalculator";

import CycleLengthCalculator from "./calculators/period-cycle/CycleLengthCalculator";
import PeriodTracker from "./calculators/period-cycle/PeriodTracker";
import PMSTracker from "./calculators/period-cycle/PMSTracker";
import SafeDaysCalculator from "./calculators/period-cycle/SafeDaysCalculator";

import ConceptionDateCalculator from "./calculators/pregnancy-fertility/ConceptionDateCalculator";
import DueDateCalculator from "./calculators/pregnancy-fertility/DueDateCalculator";
import KickCounter from "./calculators/pregnancy-fertility/KickCounter";
import OvulationCalculator from "./calculators/pregnancy-fertility/OvulationCalculator";
import PregnancyWeightGainCalculator from "./calculators/pregnancy-fertility/PregnancyWeightGainCalculator";

function App() {
  return (
    <Router>
      <Switch>
        {/* Main Routes */}
        <Route exact path="/" component={Home} />
        <Route path="/calculators" component={AllCalculators} />
        <Route path="/blog" component={Blog} />
        <Route path="/about" component={About} />
        <Route path="/contact" component={Contact} />
        <Route path="/privacy" component={Privacy} />
        <Route path="/terms" component={Terms} />

        {/* Calculator Routes */}
        <Route
          path="/calculators/healthfitness/bmi"
          component={BMICalculator}
        />
        <Route
          path="/calculators/healthfitness/bmr"
          component={BMRCalculator}
        />
        <Route
          path="/calculators/womenhealth/ovulation"
          component={OvulationCalculator}
        />
        <Route
          path="/calculators/womenhealth/duedate"
          component={DueDateCalculator}
        />
        <Route
          path="/calculators/womenhealth/period-tracker"
          component={PeriodTracker}
        />
      </Switch>
    </Router>
  );
}

export default App;
