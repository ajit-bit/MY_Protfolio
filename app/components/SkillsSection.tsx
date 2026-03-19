"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { skillsData, type SkillCategory } from "@/data/skills";

export default function SkillsSection() {
  const [index, setIndex] = useState(0);

  const prev = () =>
    setIndex((i) => (i - 1 + skillsData.length) % skillsData.length);
  const next = () =>
    setIndex((i) => (i + 1) % skillsData.length);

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
            {skillsData.map((category, i) => {
              const offset = i - index;
              const isActive = offset === 0;

              return (
                <motion.div
                  key={category.id}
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
                  <PlayingCard {...category} />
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
  description,
  icon,
  color,
  skills,
  highlights,
}: SkillCategory) {
  const Icon = icon;
  return (
    <div className={`relative h-full w-full rounded-[1.6rem] bg-gradient-to-br ${color.bg} via-slate-900/80 to-black border ${color.border} overflow-hidden`}>
      {/* Gloss Reflection */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-40 pointer-events-none" />

      <div className="relative z-10 flex h-full flex-col">
        {/* Header */}
        <div className={`flex items-center gap-3 ${color.text}`}>
          <div className={`rounded-xl ${color.hover} p-3`}>
            <Icon className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-semibold tracking-wide">
              {title}
            </h3>
            <p className="text-xs opacity-80 mt-1">{description}</p>
          </div>
        </div>

        {/* Divider */}
        <div className={`my-4 h-px bg-gradient-to-r from-sky-500/50 via-transparent to-transparent`} />

        {/* Skills */}
        <div className="flex-1 overflow-y-auto">
          <div className="flex flex-wrap gap-2">
            {skills.slice(0, 8).map((skill) => (
              <span
                key={skill.name}
                className={`rounded-full bg-black/40 px-3 py-1 text-xs text-slate-200 border border-white/10`}
              >
                {skill.name}
              </span>
            ))}
            {skills.length > 8 && (
              <span className="rounded-full bg-black/40 px-3 py-1 text-xs text-slate-400 border border-white/10">
                +{skills.length - 8} more
              </span>
            )}
          </div>
        </div>

        {/* Highlights */}
        {highlights && highlights.length > 0 && (
          <div className="mt-4">
            <div className="flex flex-wrap gap-1">
              {highlights.slice(0, 2).map((highlight, idx) => (
                <span
                  key={idx}
                  className={`text-xs ${color.text} opacity-70`}
                >
                  • {highlight.length > 30 ? highlight.substring(0, 30) + "..." : highlight}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
