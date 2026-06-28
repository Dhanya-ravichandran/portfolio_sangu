import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { PageTransition } from "@/components/PageTransition";
import { SectionHeading } from "@/components/SectionHeading";
import { skillGroups } from "@/data/portfolio";

export const Route = createFileRoute("/skills")({
  head: () => ({
    meta: [
      { title: "Skills — Sangamithra Mayilsamy" },
      { name: "description", content: "Programming, web, AI, and tooling skills." },
      { property: "og:title", content: "Skills — Sangamithra Mayilsamy" },
      { property: "og:description", content: "Programming, web, AI, and tooling skills." },
    ],
  }),
  component: SkillsPage,
});

function Bar({ name, level }: { name: string; level: number }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });
  return (
    <div ref={ref} className="space-y-1.5">
      <div className="flex items-baseline justify-between text-sm">
        <span className="text-cream">{name}</span>
        <span className="font-mono text-xs text-bronze">{level}%</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: inView ? `${level}%` : 0 }}
          transition={{ duration: 1.1, ease: "easeOut" }}
          className="h-full rounded-full"
          style={{ background: "var(--gradient-bronze)" }}
        />
      </div>
    </div>
  );
}

function SkillsPage() {
  return (
    <PageTransition>
      <section className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Skills"
          title="The tools I reach for."
          desc="Comfortable across the stack — from Python and Flask to LangGraph workflows and VHDL on Intel Quartus."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g, gi) => (
            <motion.div
              key={g.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: gi * 0.08 }}
              className="glass relative overflow-hidden rounded-2xl p-6 hover-lift"
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-bronze/8 blur-3xl" />
              <h3 className="font-display text-lg text-cream">{g.name}</h3>
              <div className="mt-5 space-y-4">
                {g.skills.map((s) => (
                  <Bar key={s.name} {...s} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </PageTransition>
  );
}
