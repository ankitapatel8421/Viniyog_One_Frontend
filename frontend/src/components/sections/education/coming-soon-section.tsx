import { ComingSoonSection } from "@/components/sections/shared/coming-soon-section";
import { upcomingPagesContent } from "@/config/site";

export function EducationComingSoonSection() {
  const { title, description } = upcomingPagesContent.education;
  return <ComingSoonSection title={title} description={description} />;
}
