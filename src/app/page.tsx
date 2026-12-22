import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { HomeAudiencePathways } from "@/components/HomeAudiencePathways";
import { HomeMetricsBand } from "@/components/HomeMetricsBand";
import { CorePillarsSection } from "@/components/CorePillarsSection";
import { HomeEcosystemPreview } from "@/components/HomeEcosystemPreview";
import { HomeDeliverablesPreview } from "@/components/HomeDeliverablesPreview";
import { HomeTechnicalDirection } from "@/components/HomeTechnicalDirection";
import { HomeLatestUpdates } from "@/components/HomeLatestUpdates";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <HomeAudiencePathways />
        <HomeMetricsBand />
        <CorePillarsSection />
        <HomeEcosystemPreview />
        <HomeDeliverablesPreview />
        <HomeTechnicalDirection />
        <HomeLatestUpdates />
      </main>
      <Footer />
    </div>
  );
}
