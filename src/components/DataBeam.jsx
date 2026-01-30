import React from "react";

export default function DataBeam() {
  return (
    <div className="relative mx-auto mt-4 h-6 w-[520px] max-w-[85vw]">
      {/* expanding beam */}
      <div className="beam-expand absolute left-1/2 top-1/2 h-[2px] w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-[#6C63FF] via-[#00A3E0] to-[#6C63FF] opacity-70" />

      {/* soft glow under */}
      <div className="absolute left-1/2 top-1/2 h-[14px] w-full -translate-x-1/2 -translate-y-1/2 blur-xl bg-[#00A3E0]/20" />

      {/* scanline container */}
      <div className="beam-scan absolute left-1/2 top-1/2 h-[2px] w-full -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full">
        <div className="beam-scanline h-full w-[140px] bg-white/70 blur-[1px]" />
      </div>
    </div>
  );
}
