import { ComingSoonSection } from "@/components/sections/shared/coming-soon-section";
import { upcomingPagesContent } from "@/config/site";

export function DownloadComingSoonSection() {
  const { title, description } = upcomingPagesContent.download;
  return <ComingSoonSection title={title} description={description} />;
}
