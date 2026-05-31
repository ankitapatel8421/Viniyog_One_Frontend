import { ComingSoonSection } from "@/components/sections/shared/coming-soon-section";
import { upcomingPagesContent } from "@/config/site";

export function CareerComingSoonSection() {
  const { title, description } = upcomingPagesContent.career;
  return <ComingSoonSection title={title} description={description} />;
}
