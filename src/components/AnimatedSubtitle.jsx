import React, { useMemo } from "react";

export default function AnimatedSubtitle({ text }) {
  const chars = useMemo(() => Array.from(text), [text]);

  return (
    <span className="subtitle-wrap" aria-label={text}>
      {chars.map((ch, i) => (
        <span
          key={i}
          className="subtitle-char"
          style={{ "--d": `${i * 0.06}s` }}
        >
          {ch}
        </span>
      ))}
    </span>
  );
}
