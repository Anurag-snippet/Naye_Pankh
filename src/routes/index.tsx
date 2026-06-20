import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/sections/Hero";
import { MissionStrip } from "@/components/sections/MissionStrip";
import { ImpactStats } from "@/components/sections/ImpactStats";
import { InitiativesPreview } from "@/components/sections/InitiativesPreview";
import { TestimonialMarquee } from "@/components/sections/TestimonialMarquee";
import { CTABand } from "@/components/sections/CTABand";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NayePankh Foundation — Giving wings to those who dare to dream" },
      {
        name: "description",
        content:
          "A student-led NGO providing food, education, healthcare and dignity to underprivileged communities across India. Join 2 lakh+ stories of change.",
      },
      { property: "og:title", content: "NayePankh Foundation" },
      {
        property: "og:description",
        content:
          "A student-led NGO uplifting underprivileged communities across India.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Hero />
      <MissionStrip />
      <ImpactStats />
      <InitiativesPreview />
      <TestimonialMarquee />
      <CTABand />
    </>
  );
}
