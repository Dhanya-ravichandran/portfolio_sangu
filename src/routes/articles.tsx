import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { FaArrowRight } from "react-icons/fa";
import { PageTransition } from "@/components/PageTransition";
import { SectionHeading } from "@/components/SectionHeading";
import { articles, articleCategories } from "@/data/portfolio";

export const Route = createFileRoute("/articles")({
  head: () => ({
    meta: [
      { title: "Articles — Sangamithra Mayilsamy" },
      { name: "description", content: "Notes on AI, web, and embedded systems." },
      { property: "og:title", content: "Articles — Sangamithra Mayilsamy" },
      { property: "og:description", content: "Notes on AI, web, and embedded systems." },
    ],
  }),
  component: ArticlesPage,
});

const covers: Record<string, string> = {
  agentic: "linear-gradient(135deg, oklch(0.62 0.09 60 / 0.7), oklch(0.27 0.025 200 / 0.8))",
  fpga: "linear-gradient(135deg, oklch(0.27 0.025 200 / 0.85), oklch(0.42 0.012 220 / 0.7))",
  flask: "linear-gradient(135deg, oklch(0.82 0.025 60 / 0.35), oklch(0.42 0.012 220 / 0.7))",
  pinecone: "linear-gradient(135deg, oklch(0.62 0.09 60 / 0.5), oklch(0.42 0.012 220 / 0.75))",
};

function ArticlesPage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");

  const visible = useMemo(
    () =>
      articles.filter(
        (a) =>
          (cat === "All" || a.category === cat) &&
          (q === "" ||
            a.title.toLowerCase().includes(q.toLowerCase()) ||
            a.desc.toLowerCase().includes(q.toLowerCase())),
      ),
    [q, cat],
  );

  return (
    <PageTransition>
      <section className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Writing"
          title="Notes from the workshop."
          desc="Short essays on the AI systems, web stacks, and firmware I'm building."
        />

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {articleCategories.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`rounded-full border px-4 py-2 text-sm transition-all ${
                  cat === c
                    ? "border-bronze bg-bronze/15 text-bronze"
                    : "border-white/10 text-muted-foreground hover:border-white/30 hover:text-cream"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search articles…"
            className="w-full rounded-full border border-white/10 bg-background/40 px-5 py-2.5 text-sm text-cream outline-none transition-colors focus:border-bronze sm:w-72"
          />
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {visible.map((a, i) => (
            <motion.article
              key={a.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group flex flex-col overflow-hidden rounded-2xl glass hover-lift"
            >
              <div
                className="relative h-44 overflow-hidden"
                style={{ background: covers[a.cover] }}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.15),transparent_60%)]" />
                <div className="absolute bottom-3 left-4 inline-flex items-center gap-2 rounded-full bg-background/50 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-cream backdrop-blur-md">
                  {a.category}
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="font-mono text-xs text-muted-foreground">
                  {new Date(a.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                </p>
                <h3 className="mt-2 font-display text-xl text-cream">{a.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{a.desc}</p>
                <a
                  href="#"
                  className="mt-5 inline-flex w-fit items-center gap-2 text-sm font-medium text-bronze transition-transform group-hover:translate-x-1"
                >
                  Read more <FaArrowRight />
                </a>
              </div>
            </motion.article>
          ))}
          {visible.length === 0 && (
            <p className="col-span-full py-12 text-center text-muted-foreground">No articles match.</p>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
