import { Container } from '../ui/Container';

export function Hero() {
  return (
    <section id="hero" className="hero-wrap hero-noise relative flex items-center justify-center min-h-[100dvh] snap-start">
      <div className="hero-accent" />
      <Container className="relative flex flex-col items-center text-center gap-10 pt-24 pb-16">
        <div className="space-y-8">
          <div className="fade-up [animation-delay:40ms] text-base md:text-xl tracking-wide text-[var(--color-text)] font-cannon-regular">Hello my name is</div>
          <h1 className="fade-up heading-display font-cannon-black leading-[0.82] text-[clamp(3.4rem,11vw,7.5rem)] text-[var(--color-text)]">
            JULIUS SALIM
          </h1>
          <div className="fade-up [animation-delay:180ms] flex flex-wrap items-center justify-center gap-4 text-lg md:text-xl font-cannon-regular text-[var(--color-text)]">
            <span className="opacity-90">Tech Enthusiast</span>
            <span className="text-lg leading-none select-none">✦</span>
            <span className="opacity-90">Software Engineer</span>
          </div>
        </div>
        <a href="#projects" className="fade-up [animation-delay:320ms] group flex flex-col items-center gap-1 text-[var(--color-text)] mt-4" aria-label="Scroll to projects">
          <span className="chevrons relative flex flex-col leading-none">
            <svg className="w-6 h-6 text-[var(--color-text)] opacity-80 group-hover:opacity-100 transition-opacity chevron chevron-first" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6"/></svg>
            <svg className="w-6 h-6 text-[var(--color-text)] opacity-60 group-hover:opacity-90 transition-opacity chevron chevron-second" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6"/></svg>
          </span>
        </a>
      </Container>
    </section>
  );
}
