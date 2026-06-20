import { createFileRoute } from "@tanstack/react-router";
import { TextReveal } from "@/components/motion/TextReveal";
import { FadeIn } from "@/components/motion/FadeIn";
import { Magnetic } from "@/components/motion/Magnetic";
import { ArrowUpRight, Mail, Phone, MapPin } from "lucide-react";
import { SITE } from "@/data/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — NayePankh Foundation" },
      {
        name: "description",
        content:
          "Reach out to NayePankh Foundation — Kanpur, Uttar Pradesh. We're listening to volunteers, partners, donors and friends.",
      },
      { property: "og:title", content: "Contact — NayePankh Foundation" },
      {
        property: "og:description",
        content: "Get in touch with NayePankh Foundation.",
      },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <section className="bg-cream pb-32 pt-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <p className="mb-6 text-xs uppercase tracking-[0.3em] text-ember">
          Contact
        </p>
        <TextReveal
          as="h1"
          text="Say hello. We're listening."
          className="max-w-5xl font-display text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.95] tracking-tight text-ink"
        />

        <div className="mt-20 grid gap-16 lg:grid-cols-[1fr_1.2fr]">
          <FadeIn>
            <div className="space-y-10">
              <ContactRow
                icon={Mail}
                label="Email"
                value={SITE.email}
                href={`mailto:${SITE.email}`}
              />
              <ContactRow
                icon={Phone}
                label="Phone"
                value={SITE.phone}
                href={`tel:${SITE.phone.replace(/\s/g, "")}`}
              />
              <ContactRow
                icon={MapPin}
                label="Headquartered"
                value="Kanpur, Uttar Pradesh, India"
              />

              <div className="border-t border-ink/15 pt-8">
                <p className="text-xs uppercase tracking-[0.2em] text-ink/50">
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
                        className="group inline-flex items-center gap-2 font-display text-2xl text-ink hover:text-ember"
                      >
                        {s.label}
                        <ArrowUpRight
                          size={16}
                          className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <form
              className="space-y-8"
              onSubmit={(e) => {
                e.preventDefault();
                const data = new FormData(e.currentTarget);
                const subject = encodeURIComponent(
                  `Message from ${data.get("name") || "a friend"}`,
                );
                const body = encodeURIComponent(String(data.get("message") || ""));
                window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
              }}
            >
              <Field label="Your name" name="name" />
              <Field label="Email" name="email" type="email" />
              <Field label="What's on your mind?" name="message" textarea />

              <Magnetic strength={0.3}>
                <button
                  type="submit"
                  className="group inline-flex items-center gap-3 rounded-full bg-ink px-7 py-4 text-sm font-medium uppercase tracking-[0.18em] text-cream"
                  data-cursor="hover"
                >
                  Send message
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-500 ease-expo group-hover:rotate-45"
                  />
                </button>
              </Magnetic>
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof Mail;
  label: string;
  value: string;
  href?: string;
}) {
  const Inner = (
    <div className="flex items-start gap-4">
      <span className="mt-2 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink/15 text-ember">
        <Icon size={16} />
      </span>
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-ink/50">{label}</p>
        <p className="mt-1 font-display text-3xl text-ink">{value}</p>
      </div>
    </div>
  );
  return href ? (
    <a href={href} data-cursor="hover" className="block hover:text-ember">
      {Inner}
    </a>
  ) : (
    <div>{Inner}</div>
  );
}

function Field({
  label,
  name,
  type = "text",
  textarea = false,
}: {
  label: string;
  name: string;
  type?: string;
  textarea?: boolean;
}) {
  const common =
    "mt-2 w-full border-b border-ink/30 bg-transparent pb-3 font-display text-2xl text-ink outline-none transition-colors placeholder:text-ink/30 focus:border-ember";
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-[0.2em] text-ink/50">
        {label}
      </span>
      {textarea ? (
        <textarea
          name={name}
          rows={4}
          required
          className={common}
          placeholder="…"
        />
      ) : (
        <input
          name={name}
          type={type}
          required
          className={common}
          placeholder="…"
        />
      )}
    </label>
  );
}
