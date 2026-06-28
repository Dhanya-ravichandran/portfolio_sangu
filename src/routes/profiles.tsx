import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaExternalLinkAlt } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { HiOutlineGlobeAlt } from "react-icons/hi";
import type { IconType } from "react-icons";
import { PageTransition } from "@/components/PageTransition";
import { SectionHeading } from "@/components/SectionHeading";
import { codingProfiles } from "@/data/portfolio";

export const Route = createFileRoute("/profiles")({
  head: () => ({
    meta: [
      { title: "Coding Profiles — Sangamithra Mayilsamy" },
      { name: "description", content: "Where I show up on the web — GitHub, LeetCode, LinkedIn, and more." },
      { property: "og:title", content: "Coding Profiles — Sangamithra Mayilsamy" },
      { property: "og:description", content: "Where I show up on the web." },
    ],
  }),
  component: ProfilesPage,
});

const iconMap: Record<string, IconType> = {
  GitHub: FaGithub,
  LeetCode: SiLeetcode,
  LinkedIn: FaLinkedin,
  Portfolio: HiOutlineGlobeAlt,
};

function ProfilesPage() {
  return (
    <PageTransition>
      <section className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Around the web"
          title="Coding profiles & links."
          desc="Pull up my real activity — code, problem solving, and the personal portfolio."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {codingProfiles.map((p, i) => {
            const Icon = iconMap[p.name] || HiOutlineGlobeAlt;
            return (
              <motion.a
                key={p.name}
                href={p.url}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, scale: 0.92, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08, type: "spring" }}
                whileHover={{ y: -8, rotateX: 4, rotateY: -4 }}
                style={{ transformStyle: "preserve-3d" }}
                className="group relative flex flex-col gap-4 overflow-hidden rounded-2xl glass p-6 hover-lift"
              >
                <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-bronze/10 blur-3xl transition-all group-hover:bg-bronze/20" />
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-bronze/20 to-bronze/5 text-2xl text-bronze">
                  <Icon />
                </div>
                <div>
                  <h3 className="font-display text-lg text-cream">{p.name}</h3>
                  <p className="mt-0.5 font-mono text-xs text-muted-foreground">@{p.user}</p>
                </div>
                <div className="mt-auto flex flex-wrap gap-3 border-t border-white/5 pt-4">
                  {p.stats.map((s) => (
                    <div key={s.k}>
                      <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{s.k}</p>
                      <p className="font-display text-sm text-cream">{s.v}</p>
                    </div>
                  ))}
                </div>
                <span className="inline-flex items-center gap-2 text-sm text-bronze transition-transform group-hover:translate-x-1">
                  Visit <FaExternalLinkAlt size={11} />
                </span>
              </motion.a>
            );
          })}
        </div>
      </section>
    </PageTransition>
  );
}
