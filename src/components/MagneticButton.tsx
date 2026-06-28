import { motion } from "framer-motion";
import { useRef, type MouseEvent, type ReactNode } from "react";

export function MagneticButton({
  children,
  href,
  onClick,
  variant = "primary",
  className = "",
  target,
}: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "ghost";
  className?: string;
  target?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    el.style.transform = `translate(${x * 0.18}px, ${y * 0.22}px)`;
  };
  const handleLeave = () => {
    if (ref.current) ref.current.style.transform = "translate(0,0)";
  };

  const base =
    "group relative inline-flex items-center gap-2 overflow-hidden rounded-full px-6 py-3 font-medium transition-shadow duration-300";
  const styles =
    variant === "primary"
      ? "bg-bronze text-primary-foreground hover:shadow-[0_0_40px_-5px_var(--bronze)]"
      : "glass text-cream hover:bg-cream/10";

  const Inner = (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="transition-transform duration-300 ease-out"
    >
      <span className={`${base} ${styles} ${className}`}>
        <span className="relative z-10 flex items-center gap-2">{children}</span>
        {variant === "primary" && (
          <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
        )}
      </span>
    </motion.div>
  );

  if (href) {
    return (
      <a href={href} target={target} rel={target ? "noreferrer" : undefined} className="inline-block">
        {Inner}
      </a>
    );
  }
  return (
    <button onClick={onClick} className="inline-block">
      {Inner}
    </button>
  );
}
