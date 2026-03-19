"use client";

import React from "react";
import { motion } from "framer-motion";
import TechStackWheel from "./TechStackWheel";

const reveal = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 120, damping: 18 } },
};

export default function ProjectCard({ project, index }: { project: any; index: number }) {
  const isLeft = index % 2 === 0;

  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={reveal}
      className="mx-auto w-full max-w-5xl"
    >
      <motion.div whileHover={{ y: -6, scale: 1.01 }} transition={{ type: "spring", stiffness: 200 }} className={`group relative grid gap-6 rounded-2xl p-6 md:p-8 bg-slate-900/70 backdrop-blur border border-slate-700/80 shadow-[0_0_30px_rgba(56,189,248,0.2)] hover:shadow-[0_0_40px_rgba(56,189,248,0.35)] transition-shadow ${isLeft ? "md:grid-cols-2" : "md:grid-cols-2 md:grid-flow-col-dense"}`}>
        {/* Image */}
        <div className={`relative overflow-hidden rounded-xl ${isLeft ? "md:col-start-1" : "md:col-start-2"}`}>
          <motion.img src={project.image ?? "/profile.jpg"} alt={project.title} className="h-60 w-full object-cover rounded-xl shadow-lg float" whileHover={{ scale: 1.03 }} animate={{ y: [0, -6, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} />
        </div>

        {/* Content */}
        <div className="flex flex-col justify-between md:py-2">
          <div>
            <h3 className="text-2xl font-extrabold text-sky-300">{project.title}</h3>
            <p className="mt-3 text-slate-300">{project.desc}</p>

            <div className="mt-6 space-y-3">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-sky-400">Key Features</h4>
              <ul className="space-y-2">
                {(project.features ?? ["Responsive UI", "Fast SSR", "Clean APIs"]).map((f: string) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-slate-300">
                    <span className="mt-1 inline-flex h-4 w-4 items-center justify-center rounded-full bg-sky-500/80 text-white text-[10px]">✓</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between md:justify-end gap-4">
            <TechStackWheel items={project.tags} />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
