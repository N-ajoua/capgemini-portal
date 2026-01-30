// TiltCard.jsx
import React, { useEffect, useRef, useState } from "react";

export default function TiltCard({
  children,
  className = "",
  maxTilt = 10,
  scale = 1.02,
}) {
  const ref = useRef(null);
  const rafRef = useRef(null);

  const [style, setStyle] = useState({
    transform: "perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)",
  });

  const [spot, setSpot] = useState({
    opacity: 0,
    x: "50%",
    y: "50%",
  });

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    // ✅ safety: éviter division par 0
    if (!rect.width || !rect.height) return;

    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotX = (0.5 - py) * maxTilt;
    const rotY = (px - 0.5) * maxTilt;

    const sx = `${Math.round(px * 100)}%`;
    const sy = `${Math.round(py * 100)}%`;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      setStyle({
        transform: `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(${scale})`,
      });
      setSpot({ opacity: 1, x: sx, y: sy });
    });
  };

  const onLeave = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    setStyle({
      transform: "perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)",
    });
    setSpot((s) => ({ ...s, opacity: 0 }));
  };

  // ✅ cleanup: éviter un RAF pending si le composant se démonte
  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={[
        "relative transform-gpu will-change-transform",
        "transition-transform duration-300 ease-out",
        className,
      ].join(" ")}
      style={style}
    >
      {/* Spotlight overlay */}
      <div
        className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300"
        style={{
          opacity: spot.opacity,
          background: `radial-gradient(600px circle at ${spot.x} ${spot.y}, rgba(0,163,224,0.18), transparent 55%)`,
        }}
      />

      {children}
    </div>
  );
}
