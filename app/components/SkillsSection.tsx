"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
  Layers,
  Server,
  Cloud,
  Wrench,
  Cpu,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const deck = [
  {
    title: "Frontend",
    icon: <Layers />,
    items: ["HTML", "CSS", "JS", "TS", "React", "Next.js", "React Native", "Tailwind"],
  },
  {
    title: "Backend",
    icon: <Server />,
    items: ["Node", "Express", "Java", "Python", "PHP", "Flask", "FastAPI"],
  },
  {
    title: "APIs",
    icon: <Cloud />,
    items: ["REST", "JWT", "OAuth", "Webhooks", "Twilio", "Firebase API"],
  },
  {
    title: "Tools",
    icon: <Wrench />,
    items: ["Git", "GitHub", "MongoDB", "Postgres", "MySQL", "Firebase"],
  },
  {
    title: "Core",
    icon: <Cpu />,
    items: ["DSA", "System Design", "Testing", "Problem Solving", "Scalability"],
  },
];

export default function SkillsSection() {
  const [index, setIndex] = useState(0);

  const prev = () =>
    setIndex((i) => (i - 1 + deck.length) % deck.length);
  const next = () =>
    setIndex((i) => (i + 1) % deck.length);

  return (
    <section
      id="skills"
      className="snap-center shrink-0 h-full w-full bg-slate-950/60"
    >
      <div className="mx-auto flex h-full max-w-6xl flex-col items-center justify-center px-4 md:px-6 pb-24">
        <h2 className="text-center text-3xl font-semibold text-sky-400 md:text-4xl">
          Skills & Technologies
        </h2>
        <p className="mt-2 text-sm text-slate-400">
          Swipe through my skill deck
        </p>

        <div className="relative mt-16 h-[420px] w-[280px] sm:h-[460px] sm:w-[320px]">
          <AnimatePresence>
            {deck.map((card, i) => {
              const offset = i - index;
              const isActive = offset === 0;

              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{
                    opacity: 1,
                    scale: isActive ? 1 : 0.92,
                    x: offset * 45,
                    y: offset * 8,
                    rotateZ: offset * 3,
                    zIndex: 50 - Math.abs(offset),
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ type: "spring", stiffness: 260, damping: 22 }}
                  drag={isActive ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -100) next();
                    if (info.offset.x > 100) prev();
                  }}
                  whileHover={{
                    rotateX: 8,
                    rotateY: -8,
                    scale: 1.03,
                  }}
                  style={{ transformStyle: "preserve-3d" }}
                  className="absolute inset-0 cursor-grab active:cursor-grabbing rounded-[1.6rem] border border-white/15 bg-white/5 backdrop-blur-xl p-6 shadow-[0_15px_60px_rgba(56,189,248,0.25)]"
                >
                  <PlayingCard {...card} />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        <div className="mt-10 flex gap-6">
          <button
            onClick={prev}
            className="rounded-full border border-slate-700 bg-slate-900 p-3 hover:border-sky-400 hover:text-sky-400 transition"
          >
            <ChevronLeft />
          </button>
          <button
            onClick={next}
            className="rounded-full border border-slate-700 bg-slate-900 p-3 hover:border-sky-400 hover:text-sky-400 transition"
          >
            <ChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
}

/* ---------------- PLAYING CARD ---------------- */

function PlayingCard({
  title,
  icon,
  items,
}: {
  title: string;
  icon: React.ReactNode;
  items: string[];
}) {
  return (
    <div className="relative h-full w-full rounded-[1.6rem] bg-gradient-to-br from-slate-900/70 via-slate-900/80 to-black border border-white/10 overflow-hidden">
      {/* Gloss Reflection */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-40 pointer-events-none" />

      <div className="relative z-10 flex h-full flex-col">
        {/* Header */}
        <div className="flex items-center gap-3 text-sky-400">
          <div className="rounded-xl bg-sky-500/15 p-3">
            {icon}
          </div>
          <h3 className="text-xl font-semibold tracking-wide">
            {title}
          </h3>
        </div>

        {/* Divider */}
        <div className="my-4 h-px bg-gradient-to-r from-sky-500/50 via-transparent to-transparent" />

        {/* Skills */}
        <div className="flex flex-wrap gap-2">
          {items.map((item) => (
            <span
              key={item}
              className="rounded-full bg-black/40 px-3 py-1 text-xs text-slate-200 border border-white/10"
            >
              {item}
            </span>
          ))}
        </div>

        
      </div>
    </div>
  );
}
