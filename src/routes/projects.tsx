import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { PageTransition } from "@/components/PageTransition";
import { SectionHeading } from "@/components/SectionHeading";
import { projects, projectFilters } from "@/data/portfolio";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Sangamithra Mayilsamy" },
      { name: "description", content: "Selected work across AI, full-stack, and embedded systems." },
      { property: "og:title", content: "Projects — Sangamithra Mayilsamy" },
      { property: "og:description", content: "Selected work across AI, full-stack, and embedded systems." },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  const [filter, setFilter] = useState("All");
  const visible = projects.filter((p) =>
    filter === "All" ? true : p.tags.includes(filter),
  );

  return (
    <PageTransition>
      <section className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Selected work"
          title="Things I've shipped."
          desc="A mix of AI systems, web apps, and firmware. Filter by stack to see slices of the work."
        />

        <div className="mt-10 flex flex-wrap gap-2">
          {projectFilters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`relative rounded-full border px-4 py-2 text-sm font-medium transition-all ${
                filter === f
                  ? "border-bronze bg-bronze/15 text-bronze"
                  : "border-white/10 text-muted-foreground hover:border-white/30 hover:text-cream"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <motion.div
          layout
          className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {visible.map((p, i) => (
            <motion.article
              key={p.title}
              layout
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: (i % 6) * 0.06 }}
              className="group relative flex flex-col overflow-hidden rounded-2xl glass hover-lift"
            >
              <div
                className="relative h-44 overflow-hidden"
                style={{
                  background:
                    p.accent === "bronze"
                      ? "linear-gradient(135deg, oklch(0.62 0.09 60 / 0.5), oklch(0.27 0.025 200 / 0.6))"
                      : p.accent === "teal"
                      ? "linear-gradient(135deg, oklch(0.27 0.025 200 / 0.8), oklch(0.42 0.012 220 / 0.6))"
                      : "linear-gradient(135deg, oklch(0.82 0.025 60 / 0.25), oklch(0.42 0.012 220 / 0.6))",
                }}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.15),transparent_60%)]" />
                <div className="absolute bottom-3 left-4 font-mono text-[10px] uppercase tracking-widest text-cream/80">
                  {p.tags[0]}
                </div>
                <motion.div
                  whileHover={{ scale: 1.05, rotate: 1 }}
                  className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-xl bg-background/50 backdrop-blur-md font-display text-cream"
                >
                  {String(i + 1).padStart(2, "0")}
                </motion.div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-lg text-cream">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {p.desc}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex items-center gap-3 border-t border-white/5 pt-4 text-sm">
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-cream"
                  >
                    <FaGithub /> Code
                  </a>
                  <a
                    href={p.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-bronze hover:text-cream"
                  >
                    <FaExternalLinkAlt size={12} /> Live
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </section>
    </PageTransition>
  );
}
