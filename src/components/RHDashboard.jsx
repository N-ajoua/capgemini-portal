import React, { useMemo, useState } from "react";
import {
  LayoutDashboard,
  Briefcase,
  Users,
  KanbanSquare,
  Bot,
  CalendarClock,
  BarChart3,
  Settings,
  ChevronLeft,
  Bell,
  Search,
  Sparkles,
  ArrowRight,
  Plus,
  CheckCircle2,
  Clock,
  XCircle,
} from "lucide-react";

import RecruiterChatbot from "./RecruiterChatbot";

export default function RHDashboard({ onBack, onLogout }) {
  // ---------------- Tabs
  const tabs = useMemo(
    () => [
      {
        key: "chatbot",
        label: "Assistant IA",
        icon: <Bot className="h-4 w-4" />,
      },
      {
        key: "home",
        label: "Dashboard",
        icon: <LayoutDashboard className="h-4 w-4" />,
      },
      {
        key: "offers",
        label: "Offres",
        icon: <Briefcase className="h-4 w-4" />,
      },
      {
        key: "candidates",
        label: "Candidats",
        icon: <Users className="h-4 w-4" />,
      },
      {
        key: "pipeline",
        label: "Pipeline",
        icon: <KanbanSquare className="h-4 w-4" />,
      },
      {
        key: "interviews",
        label: "Entretiens",
        icon: <CalendarClock className="h-4 w-4" />,
      },
      {
        key: "stats",
        label: "Statistiques",
        icon: <BarChart3 className="h-4 w-4" />,
      },
      {
        key: "settings",
        label: "Paramètres",
        icon: <Settings className="h-4 w-4" />,
      },
    ],
    [],
  );

  // ---------------- State
  const [active, setActive] = useState("home");
  const [chatOpen, setChatOpen] = useState(true);
  const [searchText, setSearchText] = useState("");

  // ---------------- Demo data (remplace plus tard par API)
  const offers = useMemo(
    () => [
      {
        id: "O-102",
        title: "Frontend React",
        location: "Casablanca",
        status: "Active",
        required: ["react", "javascript", "tailwind"],
        nice: ["typescript", "testing", "ui"],
        seniority: "junior/mid",
      },
      {
        id: "O-221",
        title: "Data Analyst",
        location: "Rabat",
        status: "Active",
        required: ["sql", "powerbi", "excel"],
        nice: ["python", "dbt", "storytelling"],
        seniority: "junior",
      },
      {
        id: "O-309",
        title: "Cybersecurity Intern",
        location: "Hybrid",
        status: "Draft",
        required: ["linux", "network", "basics"],
        nice: ["audit", "owasp", "scripts"],
        seniority: "intern",
      },
    ],
    [],
  );

  const [candidates, setCandidates] = useState(() => [
    {
      id: "C-001",
      name: "A. El Amrani",
      city: "Casablanca",
      years: 2,
      availabilityDays: 14,
      skills: ["react", "tailwind", "javascript", "ui", "figma", "git"],
      scoreBase: 92,
      stage: "Pré-sélection",
      forOffer: "O-102",
    },
    {
      id: "C-014",
      name: "S. Benslimane",
      city: "Rabat",
      years: 1,
      availabilityDays: 7,
      skills: ["sql", "powerbi", "excel", "reporting", "dashboards"],
      scoreBase: 88,
      stage: "Reçus",
      forOffer: "O-221",
    },
    {
      id: "C-023",
      name: "M. Zahraoui",
      city: "Hybrid",
      years: 0,
      availabilityDays: 3,
      skills: ["linux", "network", "audit", "owasp", "bash"],
      scoreBase: 84,
      stage: "Entretien",
      forOffer: "O-309",
    },
    {
      id: "C-032",
      name: "N. Ait Lhaj",
      city: "Casablanca",
      years: 3,
      availabilityDays: 21,
      skills: ["react", "typescript", "testing", "nextjs", "tailwind"],
      scoreBase: 90,
      stage: "Reçus",
      forOffer: "O-102",
    },
  ]);

  // ✅ Entretiens (demo)
  const [interviews, setInterviews] = useState(() => [
    {
      id: "I-001",
      candidateId: "C-023",
      offerId: "O-309",
      date: "2026-02-02",
      time: "10:30",
      mode: "Visio",
      status: "Planifié",
      notes: "Creuser OWASP + réseau (bases).",
    },
    {
      id: "I-002",
      candidateId: "C-014",
      offerId: "O-221",
      date: "2026-02-03",
      time: "15:00",
      mode: "Présentiel",
      status: "Planifié",
      notes: "Cas pratique dashboard KPI.",
    },
  ]);

  // ✅ le chatbot peut changer le stage
  function handleUpdateCandidateStage(candidateId, stage) {
    setCandidates((prev) =>
      prev.map((c) => (c.id === candidateId ? { ...c, stage } : c)),
    );
  }

  // ---------------- Helpers
  function openChatbot() {
    setChatOpen(true);
    setActive("chatbot");
  }

  // Recherche locale
  const filteredOffers = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    if (!q) return offers;
    return offers.filter(
      (o) =>
        o.id.toLowerCase().includes(q) ||
        o.title.toLowerCase().includes(q) ||
        o.location.toLowerCase().includes(q),
    );
  }, [offers, searchText]);

  const filteredCandidates = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    if (!q) return candidates;
    return candidates.filter(
      (c) =>
        c.id.toLowerCase().includes(q) ||
        c.name.toLowerCase().includes(q) ||
        (c.city || "").toLowerCase().includes(q) ||
        (c.skills || []).some((s) => String(s).toLowerCase().includes(q)),
    );
  }, [candidates, searchText]);

  const filteredInterviews = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    if (!q) return interviews;
    return interviews.filter((it) => {
      const cand = candidates.find((c) => c.id === it.candidateId);
      const off = offers.find((o) => o.id === it.offerId);
      return (
        it.id.toLowerCase().includes(q) ||
        it.status.toLowerCase().includes(q) ||
        it.mode.toLowerCase().includes(q) ||
        (cand?.name || "").toLowerCase().includes(q) ||
        (off?.title || "").toLowerCase().includes(q)
      );
    });
  }, [interviews, searchText, candidates, offers]);

  // ---------------- KPIs & Stats
  const kpis = useMemo(() => {
    const activeOffersCount = offers.filter(
      (o) => o.status === "Active",
    ).length;
    const draftOffersCount = offers.length - activeOffersCount;

    const byStage = candidates.reduce((acc, c) => {
      acc[c.stage] = (acc[c.stage] || 0) + 1;
      return acc;
    }, {});

    const interviewsCount = interviews.length;

    const avgScore =
      Math.round(
        (candidates.reduce((s, c) => s + (Number(c.scoreBase) || 0), 0) /
          Math.max(1, candidates.length)) *
          10,
      ) / 10;

    const skillsCount = candidates
      .flatMap((c) => c.skills || [])
      .reduce((acc, s) => {
        const key = String(s).toLowerCase();
        acc[key] = (acc[key] || 0) + 1;
        return acc;
      }, {});

    const topSkills = Object.entries(skillsCount)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([skill, count]) => ({ skill, count }));

    const candidatesByOffer = offers.map((o) => ({
      offerId: o.id,
      title: o.title,
      count: candidates.filter((c) => c.forOffer === o.id).length,
    }));

    const interviewStatus = interviews.reduce(
      (acc, it) => {
        acc[it.status] = (acc[it.status] || 0) + 1;
        return acc;
      },
      { Planifié: 0, Terminé: 0, Annulé: 0 },
    );

    return {
      activeOffersCount,
      draftOffersCount,
      totalCandidates: candidates.length,
      interviewsCount,
      avgScore,
      byStage,
      topSkills,
      candidatesByOffer,
      interviewStatus,
    };
  }, [offers, candidates, interviews]);

  // ---------------- UI
  return (
    <div className="relative min-h-screen overflow-hidden bg-transparent">
      {/* voile */}
      <div className="pointer-events-none absolute inset-0 bg-white/15 backdrop-blur-[1px]" />

      {/* glows */}
      <div className="pointer-events-none absolute -top-40 right-[-140px] h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(99,102,241,0.20),transparent_60%)] blur-2xl" />
      <div className="pointer-events-none absolute -bottom-44 left-[-160px] h-[580px] w-[580px] rounded-full bg-[radial-gradient(circle_at_35%_40%,rgba(56,189,248,0.16),transparent_62%)] blur-2xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-10">
        {/* TOP BAR */}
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
            <div className="hidden sm:inline-flex items-center gap-2 rounded-full bg-white/75 px-4 py-2 text-xs font-semibold text-slate-700 ring-1 ring-slate-200/70 shadow-sm">
              <Sparkles className="h-4 w-4 text-indigo-600" />
              Espace RH • Recrutement intelligent
            </div>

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

        {/* HEADER */}
        <div className="mt-8 animate-[fadeIn_420ms_ease-out_both]">
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
            Espace{" "}
            <span className="bg-[linear-gradient(90deg,#2563EB_0%,#6366F1_55%,#A855F7_100%)] bg-clip-text text-transparent">
              recruteur
            </span>
          </h1>
          <p className="mt-2 text-[15px] font-medium text-slate-700">
            Dashboard, matching, entretiens, certificat — pilotés par
            l’Assistant IA.
          </p>

          <div className="mt-5 h-[6px] w-[340px] max-w-full overflow-hidden rounded-full bg-slate-200/70 ring-1 ring-slate-200/70">
            <div className="h-full w-full bg-[linear-gradient(90deg,#2563EB,#6366F1,#A855F7)] opacity-80" />
            <div className="line-sweep pointer-events-none -mt-[6px] h-[6px] w-[90px] bg-white/70 blur-[1px]" />
          </div>
        </div>

        {/* TOOLBAR */}
        <div className="mt-8 grid gap-4 lg:grid-cols-[1.2fr,0.8fr]">
          <div className="rounded-3xl bg-white/75 backdrop-blur-xl ring-1 ring-slate-200/70 shadow-[0_18px_70px_rgba(2,6,23,0.08)] p-2">
            <div className="flex items-center gap-2 rounded-2xl bg-white/80 px-4 py-3 ring-1 ring-slate-200/70">
              <Search className="h-5 w-5 text-slate-500" />
              <input
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Rechercher offre / candidat / entretien / skills…"
                className="w-full bg-transparent text-slate-800 placeholder:text-slate-400 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setActive("offers")}
              className="rounded-3xl bg-white/75 backdrop-blur-xl ring-1 ring-slate-200/70 shadow-[0_18px_70px_rgba(2,6,23,0.08)] px-4 py-4 text-left transition hover:-translate-y-1 hover:bg-white"
            >
              <div className="font-extrabold text-slate-900">Offres</div>
              <div className="text-xs font-semibold text-slate-600">
                créer / publier
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                setChatOpen(true);
                setActive("chatbot");
              }}
              className="rounded-3xl bg-[linear-gradient(90deg,#2563EB,#6366F1,#A855F7)] px-4 py-4 text-left text-white shadow-[0_18px_70px_rgba(99,102,241,0.22)] transition hover:-translate-y-1"
            >
              <div className="font-extrabold">Assistant IA</div>
              <div className="text-xs font-semibold text-white/90">
                entretien / certificat
              </div>
            </button>
          </div>
        </div>

        {/* NAV */}
        <div className="mt-8 rounded-3xl bg-white/75 backdrop-blur-xl ring-1 ring-slate-200/70 shadow-[0_18px_70px_rgba(2,6,23,0.08)] p-2">
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {tabs.map((t) => {
              const isActive = active === t.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => {
                    setActive(t.key);
                    if (t.key === "chatbot") setChatOpen(true);
                  }}
                  className={[
                    "shrink-0 min-w-[170px] rounded-2xl px-4 py-3 text-sm font-semibold ring-1 ring-slate-200/70 transition",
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

        {/* CONTENT */}
        <div className="mt-8 animate-[fadeIn_420ms_ease-out_both]">
          {active === "chatbot" ? (
            <RecruiterChatbot
              offers={offers}
              candidates={candidates}
              isOpen={chatOpen}
              onClose={() => setChatOpen(false)}
              onNavigate={(tabKey) => setActive(tabKey)}
              onUpdateCandidateStage={handleUpdateCandidateStage}
            />
          ) : active === "home" ? (
            <DashboardHome
              kpis={kpis}
              offers={filteredOffers}
              candidates={filteredCandidates}
              onOpenAI={() => {
                setChatOpen(true);
                setActive("chatbot");
              }}
              onGo={(k) => setActive(k)}
            />
          ) : active === "pipeline" ? (
            <PipelineBoard
              byStage={kpis.byStage}
              candidates={filteredCandidates}
            />
          ) : active === "interviews" ? (
            <InterviewsPage
              offers={offers}
              candidates={candidates}
              interviews={filteredInterviews}
              onCreate={(it) => setInterviews((prev) => [it, ...prev])}
              onUpdate={(id, patch) =>
                setInterviews((prev) =>
                  prev.map((x) => (x.id === id ? { ...x, ...patch } : x)),
                )
              }
            />
          ) : active === "stats" ? (
            <StatsPage kpis={kpis} />
          ) : (
            <SectionPlaceholder
              title={tabs.find((x) => x.key === active)?.label || "Section"}
            />
          )}
        </div>
      </div>

      {/* Floating button */}
      <button
        type="button"
        onClick={() => {
          setChatOpen(true);
          setActive("chatbot");
        }}
        className="fixed bottom-6 right-6 z-50 group inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white bg-[linear-gradient(90deg,#2563EB,#6366F1,#A855F7)] shadow-[0_22px_80px_rgba(99,102,241,0.25)] transition hover:-translate-y-1 hover:shadow-[0_30px_110px_rgba(168,85,247,0.25)] active:translate-y-0"
      >
        <Bot className="h-5 w-5" />
        Assistant IA
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      </button>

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

/* ---------------- Components ---------------- */

function Card({ children }) {
  return (
    <div className="rounded-3xl bg-white/75 backdrop-blur-xl ring-1 ring-slate-200/70 shadow-sm p-6">
      {children}
    </div>
  );
}

function KPI({ label, value, sub }) {
  return (
    <Card>
      <div className="text-xs font-semibold text-slate-600">{label}</div>
      <div className="mt-2 text-3xl font-black text-slate-900">{value}</div>
      {sub ? (
        <div className="mt-1 text-xs font-semibold text-slate-500">{sub}</div>
      ) : null}
      <div className="mt-4 h-[3px] w-full rounded-full bg-[linear-gradient(90deg,#2563EB,#6366F1,#A855F7)] opacity-70" />
    </Card>
  );
}

function DashboardHome({ kpis, offers, candidates, onOpenAI, onGo }) {
  const topOffers = offers.slice(0, 3);
  const topCandidates = [...candidates]
    .sort((a, b) => (b.scoreBase || 0) - (a.scoreBase || 0))
    .slice(0, 4);

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 md:grid-cols-4">
        <KPI
          label="Offres actives"
          value={kpis.activeOffersCount}
          sub={`Draft: ${kpis.draftOffersCount}`}
        />
        <KPI label="Candidats" value={kpis.totalCandidates} sub="base demo" />
        <KPI
          label="Entretiens"
          value={kpis.interviewsCount}
          sub="planifiés + terminés"
        />
        <KPI label="Score moyen" value={kpis.avgScore} sub="scoreBase" />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card>
          <div className="text-lg font-black text-slate-900">
            Pilotage rapide
          </div>
          <div className="mt-2 text-sm font-semibold text-slate-600">
            Recherche IA + génération entretien / certificat.
          </div>
          <button
            type="button"
            onClick={onOpenAI}
            className="mt-4 inline-flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold text-white bg-[linear-gradient(90deg,#2563EB,#6366F1,#A855F7)] shadow-sm transition hover:-translate-y-0.5"
          >
            Ouvrir Assistant IA <ArrowRight className="h-4 w-4" />
          </button>
          <div className="mt-4 grid gap-2">
            <div className="rounded-2xl bg-white/70 ring-1 ring-slate-200/70 p-3 text-xs font-semibold text-slate-700">
              Ex: “cherche profil react tailwind dispo 14j casablanca”
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div className="text-lg font-black text-slate-900">Offres</div>
            <button
              type="button"
              onClick={() => onGo("offers")}
              className="text-xs font-bold text-indigo-700 hover:text-indigo-800"
            >
              Voir →
            </button>
          </div>
          <div className="mt-3 grid gap-2">
            {topOffers.map((o) => (
              <div
                key={o.id}
                className="rounded-2xl bg-white/70 ring-1 ring-slate-200/70 p-3"
              >
                <div className="text-sm font-black text-slate-900">
                  {o.id} • {o.title}
                </div>
                <div className="text-xs font-semibold text-slate-600">
                  {o.location} • {o.status}
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div className="text-lg font-black text-slate-900">Pipeline</div>
            <button
              type="button"
              onClick={() => onGo("pipeline")}
              className="text-xs font-bold text-indigo-700 hover:text-indigo-800"
            >
              Ouvrir →
            </button>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {Object.entries(kpis.byStage)
              .slice(0, 4)
              .map(([stage, count]) => (
                <div
                  key={stage}
                  className="rounded-2xl bg-white/70 ring-1 ring-slate-200/70 p-3"
                >
                  <div className="text-xs font-semibold text-slate-600">
                    {stage}
                  </div>
                  <div className="text-xl font-black text-slate-900">
                    {count}
                  </div>
                </div>
              ))}
          </div>
        </Card>
      </div>

      <Card>
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="text-lg font-black text-slate-900">
              Top candidats
            </div>
            <div className="mt-1 text-sm font-semibold text-slate-600">
              Basé sur scoreBase (demo).
            </div>
          </div>
          <button
            type="button"
            onClick={() => onGo("candidates")}
            className="text-xs font-bold text-indigo-700 hover:text-indigo-800"
          >
            Voir →
          </button>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {topCandidates.map((c) => (
            <div
              key={c.id}
              className="rounded-3xl bg-white/80 ring-1 ring-slate-200/70 p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-sm font-black text-slate-900">
                    {c.name} ({c.id})
                  </div>
                  <div className="mt-1 text-xs font-semibold text-slate-600">
                    {c.city} • Dispo {c.availabilityDays}j • {c.stage}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-black bg-[linear-gradient(90deg,#2563EB,#6366F1,#A855F7)] bg-clip-text text-transparent">
                    {c.scoreBase}%
                  </div>
                  <div className="text-[10px] font-semibold text-slate-500">
                    score
                  </div>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {(c.skills || []).slice(0, 8).map((s) => (
                  <span
                    key={s}
                    className="rounded-full bg-slate-900/5 px-2 py-1 text-[11px] font-semibold text-slate-700 ring-1 ring-slate-200/70"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function PipelineBoard({ byStage, candidates }) {
  const stages = Object.keys(byStage || {}).length
    ? Object.keys(byStage)
    : ["Reçus", "Pré-sélection", "Entretien", "Offre", "Embauche", "Refusé"];

  const grouped = stages.reduce((acc, s) => {
    acc[s] = candidates.filter((c) => c.stage === s);
    return acc;
  }, {});

  return (
    <div className="grid gap-4">
      <div>
        <div className="text-2xl font-black text-slate-900">Pipeline</div>
        <div className="mt-1 text-sm font-semibold text-slate-600">
          Vue simple par stage (demo).
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {stages.map((s) => (
          <div
            key={s}
            className="rounded-3xl bg-white/75 ring-1 ring-slate-200/70 shadow-sm p-4"
          >
            <div className="flex items-center justify-between">
              <div className="text-sm font-black text-slate-900">{s}</div>
              <div className="text-xs font-semibold text-slate-600">
                {(grouped[s] || []).length}
              </div>
            </div>

            <div className="mt-3 grid gap-2">
              {(grouped[s] || []).slice(0, 6).map((c) => (
                <div
                  key={c.id}
                  className="rounded-2xl bg-white/80 ring-1 ring-slate-200/70 p-3"
                >
                  <div className="text-xs font-black text-slate-900">
                    {c.name}
                  </div>
                  <div className="text-[11px] font-semibold text-slate-600">
                    {c.id} • {c.city} • Dispo {c.availabilityDays}j
                  </div>
                </div>
              ))}
              {(grouped[s] || []).length > 6 && (
                <div className="text-[11px] font-semibold text-slate-500">
                  +{(grouped[s] || []).length - 6} autres…
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function InteractionsStatusPill({ status }) {
  const map = {
    Planifié: {
      icon: <Clock className="h-4 w-4" />,
      cls: "bg-indigo-50 text-indigo-700 ring-indigo-200/60",
    },
    Terminé: {
      icon: <CheckCircle2 className="h-4 w-4" />,
      cls: "bg-emerald-50 text-emerald-700 ring-emerald-200/60",
    },
    Annulé: {
      icon: <XCircle className="h-4 w-4" />,
      cls: "bg-rose-50 text-rose-700 ring-rose-200/60",
    },
  };
  const c = map[status] || map["Planifié"];
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-black ring-1 ${c.cls}`}
    >
      {c.icon} {status}
    </span>
  );
}

function IntervsCreate({ offers, candidates, onCreate }) {
  const [open, setOpen] = useState(false);

  const [candidateId, setCandidateId] = useState(candidates?.[0]?.id || "");
  const [offerId, setOfferId] = useState(offers?.[0]?.id || "");
  const [date, setDate] = useState("2026-02-05");
  const [time, setTime] = useState("11:00");
  const [mode, setMode] = useState("Visio");
  const [notes, setNotes] = useState("");

  function create() {
    const id = `I-${String(Math.floor(Math.random() * 900) + 100)}`;
    onCreate({
      id,
      candidateId,
      offerId,
      date,
      time,
      mode,
      status: "Planifié",
      notes: notes || "—",
    });
    setOpen(false);
    setNotes("");
  }

  return (
    <div className="rounded-3xl bg-white/75 ring-1 ring-slate-200/70 shadow-sm p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-lg font-black text-slate-900">Entretiens</div>
          <div className="mt-1 text-sm font-semibold text-slate-600">
            Planifier et suivre (demo).
          </div>
        </div>
        <button
          type="button"
          onClick={() => setOpen((s) => !s)}
          className="inline-flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold text-white bg-[linear-gradient(90deg,#2563EB,#6366F1,#A855F7)] shadow-sm transition hover:-translate-y-0.5"
        >
          <Plus className="h-4 w-4" />
          Créer
        </button>
      </div>

      {open && (
        <div className="mt-4 grid gap-3 rounded-3xl bg-white/70 ring-1 ring-slate-200/70 p-4">
          <div className="grid gap-3 md:grid-cols-2">
            <label className="grid gap-1">
              <span className="text-xs font-black text-slate-700">
                Candidat
              </span>
              <select
                value={candidateId}
                onChange={(e) => setCandidateId(e.target.value)}
                className="rounded-2xl bg-white/80 ring-1 ring-slate-200/70 px-3 py-2 text-sm font-semibold text-slate-800"
              >
                {candidates.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.id})
                  </option>
                ))}
              </select>
            </label>

            <label className="grid gap-1">
              <span className="text-xs font-black text-slate-700">Offre</span>
              <select
                value={offerId}
                onChange={(e) => setOfferId(e.target.value)}
                className="rounded-2xl bg-white/80 ring-1 ring-slate-200/70 px-3 py-2 text-sm font-semibold text-slate-800"
              >
                {offers.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.title} ({o.id})
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            <label className="grid gap-1">
              <span className="text-xs font-black text-slate-700">Date</span>
              <input
                value={date}
                onChange={(e) => setDate(e.target.value)}
                type="date"
                className="rounded-2xl bg-white/80 ring-1 ring-slate-200/70 px-3 py-2 text-sm font-semibold text-slate-800"
              />
            </label>

            <label className="grid gap-1">
              <span className="text-xs font-black text-slate-700">Heure</span>
              <input
                value={time}
                onChange={(e) => setTime(e.target.value)}
                type="time"
                className="rounded-2xl bg-white/80 ring-1 ring-slate-200/70 px-3 py-2 text-sm font-semibold text-slate-800"
              />
            </label>

            <label className="grid gap-1">
              <span className="text-xs font-black text-slate-700">Mode</span>
              <select
                value={mode}
                onChange={(e) => setMode(e.target.value)}
                className="rounded-2xl bg-white/80 ring-1 ring-slate-200/70 px-3 py-2 text-sm font-semibold text-slate-800"
              >
                <option>Visio</option>
                <option>Présentiel</option>
                <option>Téléphone</option>
              </select>
            </label>
          </div>

          <label className="grid gap-1">
            <span className="text-xs font-black text-slate-700">Notes</span>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              className="rounded-2xl bg-white/80 ring-1 ring-slate-200/70 px-3 py-2 text-sm font-semibold text-slate-800"
              placeholder="ex: creuser gaps / cas pratique…"
            />
          </label>

          <div className="flex flex-wrap gap-2 justify-end">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-2xl bg-white/70 ring-1 ring-slate-200/70 px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-white"
            >
              Annuler
            </button>
            <button
              type="button"
              onClick={create}
              className="rounded-2xl px-4 py-2 text-sm font-semibold text-white bg-[linear-gradient(90deg,#2563EB,#6366F1,#A855F7)] shadow-sm transition hover:-translate-y-0.5"
            >
              Créer entretien
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function InterviewsPage({
  offers,
  candidates,
  interviews,
  onCreate,
  onUpdate,
}) {
  function candName(id) {
    const c = candidates.find((x) => x.id === id);
    return c ? `${c.name} (${c.id})` : id;
  }
  function offerName(id) {
    const o = offers.find((x) => x.id === id);
    return o ? `${o.title} (${o.id})` : id;
  }

  return (
    <div className="grid gap-4">
      <IntervsCreate
        offers={offers}
        candidates={candidates}
        onCreate={onCreate}
      />

      <div className="rounded-3xl bg-white/75 ring-1 ring-slate-200/70 shadow-sm p-5">
        <div className="text-lg font-black text-slate-900">
          Liste des entretiens
        </div>
        <div className="mt-1 text-sm font-semibold text-slate-600">
          Changer statut: Planifié / Terminé / Annulé.
        </div>

        <div className="mt-4 grid gap-3">
          {interviews.map((it) => (
            <div
              key={it.id}
              className="rounded-3xl bg-white/80 ring-1 ring-slate-200/70 p-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="text-sm font-black text-slate-900">
                    {it.id} • {candName(it.candidateId)}
                  </div>
                  <div className="mt-1 text-xs font-semibold text-slate-600">
                    {offerName(it.offerId)} • {it.date} • {it.time} • {it.mode}
                  </div>
                </div>
                <InteractionsStatusPill status={it.status} />
              </div>

              <div className="mt-3 text-xs font-semibold text-slate-700">
                Notes: <span className="text-slate-600">{it.notes || "—"}</span>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => onUpdate(it.id, { status: "Planifié" })}
                  className="rounded-2xl bg-white/70 ring-1 ring-slate-200/70 px-3 py-2 text-xs font-black text-slate-800 hover:bg-white"
                >
                  Planifié
                </button>
                <button
                  type="button"
                  onClick={() => onUpdate(it.id, { status: "Terminé" })}
                  className="rounded-2xl bg-emerald-50 ring-1 ring-emerald-200/60 px-3 py-2 text-xs font-black text-emerald-700 hover:bg-emerald-100"
                >
                  Terminé
                </button>
                <button
                  type="button"
                  onClick={() => onUpdate(it.id, { status: "Annulé" })}
                  className="rounded-2xl bg-rose-50 ring-1 ring-rose-200/60 px-3 py-2 text-xs font-black text-rose-700 hover:bg-rose-100"
                >
                  Annulé
                </button>
              </div>
            </div>
          ))}

          {!interviews.length && (
            <div className="rounded-3xl bg-white/70 ring-1 ring-slate-200/70 p-5 text-sm font-semibold text-slate-700">
              Aucun entretien trouvé.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function MiniBar({ value, max }) {
  const pct = max ? Math.round((value / max) * 100) : 0;
  return (
    <div className="h-2 w-full rounded-full bg-slate-200/70 overflow-hidden ring-1 ring-slate-200/70">
      <div
        className="h-full bg-[linear-gradient(90deg,#2563EB,#6366F1,#A855F7)]"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

function StatsPage({ kpis }) {
  const maxSkill = Math.max(1, ...kpis.topSkills.map((x) => x.count));
  const maxOffer = Math.max(1, ...kpis.candidatesByOffer.map((x) => x.count));

  return (
    <div className="grid gap-4">
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-3xl bg-white/75 ring-1 ring-slate-200/70 shadow-sm p-6">
          <div className="text-lg font-black text-slate-900">Top skills</div>
          <div className="mt-1 text-sm font-semibold text-slate-600">
            Fréquence sur les candidats (demo).
          </div>
          <div className="mt-4 grid gap-3">
            {kpis.topSkills.map((s) => (
              <div key={s.skill} className="grid gap-2">
                <div className="flex items-center justify-between text-xs font-black text-slate-800">
                  <span>{s.skill}</span>
                  <span className="text-slate-600">{s.count}</span>
                </div>
                <MiniBar value={s.count} max={maxSkill} />
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-white/75 ring-1 ring-slate-200/70 shadow-sm p-6">
          <div className="text-lg font-black text-slate-900">
            Candidats par offre
          </div>
          <div className="mt-1 text-sm font-semibold text-slate-600">
            Volume (demo).
          </div>
          <div className="mt-4 grid gap-3">
            {kpis.candidatesByOffer.map((o) => (
              <div key={o.offerId} className="grid gap-2">
                <div className="flex items-center justify-between text-xs font-black text-slate-800">
                  <span className="truncate">
                    {o.title} ({o.offerId})
                  </span>
                  <span className="text-slate-600">{o.count}</span>
                </div>
                <MiniBar value={o.count} max={maxOffer} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-3xl bg-white/75 ring-1 ring-slate-200/70 shadow-sm p-6">
        <div className="text-lg font-black text-slate-900">
          Statut des entretiens
        </div>
        <div className="mt-1 text-sm font-semibold text-slate-600">
          Planifié / Terminé / Annulé.
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {Object.entries(kpis.interviewStatus).map(([st, n]) => (
            <div
              key={st}
              className="rounded-3xl bg-white/80 ring-1 ring-slate-200/70 p-5"
            >
              <div className="text-xs font-semibold text-slate-600">{st}</div>
              <div className="mt-2 text-3xl font-black text-slate-900">{n}</div>
              <div className="mt-4 h-[3px] w-full rounded-full bg-[linear-gradient(90deg,#2563EB,#6366F1,#A855F7)] opacity-70" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* Placeholder simple */
function SectionPlaceholder({ title }) {
  return (
    <div className="rounded-3xl bg-white/75 ring-1 ring-slate-200/70 shadow-sm p-8">
      <div className="text-2xl font-black text-slate-900">{title}</div>
      <p className="mt-2 text-slate-600">
        Section en cours — pilotable via Assistant IA.
      </p>
    </div>
  );
}
