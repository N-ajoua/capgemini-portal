import TiltCard from "./TiltCard";
import React from "react";
import {
  BriefcaseBusiness,
  FileText,
  MessageCircle,
  Sparkles,
  Bell,
  Wand2,
  User,
  Upload,
  Globe,
  BadgeCheck,
  Radar,
  Zap,
  ArrowRight,
  ChevronLeft,
} from "lucide-react";

export default function Features({ onBack, onCandidate, onRH }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-transparent">
      <div className="pointer-events-none absolute inset-0 bg-white/20 backdrop-blur-[2px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-16">
        {/* Top bar */}
        <div className="mb-10 flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            className="
              group inline-flex items-center gap-2
              rounded-full bg-white/70 backdrop-blur
              px-4 py-2 text-sm font-semibold text-slate-700
              shadow-[0_10px_30px_rgba(0,0,0,0.06)]
              ring-1 ring-slate-200/70
              transition
              hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_18px_50px_rgba(0,0,0,0.10)]
            "
          >
            <ChevronLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
            Retour
          </button>

          <div
            className="
              inline-flex items-center gap-2
              rounded-full bg-white/70 backdrop-blur
              px-4 py-2 text-xs font-semibold text-slate-700
              ring-1 ring-slate-200/70
              shadow-[0_10px_30px_rgba(0,0,0,0.06)]
            "
          >
            <Sparkles className="h-4 w-4 text-amber-500" />
            IA • Portail Capgemini • Espaces dédiés
          </div>
        </div>

        {/* Header */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900">
            Choisissez votre{" "}
            <span className="bg-[linear-gradient(90deg,#6C63FF_5%,#00A3E0_50%,#00A3E0_100%)] bg-clip-text text-transparent">
              espace
            </span>
          </h1>
          <p className="mt-4 text-slate-600">
            Deux parcours, une seule mission : connecter les talents avec une
            expérience IA premium.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* RH */}
          <SpaceCard
            badge="Espace prioritaire"
            badgeTone="violet"
            title="Recruteur RH"
            subtitle="Intelligence artificielle au service du recrutement."
            icon={<BriefcaseBusiness className="h-6 w-6 text-white" />}
            accentGradient="bg-[linear-gradient(135deg,#6C63FF_0%,#3B82F6_45%,#00A3E0_100%)]"
            borderGlow="before:from-[#6C63FF]/25 before:via-[#3B82F6]/20 before:to-[#00A3E0]/25"
            buttonGradient="bg-[linear-gradient(90deg,#6C63FF_5%,#00A3E0_50%,#00A3E0_100%)]"
            railGradient="bg-[linear-gradient(180deg,#6C63FF_0%,#3B82F6_45%,#00A3E0_100%)]"
            items={[
              {
                icon: <FileText className="h-5 w-5" />,
                label: "Parsing CV multilingue",
                bg: "bg-[linear-gradient(135deg,#60A5FA_0%,#2563EB_55%,#00A3E0_100%)]",
              },
              {
                icon: <MessageCircle className="h-5 w-5" />,
                label: "Chatbot RH intelligent",
                bg: "bg-[linear-gradient(135deg,#93C5FD_0%,#3B82F6_45%,#1D4ED8_100%)]",
              },
              {
                icon: <Radar className="h-5 w-5" />,
                label: "Matching & scoring avancé",
                bg: "bg-[linear-gradient(135deg,#00A3E0_0%,#0EA5E9_55%,#2563EB_100%)]",
              },
              {
                icon: <Bell className="h-5 w-5" />,
                label: "Notifications temps réel",
                bg: "bg-[linear-gradient(135deg,#38BDF8_0%,#3B82F6_55%,#1E40AF_100%)]",
              },
              {
                icon: <Wand2 className="h-5 w-5" />,
                label: "Génération d’annonces & contrats",
                bg: "bg-[linear-gradient(135deg,#7DD3FC_0%,#2563EB_55%,#00A3E0_100%)]",
              },
            ]}
            buttonText="Accéder à l’espace RH"
            // ✅ ACTION RH
            onAction={() => {
              if (typeof onRH === "function") onRH();
            }}
          />

          {/* Candidat */}
          <SpaceCard
            badge="Accès candidat"
            badgeTone="cyan"
            title="Candidat"
            subtitle="Valorisez votre profil et accélérez votre carrière."
            icon={<User className="h-6 w-6 text-white" />}
            accentGradient="bg-[linear-gradient(135deg,#00A3E0_0%,#3B82F6_55%,#00A3E0_100%)]"
            borderGlow="before:from-[#00A3E0]/25 before:via-[#3B82F6]/18 before:to-[#00A3E0]/25"
            buttonGradient="bg-[linear-gradient(90deg,#00A3E0_0%,#3B82F6_50%,#00A3E0_100%)]"
            railGradient="bg-[linear-gradient(180deg,#00A3E0_0%,#38BDF8_55%,#2563EB_100%)]"
            items={[
              {
                icon: <Upload className="h-5 w-5" />,
                label: "Import CV instantané",
                bg: "bg-[linear-gradient(135deg,#00A3E0_0%,#38BDF8_55%,#2563EB_100%)]",
              },
              {
                icon: <Globe className="h-5 w-5" />,
                label: "Multi-langues",
                bg: "bg-[linear-gradient(135deg,#60A5FA_0%,#00A3E0_55%,#1D4ED8_100%)]",
              },
              {
                icon: <BadgeCheck className="h-5 w-5" />,
                label: "Score personnel",
                bg: "bg-[linear-gradient(135deg,#93C5FD_0%,#3B82F6_50%,#00A3E0_100%)]",
              },
              {
                icon: <Radar className="h-5 w-5" />,
                label: "Suivi en direct",
                bg: "bg-[linear-gradient(135deg,#38BDF8_0%,#0EA5E9_55%,#1D4ED8_100%)]",
              },
              {
                icon: <Zap className="h-5 w-5" />,
                label: "Matching rapide",
                bg: "bg-[linear-gradient(135deg,#00A3E0_0%,#3B82F6_50%,#2563EB_100%)]",
              },
            ]}
            buttonText="Démarrer mon profil"
            // ✅ ACTION CANDIDAT
            onAction={() => {
              if (typeof onCandidate === "function") onCandidate();
            }}
          />
        </div>
      </div>

      <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-gradient-to-br from-[#6C63FF]/10 to-[#00A3E0]/10 blur-3xl" />
      <div className="pointer-events-none absolute top-24 -left-24 h-64 w-64 rounded-full bg-gradient-to-br from-[#00A3E0]/10 to-[#3B82F6]/10 blur-3xl" />
    </div>
  );
}

