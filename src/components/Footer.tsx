import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { HiOutlineMail } from "react-icons/hi";
import { profile, socials } from "@/data/portfolio";

const socialLinks = [
  { icon: FaGithub, href: socials.github, label: "GitHub" },
  { icon: FaLinkedin, href: socials.linkedin, label: "LinkedIn" },
  { icon: SiLeetcode, href: socials.leetcode, label: "LeetCode" },
  { icon: HiOutlineMail, href: `mailto:${profile.email}`, label: "Email" },
];

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7 }}
      className="relative z-10 mt-32 border-t border-white/5 px-6 pb-10 pt-16"
    >
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-bronze to-bronze/60 font-display font-bold text-primary-foreground">
              S
            </span>
            <span className="font-display text-base text-cream">
              Sangamithra<span className="text-bronze">.</span>
            </span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            {profile.tagline}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6 text-sm">
          <div>
            <h4 className="mb-3 font-display text-xs uppercase tracking-widest text-bronze">
              Explore
            </h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><Link to="/projects" className="hover:text-cream">Projects</Link></li>
              <li><Link to="/skills" className="hover:text-cream">Skills</Link></li>
              <li><Link to="/resume" className="hover:text-cream">Resume</Link></li>
              <li><Link to="/articles" className="hover:text-cream">Articles</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 font-display text-xs uppercase tracking-widest text-bronze">
              Contact
            </h4>
            <ul className="space-y-2 text-muted-foreground">
              <li className="break-all">{profile.email}</li>
              <li>{profile.phone}</li>
              <li>{profile.location}</li>
            </ul>
          </div>
        </div>

        <div className="md:text-right">
          <h4 className="mb-3 font-display text-xs uppercase tracking-widest text-bronze md:text-right">
            Follow
          </h4>
          <div className="flex gap-3 md:justify-end">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                whileHover={{ y: -4, scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="grid h-11 w-11 place-items-center rounded-full glass text-cream transition-colors hover:text-bronze"
              >
                <Icon size={18} />
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-7xl flex-col items-center justify-between gap-3 border-t border-white/5 pt-6 text-xs text-muted-foreground md:flex-row">
        <p>© {new Date().getFullYear()} Sangamithra Mayilsamy. Crafted with care.</p>
        <p className="font-mono">v1.0 · built with TanStack · R3F · Framer Motion</p>
      </div>
    </motion.footer>
  );
}
