import Particles, { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { Engine } from "@tsparticles/engine";
import { useMounted } from "@/hooks/useMounted";

async function init(engine: Engine) {
  await loadSlim(engine);
}

export function ParticlesBg() {
  const mounted = useMounted();
  if (!mounted) return null;
  return (
    <ParticlesProvider init={init}>
      <Particles
        id="tsparticles"
        className="pointer-events-none fixed inset-0 z-0"
        options={{
          fullScreen: { enable: false },
          fpsLimit: 60,
          background: { color: { value: "transparent" } },
          particles: {
            number: { value: 55, density: { enable: true } },
            color: { value: ["#B58863", "#D3C3B9", "#A79E9C"] },
            opacity: { value: { min: 0.1, max: 0.45 } },
            size: { value: { min: 0.5, max: 2 } },
            move: {
              enable: true,
              speed: 0.35,
              direction: "none",
              outModes: { default: "out" },
            },
            links: {
              enable: true,
              distance: 140,
              color: "#B58863",
              opacity: 0.12,
              width: 1,
            },
          },
          interactivity: {
            events: { onHover: { enable: true, mode: "grab" } },
            modes: { grab: { distance: 180, links: { opacity: 0.4 } } },
          },
          detectRetina: true,
        }}
      />
    </ParticlesProvider>
  );
}
