import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Magnetic } from "@/components/motion/Magnetic";
import { TextReveal } from "@/components/motion/TextReveal";

export function CTABand() {
  return (
    <section className="bg-cream py-28 md:py-40">
      <div className="mx-auto max-w-[1400px] px-6 text-center md:px-10">
        <p className="mb-6 text-xs uppercase tracking-[0.3em] text-ember">
          Join us
        </p>
        <TextReveal
          as="h2"
          text="Money. Skill. Or just a Sunday morning."
          className="mx-auto max-w-4xl font-display text-4xl leading-[1.05] tracking-tight text-ink md:text-7xl"
        />
        <p className="mx-auto mt-8 max-w-2xl text-lg text-ink/70">
          We don't ask for much — only what you can give. Every contribution
          changes a life.
        </p>
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <Magnetic strength={0.4}>
            <Link
              to="/donate"
              className="group inline-flex items-center gap-3 rounded-full bg-ember px-7 py-4 text-sm font-medium uppercase tracking-[0.18em] text-cream"
              data-cursor="hover"
            >
              Donate
              <ArrowUpRight
                size={16}
                className="transition-transform duration-500 ease-expo group-hover:rotate-45"
              />
            </Link>
          </Magnetic>
          <Magnetic strength={0.3}>
            <Link
              to="/get-involved"
              className="group inline-flex items-center gap-3 rounded-full border border-ink px-7 py-4 text-sm font-medium uppercase tracking-[0.18em] text-ink hover:bg-ink hover:text-cream"
              data-cursor="hover"
            >
              Volunteer
              <ArrowUpRight size={16} />
            </Link>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
