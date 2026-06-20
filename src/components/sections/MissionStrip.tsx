import { TextReveal } from "@/components/motion/TextReveal";

export function MissionStrip() {
  return (
    <section className="border-y border-ink/10 bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid gap-12 md:grid-cols-[0.4fr_1fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-ember">
              Think global · Act local
            </p>
          </div>
          <div>
            <TextReveal
              as="p"
              text="We are NayePankh — wings, given to lift the underprivileged. A movement born of high-schoolers in 2020, now a community of hundreds, feeding, teaching, healing and standing beside India's most overlooked."
              className="font-display text-3xl leading-[1.2] tracking-tight text-ink md:text-5xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
