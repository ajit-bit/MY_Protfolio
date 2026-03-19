"use client";

import React from "react";
import ProjectCard from "./ProjectCard";

import projects from "../../data/projects";

export default function ProjectSection() {
  return (
    <section id="projects" className="snap-center shrink-0 h-full w-full bg-slate-950/60">
      <div className="mx-auto h-full max-w-7xl px-6 py-16 flex flex-col overflow-y-auto pb-24 no-scrollbar">
        <h2 className="text-center text-3xl font-semibold text-sky-400 md:text-4xl">Featured Projects</h2>
        <p className="mt-3 text-center text-sm text-slate-400">Premium showcase with alternating layouts and animated tech stack.</p>

        <div className="mt-12 space-y-12">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
