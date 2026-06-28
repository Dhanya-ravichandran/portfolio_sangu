import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { FaDownload, FaExternalLinkAlt } from "react-icons/fa";
import { PageTransition } from "@/components/PageTransition";
import { SectionHeading } from "@/components/SectionHeading";
import { MagneticButton } from "@/components/MagneticButton";
import { experience, education, certifications, profile } from "@/data/portfolio";

export const Route = createFileRoute("/resume")({
  head: () => ({
    meta: [
      { title: "Resume — Sangamithra Mayilsamy" },
      { name: "description", content: "Resume preview and PDF download." },
      { property: "og:title", content: "Resume — Sangamithra Mayilsamy" },
      { property: "og:description", content: "Resume preview and PDF download." },
    ],
  }),
  component: ResumePage,
});

function ResumePage() {
  return (
    <PageTransition>
      <section className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Resume"
          title="The TL;DR on paper."
          desc="Preview the highlights below, or grab the full PDF."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.1fr_1fr]">
          {/* Card preview */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ rotateY: 4, rotateX: -2 }}
            transition={{ type: "spring", stiffness: 120, damping: 18 }}
            style={{ transformStyle: "preserve-3d" }}
            className="glass-strong relative overflow-hidden rounded-3xl p-8 bronze-glow"
          >
            <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-bronze/20 blur-3xl" />
            <div className="font-mono text-xs uppercase tracking-widest text-bronze">Résumé</div>
            <h3 className="mt-2 font-display text-3xl text-cream">{profile.name}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{profile.role}</p>
            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
              <span>{profile.email}</span>
              <span>·</span>
              <span>{profile.phone}</span>
              <span>·</span>
              <span>{profile.location}</span>
            </div>

            <div className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm">
              <p className="text-cream/85 leading-relaxed">{profile.tagline}</p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <MagneticButton href={profile.resumeUrl} target="_blank">
                <FaDownload /> Download PDF
              </MagneticButton>
              <MagneticButton href={profile.resumeUrl} target="_blank" variant="ghost">
                <FaExternalLinkAlt size={12} /> View Resume
              </MagneticButton>
            </div>
          </motion.div>

          {/* Highlights */}
          <div className="space-y-6">
            <div className="glass rounded-2xl p-6">
              <h4 className="font-display text-lg text-cream">Experience</h4>
              <ul className="mt-3 space-y-3 text-sm">
                {experience.map((e) => (
                  <li key={e.role}>
                    <p className="text-cream">{e.role} · <span className="text-muted-foreground">{e.company}</span></p>
                    <p className="font-mono text-xs text-bronze">{e.period}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass rounded-2xl p-6">
              <h4 className="font-display text-lg text-cream">Education</h4>
              <ul className="mt-3 space-y-3 text-sm">
                {education.map((e) => (
                  <li key={e.school}>
                    <p className="text-cream">{e.degree}</p>
                    <p className="text-muted-foreground">{e.school}</p>
                    <p className="font-mono text-xs text-bronze">{e.period} · {e.detail}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass rounded-2xl p-6">
              <h4 className="font-display text-lg text-cream">Certifications</h4>
              <ul className="mt-3 space-y-2 text-sm">
                {certifications.map((c) => (
                  <li key={c.name} className="flex items-baseline justify-between gap-3">
                    <span className="text-cream">{c.name}</span>
                    <span className="font-mono text-xs text-bronze">{c.issuer} · {c.year}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
