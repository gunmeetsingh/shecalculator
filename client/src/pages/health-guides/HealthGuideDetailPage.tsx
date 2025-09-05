import { useRoute } from "wouter";
import HealthGuideDetail from "@/components/health-guides/HealthGuideDetail";
import NotFound from "@/pages/not-found";

// Import all health guides
import { 
  understandingBMIGuide,
  menstrualCycleTrackingGuide,
  pregnancyPlanningGuide,
  nutritionForWomenGuide,
  bodyCompositionGuide,
  financialWellnessGuide
} from "@/content/health-guides";

// Create a guides map for easy lookup
const guides = {
  "understanding-bmi": understandingBMIGuide,
  "menstrual-cycle-tracking": menstrualCycleTrackingGuide,
  "pregnancy-planning": pregnancyPlanningGuide,
  "nutrition-for-women": nutritionForWomenGuide,
  "body-composition-vs-weight": bodyCompositionGuide,
  "financial-wellness-for-women": financialWellnessGuide,
};

export default function HealthGuideDetailPage() {
  const [match, params] = useRoute("/health-guides/:slug");
  
  if (!match || !params?.slug) {
    return <NotFound />;
  }

  const guide = guides[params.slug as keyof typeof guides];
  
  if (!guide) {
    return <NotFound />;
  }

  return <HealthGuideDetail guide={guide} />;
}