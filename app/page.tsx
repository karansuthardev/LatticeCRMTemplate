import HeroSection from "./heroSection";
import FeaturesSection from "./featuresSection";
import TestimonialSection from "./testimonialSection";
import PipelineSection from "./pipelineSection";
import MetricsSection from "./metricsSection";
import RecentActivitySection from "./recentActivitySection";
import CtaSection from "./ctaSection";

export default function Home() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden font-sans">
      <main className="mx-auto flex h-full w-full max-w-7xl flex-col items-center gap-24 border-x border-zinc-200 bg-zinc-100 sm:gap-32 lg:gap-40">
        <HeroSection />
        <FeaturesSection />
        <PipelineSection />
        <MetricsSection />
        <TestimonialSection />
        <RecentActivitySection />
        <CtaSection />
      </main>
    </div>
  );
}