function SpaceCard({
  badge,
  badgeTone,
  title,
  subtitle,
  icon,
  accentGradient,
  borderGlow,
  buttonGradient,
  railGradient,
  items,
  buttonText,
  onAction,
}) {
  const badgeStyles =
    badgeTone === "violet"
      ? "bg-violet-600/10 text-violet-700 ring-violet-200/70"
      : "bg-cyan-600/10 text-cyan-700 ring-cyan-200/70";

  const glowRGBA = badgeTone === "violet" ? "108,99,255" : "0,163,224";

  return (
    <TiltCard className="w-full block">
      <div
        className={[
          "group card-float relative overflow-hidden rounded-3xl bg-white/72 backdrop-blur-xl shimmer-auto",
          "ring-1 ring-slate-200/70",
          "shadow-[0_22px_90px_rgba(2,6,23,0.10)]",
          "transition-all duration-500 ease-out",
          "hover:-translate-y-2 hover:shadow-[0_38px_140px_rgba(2,6,23,0.14)]",
          "before:absolute before:inset-0 before:rounded-3xl before:p-[1px] before:content-['']",
          "before:bg-gradient-to-br",
          borderGlow,
          "before:opacity-0 before:transition-opacity before:duration-500",
          "hover:before:opacity-100",
        ].join(" ")}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(700px circle at 50% 30%, rgba(${glowRGBA},0.18), transparent 60%)`,
          }}
        />

        <div className="pointer-events-none absolute inset-y-0 left-0 w-[6px]">
          <div
            className={["absolute inset-0 rounded-r-full", railGradient].join(
              " ",
            )}
          />
          <div
            className={[
              "absolute inset-0 rounded-r-full",
              railGradient,
              "opacity-85",
              "transition-opacity duration-500",
              "group-hover:opacity-100",
              "animate-[railPulse_3.2s_ease-in-out_infinite]",
            ].join(" ")}
          />
          <div
            className={[
              "absolute -inset-y-10 -left-6 w-24 blur-2xl",
              railGradient,
              "opacity-20 transition-opacity duration-500",
              "group-hover:opacity-45",
              "animate-[railGlow_3.2s_ease-in-out_infinite]",
            ].join(" ")}
          />
        </div>

        <div className="relative z-10 rounded-3xl bg-white/70 p-7 pl-8">
          <div className="flex items-start justify-between gap-4">
            <div
              className={`inline-flex items-center rounded-full px-4 py-2 text-xs font-semibold ring-1 ${badgeStyles}`}
            >
              {badge}
            </div>

            <div className="relative">
              <div
                className={[
                  "relative grid h-14 w-14 place-items-center rounded-2xl",
                  accentGradient,
                  "shadow-[0_18px_55px_rgba(2,6,23,0.20)]",
                  "transition-transform duration-500",
                  "group-hover:rotate-[8deg] group-hover:scale-[1.06]",
                ].join(" ")}
              >
                {icon}
              </div>
            </div>
          </div>

          <h2 className="mt-6 text-3xl font-extrabold tracking-tight text-slate-900">
            {title}
          </h2>
          <p className="mt-2 text-slate-600">{subtitle}</p>

          <div className="mt-6 space-y-3">
            {items.map((it, idx) => (
              <div
                key={idx}
                className="
                  flex items-center gap-3 rounded-2xl
                  bg-white/60 px-4 py-3
                  ring-1 ring-slate-200/70
                  shadow-[0_10px_25px_rgba(0,0,0,0.04)]
                "
              >
                <span
                  className={[
                    "grid h-9 w-9 place-items-center rounded-xl text-white",
                    it.bg,
                  ].join(" ")}
                >
                  {React.cloneElement(it.icon, {
                    className: "h-5 w-5 text-white",
                  })}
                </span>
                <span className="font-medium text-slate-700">{it.label}</span>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onAction?.()}
            className={[
              "mt-7 w-full group/btn relative overflow-hidden rounded-2xl px-5 py-4",
              "text-base font-semibold text-white",
              buttonGradient,
              "shadow-[0_18px_60px_rgba(0,0,0,0.16)]",
              "transition-all duration-500 ease-out",
              "hover:-translate-y-0.5 hover:shadow-[0_30px_100px_rgba(0,0,0,0.22)]",
              "active:translate-y-0.5",
            ].join(" ")}
          >
            <span className="relative z-10 inline-flex items-center justify-center gap-2">
              {buttonText}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
            </span>
          </button>
        </div>

        <style>{`
          @keyframes railPulse {
            0%, 100% { filter: brightness(1); transform: scaleY(1); }
            50% { filter: brightness(1.35); transform: scaleY(1.06); }
          }
          @keyframes railGlow {
            0%, 100% { opacity: 0.18; }
            50% { opacity: 0.42; }
          }
          @keyframes cardFloat {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-6px); }
          }
          .card-float { animation: cardFloat 6s ease-in-out infinite; }
        `}</style>
      </div>
    </TiltCard>
  );
}
