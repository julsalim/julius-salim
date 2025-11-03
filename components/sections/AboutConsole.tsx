"use client";
import Image from "next/image";
import { Container } from "../ui/Container";
import { useEffect, useState } from "react";

// Simple type for animated line reveal
interface Line {
  id: number;
  content: string;
}

const aboutLines: Line[] = [
  { id: 1, content: "name: 'Julius Salim'," },
  { id: 2, content: "role: 'Software Engineer & Product Craftsman'," },
  { id: 3, content: "focus: ['DX', 'Performance', 'Design Systems']," },
  { id: 4, content: "values: ['clarity', 'stability', 'quiet aesthetics']," },
  { id: 5, content: "exploring: ['AI scaffolding', 'micro-SaaS acceleration']," },
  { id: 6, content: "location: 'Remote / Global'," },
];

export function AboutConsole() {
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    let frame: number;
    const start = performance.now();
    const revealDelay = 220; // ms between lines
    function tick(now: number) {
      const elapsed = now - start;
      const nextCount = Math.min(aboutLines.length, Math.floor(elapsed / revealDelay) + 1);
      if (nextCount !== visibleCount) setVisibleCount(nextCount);
      if (nextCount < aboutLines.length) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [visibleCount]);

  return (
  <section id="about" className="py-40 border-t border-[var(--color-border)] bg-[var(--color-bg)] relative">
      <Container className="max-w-5xl">
        <div className="mb-12 flex items-center gap-3">
          <div className="relative h-8 w-8 text-[var(--color-accent)]"><Image src="/icons/terminal-icon.svg" alt="Terminal" fill /></div>
          <h2 className="font-jetbrains text-sm tracking-tight text-[var(--color-text-soft)] select-none">&gt; console.about(me)</h2>
        </div>
  <div className="rounded-[calc(var(--radius-xl)*0.9)] border border-[var(--color-border)] bg-[var(--color-surface)] backdrop-blur-sm p-6 md:p-8 shadow-[0_4px_24px_-8px_rgba(0,0,0,0.4)] relative overflow-hidden" aria-label="Console styled about panel">
          <div className="pointer-events-none absolute inset-0 opacity-[0.07] [mask-image:radial-gradient(circle_at_30%_20%,#fff,transparent_70%)]" style={{background:"radial-gradient(circle at 15% 25%, var(--color-accent-bg), transparent 60%), radial-gradient(circle at 85% 70%, var(--color-accent-bg), transparent 65%)"}} />
          <div className="flex items-center gap-2 mb-5" aria-label="Window chrome and filename">
            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
            </div>
            <div className="text-[10px] uppercase tracking-[0.15em] text-[var(--color-text-faint)]">about.json</div>
          </div>
          <pre className="text-[12px] leading-relaxed font-jetbrains text-[var(--color-text-soft)] whitespace-pre-wrap" role="region" aria-label="About object source code">
            <code>
              {`const me = {`}\n
              {aboutLines.slice(0, visibleCount).map(l => (
                <span key={l.id} className="block opacity-0 animate-[fadeIn_0.6s_forwards] will-change-transform [animation-delay:calc(var(--line-index)*40ms)]" style={{ '--line-index': l.id } as React.CSSProperties}>
                  <span className="text-[var(--color-accent-warm)]"> {l.content.split(":")[0]}:</span>
                  {l.content.substring(l.content.indexOf(":") + 1)}
                </span>
              ))}
              {visibleCount >= aboutLines.length && <span>{`};`}</span>}
            </code>
          </pre>
          <style jsx>{`
            @keyframes fadeIn { from { transform: translateX(4px); opacity: 0 } to { transform: translateX(0); opacity: 1 } }
          `}</style>
        </div>
        <div className="mt-12 grid md:grid-cols-3 gap-8 text-xs text-[var(--color-text-faint)]">
          <div className="space-y-2">
            <div className="text-[var(--color-text-soft)] font-medium tracking-tight">Principles</div>
            <ul className="space-y-1">
              <li>Ship foundations first</li>
              <li>Design for longevity</li>
              <li>Reduce visual noise</li>
              <li>Earn aesthetic impact</li>
            </ul>
          </div>
          <div className="space-y-2">
            <div className="text-[var(--color-text-soft)] font-medium tracking-tight">Currently Building</div>
            <ul className="space-y-1">
              <li>Fast product scaffolds</li>
              <li>Edge-native tooling</li>
              <li>Composable design kit</li>
            </ul>
          </div>
          <div className="space-y-2">
            <div className="text-[var(--color-text-soft)] font-medium tracking-tight">Meta</div>
            <ul className="space-y-1">
              <li>Refining writing cadence</li>
              <li>Exploring AI pairing modes</li>
              <li>Curating small bets</li>
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
