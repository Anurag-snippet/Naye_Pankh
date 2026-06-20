import { createFileRoute } from "@tanstack/react-router";
import { TextReveal } from "@/components/motion/TextReveal";
import { FadeIn } from "@/components/motion/FadeIn";
import { Magnetic } from "@/components/motion/Magnetic";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/donate")({
  head: () => ({
    meta: [
      { title: "Donate — NayePankh Foundation" },
      {
        name: "description",
        content:
          "Your donation provides meals, school supplies and emergency relief. NayePankh is an 80G & 12A registered NGO — donations are tax exempt.",
      },
      { property: "og:title", content: "Donate — NayePankh Foundation" },
      {
        property: "og:description",
        content: "Donations are tax exempt under 80G of the Indian Income Tax Act.",
      },
      { property: "og:url", content: "/donate" },
    ],
    links: [{ rel: "canonical", href: "/donate" }],
  }),
  component: DonatePage,
});

const AMOUNTS = [500, 1000, 2500, 5000] as const;

function DonatePage() {
  const [amount, setAmount] = useState<number>(1000);
  const [custom, setCustom] = useState<string>("");

  return (
    <section className="bg-cream pb-32 pt-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <p className="mb-6 text-xs uppercase tracking-[0.3em] text-ember">
          Donate
        </p>
        <TextReveal
          as="h1"
          text="Together, let's make a difference."
          className="max-w-5xl font-display text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.95] tracking-tight text-ink"
        />

        <div className="mt-20 grid gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          <FadeIn>
            <div className="space-y-6 text-lg leading-relaxed text-ink/80">
              <p>
                Dear Supporters and Friends — NayePankh Foundation was founded
                with a simple yet powerful vision: to uplift underprivileged
                and marginalized communities with access to education,
                healthcare, and basic necessities that we often take for
                granted.
              </p>
              <p>
                Every donation, no matter how small, makes a huge difference.
                Your support can give a child a school uniform, a pair of
                shoes, or a nutritious meal. It can give a family access to
                clean water, sanitation and healthcare.
              </p>
              <p className="font-display text-2xl text-ink">
                With heartfelt gratitude — Prashant Shukla, Founder &
                President.
              </p>

              <div className="mt-10 inline-flex items-center gap-3 rounded-full border border-ink/20 bg-cream px-5 py-3 text-sm">
                <ShieldCheck size={16} className="text-ember" />
                <span>
                  Donations are tax exempt under 80G of the Indian Income Tax
                  Act.
                </span>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div className="rounded-md bg-ink p-8 text-cream md:p-10">
              <p className="text-xs uppercase tracking-[0.3em] text-ember">
                Make a donation
              </p>
              <h2 className="mt-3 font-display text-4xl leading-tight">
                Choose an amount
              </h2>

              <div className="mt-8 grid grid-cols-2 gap-3">
                {AMOUNTS.map((a) => {
                  const active = amount === a && custom === "";
                  return (
                    <button
                      key={a}
                      type="button"
                      onClick={() => {
                        setAmount(a);
                        setCustom("");
                      }}
                      data-cursor="hover"
                      className={`rounded-md border px-4 py-4 text-left font-display text-2xl transition-colors duration-300 ${
                        active
                          ? "border-ember bg-ember text-cream"
                          : "border-cream/20 text-cream hover:border-cream/60"
                      }`}
                    >
                      ₹{a.toLocaleString("en-IN")}
                    </button>
                  );
                })}
              </div>

              <label className="mt-6 block">
                <span className="text-xs uppercase tracking-[0.2em] text-cream/60">
                  Other amount
                </span>
                <div className="mt-2 flex items-center gap-2 border-b border-cream/30 pb-2">
                  <span className="font-display text-2xl text-cream/60">₹</span>
                  <input
                    type="number"
                    inputMode="numeric"
                    min={1}
                    value={custom}
                    placeholder="Enter amount"
                    onChange={(e) => setCustom(e.target.value)}
                    className="w-full bg-transparent font-display text-2xl text-cream outline-none placeholder:text-cream/30"
                  />
                </div>
              </label>

              <Magnetic strength={0.35} className="mt-10 inline-block">
                <a
                  href="mailto:contact@nayepankh.com?subject=Donation"
                  className="group inline-flex items-center gap-3 rounded-full bg-ember px-7 py-4 text-sm font-medium uppercase tracking-[0.18em] text-cream"
                  data-cursor="hover"
                >
                  Donate ₹{(custom ? Number(custom) || 0 : amount).toLocaleString("en-IN")}
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-500 ease-expo group-hover:rotate-45"
                  />
                </a>
              </Magnetic>

              <p className="mt-6 text-xs text-cream/50">
                Payment gateway integration coming soon. Until then, please
                email us — we will share UPI / bank details and a 80G receipt.
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
