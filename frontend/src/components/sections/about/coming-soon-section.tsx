import { ComingSoonSection } from "@/components/sections/shared/coming-soon-section";
import { upcomingPagesContent } from "@/config/site";

export function AboutComingSoonSection() {
  const { title, description } = upcomingPagesContent.about;
  return <ComingSoonSection title={title} description={description} />;
}
