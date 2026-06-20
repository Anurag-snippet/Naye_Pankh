import { createFileRoute } from "@tanstack/react-router";
import { TextReveal } from "@/components/motion/TextReveal";
import { InitiativeGrid } from "@/components/initiatives/InitiativeGrid";

export const Route = createFileRoute("/initiatives")({
  head: () => ({
    meta: [
      { title: "Initiatives — NayePankh Foundation" },
      {
        name: "description",
        content:
          "Education, food, women's health, clothing, stray care and disaster relief — the programmes through which NayePankh shows up for India every day.",
      },
      { property: "og:title", content: "Initiatives — NayePankh Foundation" },
      {
        property: "og:description",
        content:
          "Explore the six programmes through which NayePankh serves communities across India.",
      },
      { property: "og:url", content: "/initiatives" },
    ],
    links: [{ rel: "canonical", href: "/initiatives" }],
  }),
  component: InitiativesPage,
});

function InitiativesPage() {
  return (
    <section className="bg-cream pb-32 pt-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <p className="mb-6 text-xs uppercase tracking-[0.3em] text-ember">
          Our work
        </p>
        <TextReveal
          as="h1"
          text="Initiatives that travel with us."
          className="max-w-5xl font-display text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.95] tracking-tight text-ink"
        />
        <p className="mt-8 max-w-2xl text-lg text-ink/70">
          Six programmes, run year-round across Kanpur, Ghaziabad and beyond.
          Filter to see the work closest to your heart.
        </p>

        <div className="mt-20">
          <InitiativeGrid />
        </div>
      </div>
    </section>
  );
}
