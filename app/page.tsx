import { Hero } from "../components/Hero";
import { NavBar } from "../components/NavBar";
import { Container } from "../components/Container";
import { AboutConsole } from "../components/AboutConsole";
import { Projects } from "../components/Projects";

export default function Home() {
  return (
  <div className="font-sans min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]">
      <NavBar />
      <main>
        <Hero />
        <section id="about-me" className="pb-40">
          <Container className="space-y-8">
            <span className="text-[var(--color-text)] font-jetbrains text-2xl font-">console.about(me)</span>
            <div className="text-[var(--color-text)] leading-relaxed text-xl text-justify flex flex-col gap-2">
              <p>
                Hi, I'm Julius — a software engineer who enjoys turning ideas into efficient and user-friendly applications. I've worked across both front-end and back-end, with experience ranging from JavaScript and modern frameworks like React and Next.js, to back-end development with Node.js, Express, and Java Spring. I also like exploring cloud platforms and databases, where I’ve tinkered with tools like Vercel, Supabase, and a mix of relational databases.
              </p>
              <p>
                Professionally, I contribute to enterprise-scale systems at
                {" "}
                <a
                  href="https://www.bca.co.id"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center hover:text-[var(--color-accent-warm)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-bg)] rounded-[var(--radius-xs)]"
                >
                  <span className="underline decoration-[var(--color-border-strong)] underline-offset-4">BCA</span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 12 12"
                    className="inline-block w-[0.6em] h-[0.6em]"
                    fill="none"
                  >
                    <path d="M4 8L9 3M6 3h3v3" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
                , working across both backend services and frontend applications that serve millions of users daily.
              </p>
              <p>
                Personally, I love experimenting with smaller projects that let me learn, break, and rebuild. Outside of coding, you'll find me keeping up with tech trends, sketching new ideas, or just enjoying coffee while thinking about what to build next.
              </p>
            </div>
          </Container>
        </section>
        <Projects />
        
      </main>
  <footer className="border-t border-[var(--color-border)] py-10 text-xs text-[var(--color-text-faint)]">
        <Container className="flex flex-col sm:flex-row gap-4 sm:items-center justify-between">
          <div>© {new Date().getFullYear()} Julius Salim. All rights reserved.</div>
          <div className="flex gap-4">
            <a href="#hero" className="hover:text-[var(--color-text)]">Top</a>
            <a href="#projects" className="hover:text-[var(--color-text)]">Projects</a>
            <a href="#contact" className="hover:text-[var(--color-text)]">Contact</a>
          </div>
        </Container>
      </footer>
    </div>
  );
}
