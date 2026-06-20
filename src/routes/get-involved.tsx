import { createFileRoute } from "@tanstack/react-router";
import { TextReveal } from "@/components/motion/TextReveal";
import { FadeIn } from "@/components/motion/FadeIn";
import { Magnetic } from "@/components/motion/Magnetic";
import { ArrowUpRight, HandHeart, Users, Briefcase } from "lucide-react";

export const Route = createFileRoute("/get-involved")({
  head: () => ({
    meta: [
      { title: "Get Involved — NayePankh Foundation" },
      {
        name: "description",
        content:
          "Three ways to join the NayePankh family — volunteer your time, partner with us, or intern with one of India's largest student-led NGOs.",
      },
      { property: "og:title", content: "Get Involved — NayePankh Foundation" },
      {
        property: "og:description",
        content: "Volunteer, partner, or intern with NayePankh Foundation.",
      },
      { property: "og:url", content: "/get-involved" },
    ],
    links: [{ rel: "canonical", href: "/get-involved" }],
  }),
  component: GetInvolvedPage,
});

interface Path {
  icon: typeof HandHeart;
  title: string;
  copy: string;
  cta: string;
}

const PATHS: ReadonlyArray<Path> = [
  {
    icon: HandHeart,
    title: "Volunteer",
    copy:
      "Join a weekend drive, cook with us before sunrise, or sit beside a child learning their alphabet. The smallest hour counts.",
    cta: "Become a volunteer",
  },
  {
    icon: Users,
    title: "Partner",
    copy:
      "Schools, colleges, brands and small businesses — partner with us on awareness drives, collection points or CSR programmes.",
    cta: "Start a partnership",
  },
  {
    icon: Briefcase,
    title: "Intern",
    copy:
      "Students, designers, writers, developers — apply for an internship and put your skill into something that ripples beyond a resume.",
    cta: "Apply for an internship",
  },
];

function GetInvolvedPage() {
  return (
    <section className="bg-cream pb-32 pt-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <p className="mb-6 text-xs uppercase tracking-[0.3em] text-ember">
          Get involved
        </p>
        <TextReveal
          as="h1"
          text="Money. Skill. Or your time — there's a place for you."
          className="max-w-5xl font-display text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.95] tracking-tight text-ink"
        />
        <p className="mt-8 max-w-2xl text-lg text-ink/70">
          We are passionate about education, health and crisis response. If
          you are too, we have a seat with your name on it.
        </p>

        <div className="mt-24 grid gap-6 md:grid-cols-3">
          {PATHS.map((p, i) => {
            const Icon = p.icon;
            return (
              <FadeIn key={p.title} delay={i * 0.08}>
                <article className="group flex h-full flex-col rounded-md border border-ink/15 bg-cream p-8 transition-colors duration-500 ease-expo hover:border-ink hover:bg-ink hover:text-cream">
                  <Icon
                    size={36}
                    className="text-ember transition-colors duration-500 ease-expo group-hover:text-ember"
                  />
                  <h2 className="mt-8 font-display text-4xl leading-tight">
                    {p.title}
                  </h2>
                  <p className="mt-4 text-base text-ink/70 transition-colors duration-500 ease-expo group-hover:text-cream/75">
                    {p.copy}
                  </p>
                  <div className="mt-10">
                    <Magnetic strength={0.25}>
                      <a
                        href="mailto:contact@nayepankh.com"
                        className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.18em]"
                        data-cursor="hover"
                      >
                        {p.cta}
                        <ArrowUpRight size={16} />
                      </a>
                    </Magnetic>
                  </div>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
