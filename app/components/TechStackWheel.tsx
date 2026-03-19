"use client";

import React from "react";

export default function TechStackWheel({
  items = ["React", "Next", "Node", "Mongo", "AWS", "Docker", "GitHub"],
  size = 144,
}: {
  items?: string[];
  size?: number;
}) {
  const count = Math.min(items.length, 8);

  return (
    <div className="flex items-center justify-center">
      <div className="relative" style={{ width: size, height: size }}>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="orbit-ring rounded-full" style={{ width: size, height: size }} />
          <div className="absolute text-sm font-medium text-slate-700">Tech Stack</div>
        </div>

        <div className="orbit absolute inset-0">
          {items.slice(0, count).map((tag, idx) => {
            const angle = (idx / count) * Math.PI * 2;
            const cx = 50 + Math.cos(angle) * 42;
            const cy = 50 + Math.sin(angle) * 42;
            return (
              <div
                key={tag}
                className="orbit-item absolute"
                style={{ left: `${cx}%`, top: `${cy}%`, transform: "translate(-50%, -50%)" }}
              >
                <div className="icon-inner h-9 w-9 rounded-full bg-white text-[10px] flex items-center justify-center text-slate-700 border border-slate-200 shadow-sm hover:scale-110 transition-transform">
                  {tag.replace(/\W/g, "").slice(0, 3)}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
