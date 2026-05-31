import { ComingSoonSection } from "@/components/sections/shared/coming-soon-section";
import { upcomingPagesContent } from "@/config/site";

export function PortfolioComingSoonSection() {
  const { title, description } = upcomingPagesContent.portfolio;
  return <ComingSoonSection title={title} description={description} />;
}
