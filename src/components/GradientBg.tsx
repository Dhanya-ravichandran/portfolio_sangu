export function GradientBg() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div
        className="absolute inset-0 opacity-90"
        style={{ background: "var(--gradient-hero)" }}
      />
      <div className="animate-blob absolute -left-32 top-1/4 h-[40rem] w-[40rem] rounded-full bg-bronze/10 blur-3xl" />
      <div className="animate-blob absolute -right-32 top-1/2 h-[36rem] w-[36rem] rounded-full bg-teal/30 blur-3xl [animation-delay:-6s]" />
      <div className="animate-blob absolute bottom-0 left-1/3 h-[30rem] w-[30rem] rounded-full bg-slate-deep/40 blur-3xl [animation-delay:-12s]" />
      {/* grain */}
      <div
        className="absolute inset-0 opacity-[0.04] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  );
}
