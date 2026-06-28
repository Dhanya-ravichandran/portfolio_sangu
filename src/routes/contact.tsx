import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker } from "react-icons/hi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { PageTransition } from "@/components/PageTransition";
import { SectionHeading } from "@/components/SectionHeading";
import { MagneticButton } from "@/components/MagneticButton";
import { profile, socials } from "@/data/portfolio";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Sangamithra Mayilsamy" },
      { name: "description", content: "Get in touch about roles, projects, or collaboration." },
      { property: "og:title", content: "Contact — Sangamithra Mayilsamy" },
      { property: "og:description", content: "Get in touch about roles, projects, or collaboration." },
    ],
  }),
  component: ContactPage,
});

const fields = [
  { name: "name", label: "Your name", type: "text" },
  { name: "email", label: "Email address", type: "email" },
  { name: "subject", label: "Subject", type: "text" },
] as const;

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (form.name.trim().length < 2) errs.name = "Tell me your name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Valid email please";
    if (form.subject.trim().length < 2) errs.subject = "Add a subject";
    if (form.message.trim().length < 10) errs.message = "Message is a bit short";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    // Open mail client as a graceful no-backend fallback
    const body = `${form.message}\n\n— ${form.name}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <PageTransition>
      <section className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Contact"
          title="Let's make something."
          desc="Open to entry-level roles, freelance, or just a good conversation about systems and AI."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.3fr_1fr]">
          <motion.form
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            onSubmit={submit}
            className="glass rounded-3xl p-8"
          >
            <div className="grid gap-5">
              {fields.map((f) => (
                <FloatInput
                  key={f.name}
                  {...f}
                  value={form[f.name]}
                  onChange={(v) => setForm({ ...form, [f.name]: v })}
                  error={errors[f.name]}
                />
              ))}

              <FloatInput
                name="message"
                label="Your message"
                type="textarea"
                value={form.message}
                onChange={(v) => setForm({ ...form, message: v })}
                error={errors.message}
              />

              <div className="flex items-center gap-3 pt-2">
                <MagneticButton onClick={() => submit({ preventDefault: () => {} } as React.FormEvent)}>
                  Send message →
                </MagneticButton>
                <AnimatePresence>
                  {sent && (
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      className="inline-flex items-center gap-2 rounded-full bg-bronze/15 px-4 py-2 text-sm text-bronze"
                    >
                      <FaCheckCircle /> Opening your mail client…
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.form>

          <div className="space-y-4">
            {[
              { icon: HiOutlineMail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
              { icon: HiOutlinePhone, label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s+/g, "")}` },
              { icon: HiOutlineLocationMarker, label: "Location", value: profile.location },
            ].map((c, i) => (
              <motion.a
                key={c.label}
                href={c.href}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="flex items-start gap-4 rounded-2xl glass p-5 hover-lift"
              >
                <span className="grid h-11 w-11 flex-shrink-0 place-items-center rounded-xl bg-bronze/15 text-bronze">
                  <c.icon size={20} />
                </span>
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{c.label}</p>
                  <p className="mt-0.5 break-all text-cream">{c.value}</p>
                </div>
              </motion.a>
            ))}

            <div className="rounded-2xl glass p-5">
              <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Follow</p>
              <div className="mt-3 flex gap-3">
                {[
                  { icon: FaGithub, href: socials.github, label: "GitHub" },
                  { icon: FaLinkedin, href: socials.linkedin, label: "LinkedIn" },
                  { icon: SiLeetcode, href: socials.leetcode, label: "LeetCode" },
                ].map(({ icon: Icon, href, label }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    whileHover={{ y: -4, scale: 1.08 }}
                    className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-cream hover:border-bronze hover:text-bronze"
                  >
                    <Icon size={18} />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

function FloatInput({
  name,
  label,
  type,
  value,
  onChange,
  error,
}: {
  name: string;
  label: string;
  type: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
}) {
  const isArea = type === "textarea";
  const id = `f-${name}`;
  const filled = value.length > 0;
  return (
    <div className="relative">
      {isArea ? (
        <textarea
          id={id}
          rows={5}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`peer w-full resize-none rounded-xl border bg-background/30 px-4 pb-3 pt-6 text-cream outline-none transition-all focus:border-bronze focus:bg-background/50 ${
            error ? "border-destructive" : "border-white/10"
          }`}
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`peer w-full rounded-xl border bg-background/30 px-4 pb-2 pt-6 text-cream outline-none transition-all focus:border-bronze focus:bg-background/50 ${
            error ? "border-destructive" : "border-white/10"
          }`}
        />
      )}
      <label
        htmlFor={id}
        className={`pointer-events-none absolute left-4 font-mono text-xs uppercase tracking-widest transition-all ${
          filled ? "top-2 text-bronze" : "top-5 text-muted-foreground peer-focus:top-2 peer-focus:text-bronze"
        }`}
      >
        {label}
      </label>
      {error && <p className="mt-1.5 text-xs text-destructive">{error}</p>}
    </div>
  );
}
