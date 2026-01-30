import React, { useState } from "react";

import InteractiveBackground from "./components/InteractiveBackground";
import AnimatedSubtitle from "./components/AnimatedSubtitle";
import DataBeam from "./components/DataBeam";
import Features from "./components/Features";

import CandidateAuth from "./components/CandidateAuth";
import RHAuth from "./components/RHAuth";

import CandidateDashboard from "./components/CandidateDashboard";
import RHDashboard from "./components/RHDashboard";

export default function App() {
  const [phase, setPhase] = useState("hero");

  const titleGradient =
    "bg-[linear-gradient(90deg,#6C63FF_5%,#00A3E0_50%,#00A3E0_100%)] bg-clip-text text-transparent";
  const titleShadow = "drop-shadow-[0_2px_4px_rgba(0,0,0,0.05)]";

  return (
    <div className="relative min-h-screen bg-[#f8fafc] overflow-hidden">
      <InteractiveBackground />

      <div className="relative z-10">
        {/* PAGE 1 : HERO */}
        {phase === "hero" && (
          <section className="min-h-screen px-6">
            <div className="mx-auto flex min-h-screen max-w-[1120px] flex-col items-center justify-center text-center">
              <h1 className="mx-auto font-black tracking-tighter leading-[1.08] overflow-visible">
                <span
                  className={[
                    "block overflow-visible",
                    "text-[40px] leading-[1.08]",
                    "sm:text-[52px] sm:leading-[1.06] sm:whitespace-nowrap",
                    "md:text-[60px] md:leading-[1.06]",
                    "lg:text-[72px] lg:leading-[1.04]",
                    "xl:text-[84px] xl:leading-[1.04]",
                    titleGradient,
                    titleShadow,
                  ].join(" ")}
                >
                  Bienvenue sur Capgemini
                </span>

                <span
                  className={[
                    "block mt-3 overflow-visible",
                    "text-[40px] leading-[1.08]",
                    "sm:text-[52px] sm:leading-[1.06]",
                    "md:text-[60px] md:leading-[1.06]",
                    "lg:text-[72px] lg:leading-[1.04]",
                    "xl:text-[84px] xl:leading-[1.04]",
                    titleGradient,
                    titleShadow,
                  ].join(" ")}
                >
                  Recrutement
                </span>
              </h1>

              <p className="mt-8 text-[11px] sm:text-xs font-bold tracking-[0.42em] uppercase text-[#2F80ED]">
                <AnimatedSubtitle text="LE FUTUR DU RECRUTEMENT COMMENCE ICI" />
              </p>

              <div className="mt-2">
                <DataBeam />
              </div>

              <div className="mt-12">
                <button
                  onClick={() => setPhase("features")}
                  className="
                    group relative rounded-full px-12 py-4
                    text-[15px] sm:text-base font-semibold text-white
                    bg-[linear-gradient(90deg,#6C63FF_5%,#00A3E0_50%,#00A3E0_100%)]
                    bg-[length:220%_220%]
                    shadow-[0_18px_60px_rgba(0,0,0,0.18)]
                    transition-all duration-500 ease-out
                    animate-[ctaIdle_6s_ease-in-out_infinite]
                    hover:animate-none hover:-translate-y-1
                    hover:shadow-[0_28px_80px_rgba(0,163,224,0.35)]
                    hover:bg-[position:100%_50%]
                    active:translate-y-0.5
                    active:shadow-[0_12px_30px_rgba(0,0,0,0.25)]
                    focus:outline-none
                  "
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Commencer
                    <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </button>
              </div>
            </div>
          </section>
        )}

        {/* PAGE 2 : FEATURES */}
        {phase === "features" && (
          <Features
            onBack={() => setPhase("hero")}
            onCandidate={() => setPhase("auth")}
            onRH={() => setPhase("rh_auth")}
          />
        )}

        {/* PAGE 3 : CANDIDAT AUTH */}
        {phase === "auth" && (
          <CandidateAuth
            onBack={() => setPhase("features")}
            onSuccess={() => setPhase("candidate")}
          />
        )}

        {/* PAGE 4 : RH AUTH */}
        {phase === "rh_auth" && (
          <RHAuth
            onBack={() => setPhase("features")}
            onSuccess={() => setPhase("rh")}
          />
        )}

        {/* PAGE 5 : CANDIDATE DASHBOARD */}
        {phase === "candidate" && (
          <CandidateDashboard
            onBack={() => setPhase("features")}
            onLogout={() => setPhase("features")}
          />
        )}

        {/* PAGE 6 : RH DASHBOARD */}
        {phase === "rh" && (
          <RHDashboard
            onBack={() => setPhase("features")}
            onLogout={() => setPhase("features")}
          />
        )}
      </div>
    </div>
  );
}
