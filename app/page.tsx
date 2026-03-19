"use client";

import SkillsSection from "./components/SkillsSection";
import ProjectSection from "./components/ProjectSection";
import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  Github,
  Linkedin,
  Mail,
} from "lucide-react";

/* ---------------- NAV SECTIONS ---------------- */

const sections = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
];

/* ---------------- PAGE ---------------- */

export default function HomePage() {
  const [activeSection, setActiveSection] = useState<string>("about");
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const ids = sections.map((s) => s.id);

    const handleScroll = () => {
      const { scrollLeft, offsetWidth } = container;
      if (offsetWidth === 0) return;
      const index = Math.round(scrollLeft / offsetWidth);
      const id = ids[index] ?? ids[0];
      setActiveSection(id);
    };

    container.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => container.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="h-screen w-screen overflow-hidden bg-grid bg-radial text-slate-100">
      <div
        ref={scrollContainerRef}
        className="flex h-full w-full snap-x snap-mandatory scroll-smooth overflow-x-auto overflow-y-hidden no-scrollbar"
      >
        <About />
        <SkillsSection />
        <ProjectSection />
      </div>

      <BottomNav activeSection={activeSection} />
    </main>
  );
}

/* ---------------- ABOUT (HERO + ABOUT MERGED) ---------------- */

function About() {
  return (
    <section id="about" className="snap-center shrink-0 h-full w-full relative">
      <div className="relative mx-auto flex h-full max-w-6xl flex-col items-center justify-center px-4 md:px-6">

        {/* Floating glows */}
        <div className="pointer-events-none absolute -left-40 top-10 h-64 w-64 rounded-full bg-sky-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-40 bottom-0 h-64 w-64 rounded-full bg-cyan-500/20 blur-3xl" />

        <div className="grid gap-10 md:grid-cols-2 items-center">

          {/* TEXT */}
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.3em] text-sky-400">
              Hi, I&apos;m Ajit
            </p>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              <span className="block text-slate-300">Full Stack</span>
              <span className="block bg-gradient-to-r from-sky-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
                Developer
              </span>
            </h1>

            <p className="mt-6 text-slate-300 text-sm md:text-base leading-relaxed">
              B.Tech IT student at{" "}
              <span className="text-sky-400">
                K.J. Somaiya College of Engineering
              </span>
              , building scalable full-stack applications using the MERN stack,
              strong fundamentals in DSA, and clean software architecture.
            </p>

            <p className="mt-4 text-slate-400 text-sm md:text-base leading-relaxed">
              Internships at KJSCE, Pragati.TSP, and Suvidha Foundation helped me
              gain real-world experience in backend systems, AI-powered tools,
              and production-grade deployments.
            </p>

            
            {/* SOCIAL ICONS */}
            <div className="mt-10 flex gap-5 text-slate-400">
              <SocialIcon href="https://github.com/ajit-bit">
                <Github className="h-5 w-5" />
              </SocialIcon>
              <SocialIcon href="https://www.linkedin.com/in/ajit-pillai-53a43133b/">
                <Linkedin className="h-5 w-5" />
              </SocialIcon>
              <SocialIcon href="mailto:pillaiajit06@gmail.com">
                <Mail className="h-5 w-5" />
              </SocialIcon>
            </div>
          </div>

          {/* IMAGE */}
          <div className="flex justify-center">
            <div className="relative h-[280px] w-[230px] md:h-[340px] md:w-[280px] overflow-hidden rounded-[2rem] border border-slate-700 bg-slate-900/70 shadow-[0_0_60px_rgba(56,189,248,0.25)] hover:-translate-y-2 transition">
              <div className="absolute inset-0 bg-gradient-to-br from-sky-500/10 via-transparent to-transparent" />
              <img
                src="/profile.jpg"
                alt="Ajit Pillai"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

/* ---------------- SOCIAL ICON ---------------- */

function SocialIcon({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="rounded-full border border-slate-700/80 bg-slate-900/60 p-2 transition-all hover:-translate-y-1 hover:border-sky-400 hover:text-sky-400 hover:shadow-neon"
    >
      {children}
    </a>
  );
}

/* ---------------- BOTTOM NAV ---------------- */

function BottomNav({ activeSection }: { activeSection: string }) {
  const handleScroll = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  };

  return (
    <nav className="fixed bottom-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
      <div className="pointer-events-auto flex w-full max-w-[480px] items-center justify-between rounded-full border border-slate-700 bg-slate-900/90 shadow-[0_8px_36px_rgba(2,6,23,0.85)] backdrop-blur px-4 h-12">
        {sections.map((section) => {
          const isActive = activeSection === section.id;

          return (
            <button
              key={section.id}
              onClick={() => handleScroll(section.id)}
              className={`rounded-full px-4 py-1.5 min-w-[90px] text-sm text-center transition ${
                isActive
                  ? "bg-sky-500 text-slate-950 shadow-neon"
                  : "text-slate-300 hover:bg-sky-500/20 hover:text-sky-200"
              }`}
            >
              {section.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
