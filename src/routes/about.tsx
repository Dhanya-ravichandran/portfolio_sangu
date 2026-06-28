import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { PageTransition } from "@/components/PageTransition";
import { MagneticButton } from "@/components/MagneticButton";
import { Counter } from "@/components/Counter";
import { SectionHeading } from "@/components/SectionHeading";
import { stats, experience, education, achievements } from "@/data/portfolio";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Sangamithra Mayilsamy" },
      { name: "description", content: "Background, experience, education, and achievements." },
      { property: "og:title", content: "About Sangamithra Mayilsamy" },
      { property: "og:description", content: "Background, experience, education, and achievements." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <PageTransition>
      <section className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="About me"
          title="Builder. Engineer. Athlete."
          desc="I move between code and hardware — from Agentic RAG workflows to FPGA pipelines — and I treat shipping as a daily habit."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="glass relative overflow-hidden rounded-2xl p-6 hover-lift"
            >
              <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-bronze/10 blur-2xl" />
              <p className="font-display text-5xl font-semibold text-cream">
                <Counter to={s.value} />
                <span className="text-bronze">+</span>
              </p>
              <p className="mt-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                {s.label}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-24 grid gap-12 lg:grid-cols-2">
          <div>
            <h3 className="mb-6 font-display text-2xl text-cream">Experience</h3>
            {experience.map((e) => (
              <div key={e.role} className="glass rounded-2xl p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="font-display text-lg text-cream">{e.role}</h4>
                  <span className="font-mono text-xs text-bronze">{e.period}</span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  {e.company} · {e.location}
                </p>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-cream/85">
                  {e.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-bronze" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <h3 className="mb-6 mt-10 font-display text-2xl text-cream">Education</h3>
            {education.map((ed) => (
              <div key={ed.school} className="glass rounded-2xl p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="font-display text-lg text-cream">{ed.degree}</h4>
                  <span className="font-mono text-xs text-bronze">{ed.period}</span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{ed.school}</p>
                <p className="mt-2 text-sm text-cream/80">{ed.detail}</p>
              </div>
            ))}
          </div>

          <div>
            <h3 className="mb-6 font-display text-2xl text-cream">Achievements</h3>
            <div className="space-y-4">
              {achievements.map((a, i) => (
                <motion.div
                  key={a}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex items-start gap-4 rounded-2xl border border-white/5 p-5"
                >
                  <span className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-xl bg-bronze/15 font-display text-bronze">★</span>
                  <p className="leading-relaxed text-cream/90">{a}</p>
                </motion.div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <MagneticButton href="/resume">Download Resume</MagneticButton>
              <MagneticButton href="/contact" variant="ghost">Contact me</MagneticButton>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
