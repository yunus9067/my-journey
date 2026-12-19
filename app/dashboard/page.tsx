import { LearningDesk } from "@/components/dashboard/learning-desk";
import { WelcomeTransition } from "@/components/WelcomeTransition";

export default function DashboardPage() {
  return <WelcomeTransition><LearningDesk /></WelcomeTransition>;
}
