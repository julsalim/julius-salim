"use client";
import Link from 'next/link';
import { useRef, useState, useEffect, useCallback } from 'react';

const links = [
  { href: '/#about-me', label: 'About' },
  { href: '/#projects', label: 'Projects' },
  { href: '/#contact', label: 'Contact' },
];

export function NavBar() {
  const navRef = useRef<HTMLDivElement | null>(null);
  const linksWrapperRef = useRef<HTMLDivElement | null>(null);
  const [targetRect, setTargetRect] = useState<{left:number;width:number}|null>(null); // desired
  const [animRect, setAnimRect] = useState<{left:number;width:number}|null>(null); // animated lerp
  const [isVisible, setIsVisible] = useState(false);
  const lastSourceRef = useRef<'hover' | 'focus' | 'scroll' | null>(null);
  const rafRef = useRef<number | null>(null);
  // no global highlightDims anymore; we measure per-link

  const computeRect = (el: HTMLElement) => {
    if (!linksWrapperRef.current) return null;
    const wrapperBox = linksWrapperRef.current.getBoundingClientRect();
    const box = el.getBoundingClientRect();
    return { left: box.left - wrapperBox.left, width: box.width };
  };

  const updateHighlight = useCallback((el: HTMLElement | null, source: 'hover' | 'focus' | 'scroll') => {
    if (!el) return;
    const r = computeRect(el);
    if (!r) return;
    lastSourceRef.current = source;
    setTargetRect(r);
    setIsVisible(true);
  }, []);

  // Spring-based animation (more fluid & faster catch-up than static lerp)
  useEffect(() => {
    let leftV = 0; // velocity
    let widthV = 0;
    const stiffness = 0.28; // higher = faster
    const damping = 0.68;   // lower = bouncier (0..1)
    const snapEps = 0.25;

    function animate() {
      if (targetRect) {
        setAnimRect(prev => {
          if (!prev) return targetRect; // first frame jump
          let { left, width } = prev;
          // Spring integration (semi-implicit Euler)
            // Left
          const leftForce = (targetRect.left - left) * stiffness;
          leftV = leftV * damping + leftForce;
          left += leftV;
            // Width
          const widthForce = (targetRect.width - width) * (stiffness * 0.9);
          widthV = widthV * damping + widthForce;
          width += widthV;

          if (Math.abs(targetRect.left - left) < snapEps && Math.abs(leftV) < 0.15 &&
              Math.abs(targetRect.width - width) < snapEps && Math.abs(widthV) < 0.15) {
            return targetRect; // snap to target
          }
          // Only trigger re-render if materially changed
          if (Math.abs(left - prev.left) > 0.05 || Math.abs(width - prev.width) > 0.05) {
            return { left, width };
          }
          return prev;
        });
      }
      rafRef.current = requestAnimationFrame(animate);
    }
    rafRef.current = requestAnimationFrame(animate);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [targetRect]);

  useEffect(() => {
    const handleLeave = () => {
      if (lastSourceRef.current === 'hover') {
        // Only hide if hover was the trigger and no focus/scroll owner
        setIsVisible(false);
      }
    };
    const wrapper = linksWrapperRef.current;
    if (wrapper) {
      wrapper.addEventListener('mouseleave', handleLeave);
    }
    return () => {
      if (wrapper) wrapper.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  // Centering handled by static CSS (pill vertically centered with translateY)

  useEffect(() => {
    function handleResize() {
      // Recompute if still have a target element focused/hovered
      const source = lastSourceRef.current;
      if (source && source !== 'scroll') {
        const el = linksWrapperRef.current?.querySelector<HTMLAnchorElement>('a[data-last-hover="true"][data-source="'+source+'"]');
        if (el) updateHighlight(el, source);
      }
    }
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [updateHighlight]);

  // Scroll spy: map ids from hash portion of hrefs
  useEffect(() => {
    const sectionIds = links.map(l => l.href.split('#')[1]).filter(Boolean);
    const sectionEls = sectionIds
      .map(id => document.getElementById(id!))
      .filter((el): el is HTMLElement => !!el);
    if (!sectionEls.length) return;
    let ticking = false;
    const handleScroll = () => {
      if (lastSourceRef.current === 'hover' || lastSourceRef.current === 'focus') return; // user interacting
      if (!ticking) {
        requestAnimationFrame(() => {
          const viewportMid = window.scrollY + window.innerHeight * 0.28; // top bias
          let current: HTMLElement | null = null;
          for (const sec of sectionEls) {
            const rect = sec.getBoundingClientRect();
            const top = rect.top + window.scrollY;
            if (top <= viewportMid) current = sec; else break;
          }
          if (current) {
            const match = linksWrapperRef.current?.querySelector<HTMLAnchorElement>(`a[href*='#${current.id}']`);
            if (match) updateHighlight(match, 'scroll');
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [updateHighlight]);

  return (
    <div className="pointer-events-none fixed top-4 left-0 right-0 z-50 flex justify-center">
      <nav ref={navRef} className="pointer-events-auto relative flex items-center gap-8 px-6 pl-7 pr-7 h-14 rounded-full border border-[color-mix(in_oklab,var(--color-border)_60%,transparent)] bg-[linear-gradient(140deg,rgba(255,255,255,0.08)_0%,rgba(255,255,255,0.02)_100%)] dark:bg-[linear-gradient(140deg,rgba(30,30,30,0.65)_0%,rgba(30,30,30,0.35)_100%)] backdrop-blur-xl shadow-[0_4px_24px_-4px_rgba(0,0,0,0.25),0_1px_0_0_rgba(255,255,255,0.05)_inset] text-sm overflow-hidden">
        <div className="font-semibold tracking-tight text-[var(--color-text)] select-none relative z-10">julsalim<span className="text-[var(--color-accent-warm)]">.</span></div>
  <div ref={linksWrapperRef} className="hidden md:flex items-center gap-2 relative">
          {/* Simple Highlight Pill */}
          {animRect && (
            <div
              className={`nav-liquid-highlight transition-none ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}
              style={{ transform: `translateX(${animRect.left}px)`, width: animRect.width }}
              aria-hidden="true"
            />
          )}
          {links.map(l => (
            <Link
              key={l.href}
              href={l.href}
              onMouseEnter={e => {
                linksWrapperRef.current?.querySelectorAll('a[data-last-hover]')?.forEach(a=>a.removeAttribute('data-last-hover'));
                e.currentTarget.setAttribute('data-last-hover','true');
                e.currentTarget.setAttribute('data-source','hover');
                updateHighlight(e.currentTarget, 'hover');
              }}
              onFocus={e => {
                linksWrapperRef.current?.querySelectorAll('a[data-last-hover]')?.forEach(a=>a.removeAttribute('data-last-hover'));
                e.currentTarget.setAttribute('data-last-hover','true');
                e.currentTarget.setAttribute('data-source','focus');
                updateHighlight(e.currentTarget, 'focus');
              }}
              onBlur={() => {
                if (lastSourceRef.current === 'focus') {
                  lastSourceRef.current = null;
                }
              }}
              className="relative px-4 py-2 rounded-full text-[var(--color-text-soft)] hover:text-[var(--color-text)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-warm)]"
            >
              <span className="relative z-10">{l.label}</span>
            </Link>
          ))}
        </div>
        <div className="md:hidden flex gap-3">
          {/* Future: mobile menu button */}
        </div>
      </nav>
    </div>
  );
}
