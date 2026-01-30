// CandidateDashboard.jsx
import React, { useMemo, useState } from "react";
import {
  LayoutDashboard,
  User,
  Sparkles,
  ClipboardList,
  MessageCircle,
  Settings,
  ChevronLeft,
  Bell,
  Search,
  Upload,
  Wand2,
  ArrowRight,
  FileSignature,
} from "lucide-react";

import CandidateProfile from "./CandidateProfile";
import CandidateMatching from "./CandidateMatching";
import CandidateApplications from "./CandidateApplications";
import CandidateMessages from "./CandidateMessages";
import CandidateContracts from "./CandidateContracts";
import CandidateSettings from "./CandidateSettings";

export default function CandidateDashboard({ onBack, onLogout }) {
  const tabs = useMemo(
    () => [
      {
        key: "home",
        label: "Dashboard",
        icon: <LayoutDashboard className="h-4 w-4" />,
      },
      { key: "profile", label: "Profil", icon: <User className="h-4 w-4" /> },
      {
        key: "matching",
        label: "Matching",
        icon: <Sparkles className="h-4 w-4" />,
      },
      {
        key: "apps",
        label: "Candidatures",
        icon: <ClipboardList className="h-4 w-4" />,
      },
      {
        key: "messages",
        label: "Messages",
        icon: <MessageCircle className="h-4 w-4" />,
      },
      {
        key: "contracts",
        label: "Contrats",
        icon: <FileSignature className="h-4 w-4" />,
      },
      {
        key: "settings",
        label: "Paramètres",
        icon: <Settings className="h-4 w-4" />,
      },
    ],
    [],
  );

  const [active, setActive] = useState("home");
  const [query, setQuery] = useState("");

  // ✅ ÉTAT PROFIL CENTRAL (utilisé par Matching)
  const [profile, setProfile] = useState({
    fullName: "Votre nom",
    headline: "Ex: Frontend React • UI • Tailwind",
    city: "Casablanca",
    skills: ["React", "Tailwind", "JavaScript"],
    cv: null,
  });

  const score = 82;

  return (
    <div className="relative min-h-screen bg-transparent overflow-hidden">
      {/* voile léger */}
      <div className="pointer-events-none absolute inset-0 bg-white/15 backdrop-blur-[1px]" />

      {/* glows bleu/violet soft */}
      <div className="pointer-events-none absolute -top-32 right-[-140px] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(99,102,241,0.18),transparent_60%)] blur-2xl" />
      <div className="pointer-events-none absolute -bottom-40 left-[-160px] h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle_at_35%_40%,rgba(56,189,248,0.16),transparent_62%)] blur-2xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-10">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="group inline-flex items-center gap-2 rounded-full bg-white/75 px-4 py-2 text-sm font-semibold text-slate-700 ring-1 ring-slate-200/70 shadow-sm transition hover:-translate-y-0.5 hover:bg-white"
          >
            <ChevronLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
            Retour
          </button>

          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Notifications"
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/75 ring-1 ring-slate-200/70 shadow-sm transition hover:-translate-y-0.5 hover:bg-white"
            >
              <Bell className="h-5 w-5 text-slate-700" />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-emerald-500" />
            </button>

            {typeof onLogout === "function" && (
              <button
                type="button"
                onClick={onLogout}
                className="rounded-full bg-white/75 px-4 py-2 text-sm font-semibold text-slate-700 ring-1 ring-slate-200/70 shadow-sm transition hover:-translate-y-0.5 hover:bg-white"
              >
                Déconnexion
              </button>
            )}
          </div>
        </div>

        {/* Header */}
        <div className="mt-8 animate-[fadeIn_420ms_ease-out_both]">
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
            Votre espace{" "}
            <span className="bg-[linear-gradient(90deg,#2563EB_0%,#6366F1_55%,#A855F7_100%)] bg-clip-text text-transparent">
              candidat
            </span>
          </h1>

          <p className="mt-2 text-[15px] font-medium text-slate-700">
            Suivi en temps réel, recommandations IA et profil optimisé — sans
            friction.
          </p>

          <div className="mt-5 h-[6px] w-[280px] overflow-hidden rounded-full bg-slate-200/70 ring-1 ring-slate-200/70">
            <div className="h-full w-full bg-[linear-gradient(90deg,#2563EB,#6366F1,#A855F7)] opacity-80" />
            <div className="line-sweep pointer-events-none -mt-[6px] h-[6px] w-[90px] bg-white/70 blur-[1px]" />
          </div>
        </div>

        {/* Search + quick actions */}
        <div className="mt-8 grid gap-4 lg:grid-cols-[1.3fr,0.7fr]">
          <div className="rounded-3xl bg-white/75 backdrop-blur-xl ring-1 ring-slate-200/70 shadow-[0_18px_70px_rgba(2,6,23,0.08)] p-2">
            <div className="flex items-center gap-2 rounded-2xl bg-white/80 px-4 py-3 ring-1 ring-slate-200/70">
              <Search className="h-5 w-5 text-slate-500" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher… (sera branché après)"
                className="w-full bg-transparent text-slate-800 placeholder:text-slate-400 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <QuickAction
              icon={<Upload className="h-5 w-5" />}
              title="Importer CV"
              subtitle="PDF / DOCX"
            />
            <QuickAction
              icon={<Wand2 className="h-5 w-5" />}
              title="Booster profil"
              subtitle="IA"
            />
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-8 rounded-3xl bg-white/75 backdrop-blur-xl ring-1 ring-slate-200/70 shadow-[0_18px_70px_rgba(2,6,23,0.08)] p-2">
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {tabs.map((t) => {
              const isActive = active === t.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setActive(t.key)}
                  className={[
                    "shrink-0 min-w-[150px] rounded-2xl px-4 py-3 text-sm font-semibold ring-1 ring-slate-200/70 transition",
                    isActive
                      ? "bg-white text-slate-900 shadow-sm"
                      : "bg-white/60 text-slate-600 hover:bg-white hover:text-slate-800",
                  ].join(" ")}
                >
                  <span
                    className={[
                      "inline-flex mr-2",
                      isActive ? "text-indigo-600" : "text-slate-400",
                    ].join(" ")}
                  >
                    {t.icon}
                  </span>
                  {t.label}
                  {isActive && (
                    <div className="mt-2 h-[3px] w-full rounded-full bg-[linear-gradient(90deg,#2563EB,#6366F1,#A855F7)]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Content ✅ (corrigé) */}
        <div className="mt-8 animate-[fadeIn_420ms_ease-out_both]">
          {active === "home" && <DashboardHome score={score} />}

          {active === "profile" && (
            <CandidateProfile profile={profile} setProfile={setProfile} />
          )}

          {active === "matching" && (
            <CandidateMatching skills={profile.skills} />
          )}

          {active === "apps" && <CandidateApplications />}

          {active === "messages" && <CandidateMessages />}

          {active === "contracts" && <CandidateContracts />}

          {active === "settings" && <CandidateSettings onLogout={onLogout} />}
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); filter: blur(8px); }
          to   { opacity: 1; transform: translateY(0); filter: blur(0); }
        }
        .line-sweep { animation: sweep 2.6s ease-in-out infinite; }
        @keyframes sweep {
          0%   { transform: translateX(-120%); opacity: 0; }
          20%  { opacity: .65; }
          60%  { opacity: .9; }
          100% { transform: translateX(460%); opacity: 0; }
        }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}

function QuickAction({ icon, title, subtitle }) {
  return (
    <button
      type="button"
      className="group rounded-3xl bg-white/75 backdrop-blur-xl ring-1 ring-slate-200/70 shadow-[0_18px_70px_rgba(2,6,23,0.08)] px-4 py-4 text-left transition hover:-translate-y-1 hover:bg-white"
    >
      <div className="flex items-center gap-3">
        <div className="grid h-11 w-11 place-items-center rounded-2xl text-white bg-[linear-gradient(135deg,#2563EB_0%,#6366F1_55%,#A855F7_100%)] shadow-sm">
          {icon}
        </div>
        <div className="min-w-0">
          <div className="font-extrabold text-slate-900">{title}</div>
          <div className="text-xs font-semibold text-slate-600">{subtitle}</div>
        </div>
      </div>
      <div className="mt-4 h-[3px] w-full rounded-full bg-slate-200/70 overflow-hidden">
        <div className="h-full w-full bg-[linear-gradient(90deg,#2563EB,#6366F1,#A855F7)] opacity-70 transition group-hover:opacity-100" />
      </div>
    </button>
  );
}

function DashboardHome({ score }) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <GlassCard title="Score de profil" subtitle="Complétude + attractivité">
        <div className="text-5xl font-black text-slate-900">{score}</div>
        <div className="mt-4 h-2 rounded-full bg-slate-200/70 overflow-hidden">
          <div
            className="h-full bg-[linear-gradient(90deg,#2563EB,#6366F1,#A855F7)]"
            style={{ width: `${score}%` }}
          />
        </div>
        <button className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold text-white bg-[linear-gradient(90deg,#2563EB,#6366F1,#A855F7)] shadow-sm transition hover:-translate-y-0.5">
          Améliorer mon profil <ArrowRight className="h-4 w-4" />
        </button>
      </GlassCard>

      <GlassCard title="Recommandations IA" subtitle="Basées sur ton profil">
        <div className="text-sm text-slate-600">
          Passe sur l’onglet Matching ✅
        </div>
      </GlassCard>

      <GlassCard title="Suivi" subtitle="Activités récentes">
        <ul className="space-y-3 text-sm text-slate-700">
          <li className="rounded-2xl bg-white/80 px-4 py-3 ring-1 ring-slate-200/70">
            ✅ Profil mis à jour
          </li>
          <li className="rounded-2xl bg-white/80 px-4 py-3 ring-1 ring-slate-200/70">
            🔔 Opportunité recommandée
          </li>
          <li className="rounded-2xl bg-white/80 px-4 py-3 ring-1 ring-slate-200/70">
            💬 Message RH reçu
          </li>
        </ul>
      </GlassCard>
    </div>
  );
}

function GlassCard({ title, subtitle, children }) {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-white/75 backdrop-blur-xl ring-1 ring-slate-200/70 shadow-[0_18px_70px_rgba(2,6,23,0.08)] p-6 transition hover:-translate-y-1 hover:bg-white">
      <div className="pointer-events-none absolute inset-0 opacity-60 bg-[radial-gradient(900px_circle_at_30%_0%,rgba(99,102,241,0.12),transparent_55%)]" />
      <div className="relative">
        <div className="text-sm font-semibold text-slate-600">{subtitle}</div>
        <div className="mt-1 text-xl font-black text-slate-900">{title}</div>
        <div className="mt-5">{children}</div>
      </div>
    </div>
  );
}
