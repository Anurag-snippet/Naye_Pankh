import { createFileRoute } from "@tanstack/react-router";
import { TextReveal } from "@/components/motion/TextReveal";
import { FadeIn } from "@/components/motion/FadeIn";
import teamImg from "@/assets/about-team.jpg";
import { SITE } from "@/data/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — NayePankh Foundation" },
      {
        name: "description",
        content:
          "How a group of high-schoolers became one of India's largest student-led NGOs. The NayePankh story, mission and values.",
      },
      { property: "og:title", content: "About — NayePankh Foundation" },
      {
        property: "og:description",
        content:
          "From a handful of students in 2020 to a movement uplifting India — the NayePankh story.",
      },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <article className="bg-cream pb-32 pt-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <p className="mb-6 text-xs uppercase tracking-[0.3em] text-ember">
          About
        </p>
        <TextReveal
          as="h1"
          text="Born in a pandemic. Built by the youth."
          className="max-w-5xl font-display text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.95] tracking-tight text-ink"
        />

        <div className="mt-24 grid gap-16 md:grid-cols-[1fr_1.2fr] md:gap-24">
          <FadeIn>
            <div className="sticky top-32">
              <p className="text-xs uppercase tracking-[0.3em] text-ink/50">
                How it started
              </p>
              <p className="mt-3 font-display text-3xl leading-tight text-ink">
                2020 — a year the world was striving to survive Covid-19.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="space-y-6 text-lg leading-relaxed text-ink/80">
              <p>
                During those dire times we felt an urge to make an impact with
                whatever we had — and we tried. We tried to uplift the
                underprivileged, help the needy with whatever resources and
                material we could arrange. It was tough, but we didn't lose
                hope.
              </p>
              <p>
                On 28th March 2021 we officially landed on the ground to serve
                our duties as the youth of the most rapidly progressing nation,
                because the main hope of a nation lies in the arms of its
                youth.
              </p>
              <p>
                What began as a bunch of high-schoolers is now a team of
                hundreds — from different cities, different walks of life, all
                pulling in the same direction.
              </p>
            </div>
          </FadeIn>
        </div>
      </div>

      <FadeIn>
        <figure className="my-24 overflow-hidden">
          <img
            src={teamImg}
            alt="NayePankh Foundation team portrait"
            loading="lazy"
            width={1600}
            height={1100}
            className="h-[60vh] w-full object-cover md:h-[80vh]"
          />
        </figure>
      </FadeIn>

      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid gap-16 md:grid-cols-[0.5fr_1fr]">
          <FadeIn>
            <p className="text-xs uppercase tracking-[0.3em] text-ink/50">
              What is NayePankh?
            </p>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="space-y-6 text-lg leading-relaxed text-ink/80">
              <p>
                NayePankh — literally, "new wings". Wings given to uplift the
                underprivileged sections of our society. We provide food,
                sanitary napkins, clothing, and education to communities that
                are often invisible to those in power.
              </p>
              <p>
                Most young women feel humiliated in public during their
                menstrual cycle; we run awareness campaigns and distribute
                napkins to change that. In our endeavour to fight hunger, we
                distribute meals to the underprivileged and to stray animals.
                We collect clothes for the families who need them.
              </p>
              <p>
                Today we are a UP Govt., 80G & 12A registered NGO — so every
                donation gets you a 50% tax relief. To date, we have stood
                beside more than two lakh people. Still, our goal isn't
                complete — so we keep going.
              </p>
              <blockquote className="border-l-2 border-ember pl-6 font-display text-2xl italic text-ink md:text-3xl">
                "Badalte Bharat ki Nayi Tasveer."
              </blockquote>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.2}>
          <div className="mt-24 border-t border-ink/15 pt-8 text-sm uppercase tracking-[0.2em] text-ink/60">
            {SITE.founder} — {SITE.founderRole}
          </div>
        </FadeIn>
      </div>
    </article>
  );
}
