import { createFileRoute, Link } from "@tanstack/react-router";
import { lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { FaArrowRight, FaGithub } from "react-icons/fa";
import { PageTransition } from "@/components/PageTransition";
import { Typewriter } from "@/components/Typewriter";
import { MagneticButton } from "@/components/MagneticButton";
import { SectionHeading } from "@/components/SectionHeading";
import { Counter } from "@/components/Counter";
import {
  profile,
  stats,
  experience,
  education,
  achievements,
  socials,
} from "@/data/portfolio";

const HeroScene = lazy(() =>
  import("@/three/HeroScene").then((m) => ({ default: m.HeroScene })),
);

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sangamithra Mayilsamy — AI, Full-Stack & Embedded" },
      {
        name: "description",
        content:
          "ECE graduate building Agentic RAG systems, full-stack web apps, and FPGA real-time pipelines.",
      },
      { property: "og:title", content: "Sangamithra Mayilsamy — Portfolio" },
      {
        property: "og:description",
        content: "AI, full-stack, and embedded systems work.",
      },
    ],
  }),
  component: HomePage,
});

import type { Variants } from "framer-motion";
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.08, ease: "easeOut" },
  }),
};

function HomePage() {
  return (
    <PageTransition>
      {/* HERO */}
      <section className="relative mx-auto grid min-h-[calc(100vh-7rem)] max-w-7xl items-center gap-10 px-6 py-12 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <motion.p
            initial="hidden"
            animate="show"
            custom={0}
            variants={fadeUp}
            className="mb-5 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-bronze"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-bronze animate-glow-pulse" />
            Available for entry-level roles
          </motion.p>

          <motion.h1
            initial="hidden"
            animate="show"
            custom={1}
            variants={fadeUp}
            className="font-display text-5xl font-semibold leading-[1.05] text-cream md:text-7xl"
          >
            Building software
            <br />
            that ships at the
            <br />
            <span className="text-gradient">speed of thought.</span>
          </motion.h1>

          <motion.div
            initial="hidden"
            animate="show"
            custom={2}
            variants={fadeUp}
            className="mt-6 font-display text-xl text-muted-foreground md:text-2xl"
          >
            I build{" "}
            <Typewriter
              words={[
                "Agentic RAG systems.",
                "FPGA real-time pipelines.",
                "Full-stack Flask apps.",
                "data + AI products.",
              ]}
            />
          </motion.div>

          <motion.p
            initial="hidden"
            animate="show"
            custom={3}
            variants={fadeUp}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground"
          >
            Hi — I'm <span className="text-cream">Sangamithra</span>. ECE graduate from
            Anna University with hands-on work spanning Python full-stack, LangGraph
            multi-agent systems, and VHDL firmware at DRDO.
          </motion.p>

          <motion.div
            initial="hidden"
            animate="show"
            custom={4}
            variants={fadeUp}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <MagneticButton href="/projects">
              View Projects <FaArrowRight />
            </MagneticButton>
            <MagneticButton href="/contact" variant="ghost">
              Hire Me
            </MagneticButton>
            <a
              href={socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="grid h-12 w-12 place-items-center rounded-full glass text-cream transition-colors hover:text-bronze"
            >
              <FaGithub size={18} />
            </a>
          </motion.div>

          <motion.dl
            initial="hidden"
            animate="show"
            custom={5}
            variants={fadeUp}
            className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-white/5 pt-6"
          >
            {stats.slice(0, 3).map((s) => (
              <div key={s.label}>
                <dt className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  {s.label}
                </dt>
                <dd className="mt-1 font-display text-3xl font-semibold text-cream">
                  <Counter to={s.value} />
                  <span className="text-bronze">+</span>
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <div className="relative h-[420px] w-full lg:h-[560px]">
          <div className="absolute inset-0 -z-10 rounded-3xl bg-gradient-to-br from-teal/30 via-transparent to-bronze/10 blur-3xl" />
          <Suspense
            fallback={
              <div className="grid h-full place-items-center text-xs font-mono text-muted-foreground">
                Loading 3D scene…
              </div>
            }
          >
            <HeroScene />
          </Suspense>
          {/* Floating tag */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="absolute bottom-4 left-4 glass rounded-2xl px-4 py-3 text-xs font-mono text-cream"
          >
            <div className="text-bronze">$ now</div>
            <div className="opacity-70">Learning · Building · Shipping</div>
          </motion.div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <SectionHeading
          eyebrow="About"
          title="Engineer with a builder's heart."
          desc="From parallel pipelines on FPGAs to multi-agent LLM workflows — I love the part where ideas meet running systems."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            {
              k: "Background",
              v: "B.E. ECE · Paavai Engineering College (Anna University) · CGPA 8.4 / 10",
            },
            {
              k: "Now",
              v: "Building Agentic RAG systems with LangGraph + Pinecone and shipping Flask APIs.",
            },
            {
              k: "Looking for",
              v: "Entry-level roles in AI, software development, data, or embedded systems.",
            },
          ].map((b, i) => (
            <motion.div
              key={b.k}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass rounded-2xl p-6 hover-lift"
            >
              <p className="font-mono text-xs uppercase tracking-widest text-bronze">{b.k}</p>
              <p className="mt-3 text-cream leading-relaxed">{b.v}</p>
            </motion.div>
          ))}
        </div>

        {/* Experience timeline */}
        <div className="mt-20 grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="mb-6 font-display text-2xl text-cream">Experience</h3>
            <div className="space-y-5">
              {experience.map((e) => (
                <motion.div
                  key={e.role}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="glass rounded-2xl p-6"
                >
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
                </motion.div>
              ))}
            </div>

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
                  <span className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-xl bg-bronze/15 font-display text-bronze">
                    ★
                  </span>
                  <p className="leading-relaxed text-cream/90">{a}</p>
                </motion.div>
              ))}
            </div>

            <div className="mt-10 rounded-3xl p-8 bronze-glow" style={{ background: "var(--gradient-bronze)" }}>
              <h4 className="font-display text-2xl text-primary-foreground">Let's build something.</h4>
              <p className="mt-2 text-sm text-primary-foreground/85">
                Open to AI, full-stack, data, and embedded roles. Quick to ramp, ships in days.
              </p>
              <Link
                to="/contact"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 px-5 py-2.5 font-medium text-primary-foreground backdrop-blur-md hover:bg-primary-foreground/20"
              >
                Get in touch <FaArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
