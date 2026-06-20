import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Magnetic } from "@/components/motion/Magnetic";
import { TextReveal } from "@/components/motion/TextReveal";
import { NAV_LINKS, SITE } from "@/data/site";

export function Footer() {
  return (
    <footer className="relative mt-32 bg-ink text-cream">
      <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
        <TextReveal
          as="h2"
          text="If we all do something, together there is no problem we cannot solve."
          className="font-display text-4xl leading-[1.05] tracking-tight md:text-7xl"
        />

        <div className="mt-16 grid gap-12 border-t border-cream/15 pt-12 md:grid-cols-[1.2fr_1fr_1fr]">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.2em] text-cream/50">
              Get in touch
            </p>
            <a
              href={`mailto:${SITE.email}`}
              data-cursor="hover"
              className="block font-display text-3xl tracking-tight text-cream hover:text-ember"
            >
              {SITE.email}
            </a>
            <a
              href={`tel:${SITE.phone.replace(/\s/g, "")}`}
              data-cursor="hover"
              className="block text-lg text-cream/80 hover:text-cream"
            >
              {SITE.phone}
            </a>
          </div>

          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-cream/50">
              Explore
            </p>
            <ul className="mt-4 space-y-2">
              {NAV_LINKS.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="group inline-flex items-center gap-2 text-lg text-cream/80 hover:text-cream"
                  >
                    {l.label}
                    <ArrowUpRight
                      size={16}
                      className="-translate-y-0.5 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-cream/50">
              Follow
            </p>
            <ul className="mt-4 space-y-2">
              {SITE.socials.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="hover"
                    className="group inline-flex items-center gap-2 text-lg text-cream/80 hover:text-cream"
                  >
                    {s.label}
                    <ArrowUpRight
                      size={16}
                      className="-translate-y-0.5 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-cream/15 pt-8 text-sm text-cream/50 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.name}. UP Govt., 80G & 12A
            registered NGO.
          </p>
          <Magnetic strength={0.2}>
            <a
              href="#top"
              className="inline-flex items-center gap-2 text-cream hover:text-ember"
            >
              Back to top <ArrowUpRight size={14} />
            </a>
          </Magnetic>
        </div>
      </div>
    </footer>
  );
}
