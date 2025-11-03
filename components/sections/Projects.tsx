"use client";
import Image from "next/image";
import { Container } from "../ui/Container";

type Project = {
  id: string;
  title: string;
  description: string;
  icon: string;
  tech: string[];
};

const projects: Project[] = [
  {
    id: "p1",
    title: "Neon Board",
    description: "A tiny dashboard scaffold with beautiful glass surfaces and smooth interactions.",
    icon: "/icons/window.svg",
    tech: ["Next.js", "Tailwind", "Vercel"],
  },
  {
    id: "p2",
    title: "Edge Tools",
    description: "Utilities for building fast edge-native APIs with delightful DX.",
    icon: "/icons/globe.svg",
    tech: ["Edge", "TypeScript", "REST"],
  },
  {
    id: "p3",
    title: "UI Tokens",
    description: "A compact design tokens kit for consistent theming across apps.",
    icon: "/icons/file.svg",
    tech: ["Design", "Tokens", "CSS"],
  },
  {
    id: "p4",
    title: "Micro SaaS Seed",
    description: "Opinionated starter with auth, billing placeholders, and clean structure.",
    icon: "/icons/window.svg",
    tech: ["Next.js", "Prisma", "Stripe"],
  },
  {
    id: "p5",
    title: "Image Studio",
    description: "Lightweight image pipeline with presets and progressive loading.",
    icon: "/icons/globe.svg",
    tech: ["Next/Image", "CDN", "Perf"],
  },
  {
    id: "p6",
    title: "Docs Minimal",
    description: "Focused documentation theme with great typography and keyboard nav.",
    icon: "/icons/file.svg",
    tech: ["MDX", "Next.js", "Search"],
  },
];

export function Projects() {
  return (
    <section id="projects" className="min-h-[100dvh] snap-start flex items-center border-t border-[var(--color-border)] bg-[var(--color-bg)] scroll-mt-24">
      <Container className="w-full py-16 md:py-20">
        <div className="mb-10 flex items-center justify-between gap-4">
          <span className="text-[var(--color-text)] font-jetbrains text-2xl">console.log(me.projects)</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 md:gap-6">
          {projects.map((p) => (
            <article
              key={p.id}
              className="group relative overflow-hidden rounded-2xl border border-[var(--color-border)] hover:border-[var(--color-accent-warm)] transition-colors bg-[var(--color-surface)] backdrop-blur-md shadow-[0_8px_28px_-10px_rgba(0,0,0,0.45)] will-change-transform"
              onMouseMove={(e) => {
                const el = e.currentTarget as HTMLElement;
                const rect = el.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                // Keep only hover highlight position
                el.style.setProperty("--hx", x + "px");
                el.style.setProperty("--hy", y + "px");
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.removeProperty("--hx");
                el.style.removeProperty("--hy");
              }}
            >
              {/* Interactive highlight following cursor */}
              <div
                className="pointer-events-none absolute -inset-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background:
                    "radial-gradient(160px 120px at var(--hx,50%) var(--hy,50%), color-mix(in oklab, var(--color-accent-warm) 22%, transparent) 0%, transparent 60%)",
                }}
              />

              {/* Subtle grid wash */}
              <div className="pointer-events-none absolute inset-0 opacity-[0.05]" style={{ backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)", backgroundSize: "28px 28px" }} />

              {/* Content wrapper (tilt removed, keep smooth transitions) */}
              <div className="relative z-10 transition-transform duration-300 ease-[var(--ease-soft)]">
                <div className="p-5 md:p-6 flex gap-4">
                  <div className="relative shrink-0 w-12 h-12 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-alt)] flex items-center justify-center shadow-[inset_0_0_0_1px_rgba(255,255,255,0.03)]">
                    <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: "radial-gradient(24px 24px at 50% 50%, color-mix(in oklab, var(--color-accent-warm) 25%, transparent), transparent 60%)" }} />
                    <Image src={p.icon} alt="" width={24} height={24} className="opacity-85" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-[var(--color-text)] font-medium tracking-tight leading-tight">
                      {p.title}
                    </h3>
                    <div className="h-0.5 w-10 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 bg-[color-mix(in_oklab,var(--color-accent-warm)_70%,transparent)] rounded-full" />
                    <p className="mt-2 text-sm text-[var(--color-text-soft)] leading-relaxed line-clamp-3">
                      {p.description}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {p.tech.map((t) => (
                        <span key={t} className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.12em] text-[var(--color-text-faint)] px-2 py-1 rounded-full border border-[var(--color-border)] bg-[color-mix(in_oklab,var(--color-bg)_85%,var(--color-accent-bg)_15%)]">
                          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[color-mix(in_oklab,var(--color-accent-warm)_75%,transparent)]" />
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-5 md:px-6 pb-5 md:pb-6 flex items-center justify-between">
                  <div className="text-xs text-[var(--color-text-faint)]">Dummy • Concept</div>
                  <div className="flex items-center gap-2">
                    <button className="px-3 py-1.5 text-sm rounded-full border border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-accent-warm)] hover:shadow-[0_6px_18px_-10px_rgba(255,131,0,0.6)] transition-colors">
                      Preview
                    </button>
                    <button className="px-3 py-1.5 text-sm rounded-full border border-[var(--color-border)] text-[var(--color-text-soft)] hover:text-[var(--color-text)] transition-colors">
                      Repo
                    </button>
                  </div>
                </div>
              </div>

              {/* No soft card glow; border highlight handles focus */}
        {/* Animated border sweep from top-left */}
        <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div
            className="absolute inset-0 rounded-2xl [padding:1px] [mask:linear-gradient(#000,#000)_content-box,linear-gradient(#000,#000)] [mask-composite:exclude] [transform-origin:0_0]"
            style={{
              background:
                "conic-gradient(from -90deg at 0% 0%, color-mix(in oklab, var(--color-accent-warm) 85%, transparent) 0deg 26deg, transparent 30deg 360deg)",
              animation: "border-sweep 1.25s linear infinite",
            }}
          />
        </div>
            </article>
          ))}
        </div>
        <style jsx>{`
          @keyframes border-sweep { to { transform: rotate(360deg); } }
        `}</style>
      </Container>
    </section>
  );
}
