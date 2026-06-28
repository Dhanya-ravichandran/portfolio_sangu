import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { lazy, Suspense, useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { GradientBg } from "@/components/GradientBg";
import { ScrollProgress } from "@/components/ScrollProgress";
import { BackToTop } from "@/components/BackToTop";
import { SmoothScroll } from "@/components/SmoothScroll";

const ParticlesBg = lazy(() =>
  import("@/components/ParticlesBg").then((m) => ({ default: m.ParticlesBg })),
);
const CustomCursor = lazy(() =>
  import("@/components/CustomCursor").then((m) => ({ default: m.CustomCursor })),
);

function NotFoundComponent() {
  return (
    <div className="relative flex min-h-screen items-center justify-center px-4">
      <GradientBg />
      <div className="relative z-10 max-w-md text-center">
        <h1 className="font-display text-8xl font-bold text-gradient">404</h1>
        <h2 className="mt-4 font-display text-2xl font-semibold text-cream">Lost in deep space</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          This page drifted off the map. Let's get you home.
        </p>
        <div className="mt-8">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-bronze px-6 py-3 text-sm font-medium text-primary-foreground bronze-glow"
          >
            Take me home →
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="relative flex min-h-screen items-center justify-center px-4">
      <GradientBg />
      <div className="relative z-10 max-w-md text-center">
        <h1 className="font-display text-2xl font-semibold text-cream">Something glitched</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          We hit an unexpected error. Try again or head home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="rounded-full bg-bronze px-5 py-2.5 text-sm font-medium text-primary-foreground"
          >
            Try again
          </button>
          <a
            href="/"
            className="rounded-full glass px-5 py-2.5 text-sm font-medium text-cream"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Sangamithra Mayilsamy — AI & Full-Stack Portfolio" },
      {
        name: "description",
        content:
          "Portfolio of Sangamithra Mayilsamy — ECE graduate building scalable web apps, FPGA real-time systems, and Agentic RAG solutions.",
      },
      { name: "author", content: "Sangamithra Mayilsamy" },
      { property: "og:title", content: "Sangamithra Mayilsamy — Portfolio" },
      {
        property: "og:description",
        content: "AI, full-stack, and embedded systems work by Sangamithra Mayilsamy.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
        <GradientBg />
        <Suspense fallback={null}>
          <ParticlesBg />
        </Suspense>
        <Suspense fallback={null}>
          <CustomCursor />
        </Suspense>
        <SmoothScroll />
        <ScrollProgress />
        <Navbar />
        <Outlet />
        <Footer />
        <BackToTop />
      </div>
    </QueryClientProvider>
  );
}
