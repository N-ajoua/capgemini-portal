// CandidateApplications.jsx
import React, { useMemo, useState } from "react";
import {
  ClipboardList,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Clock,
  Mail,
  Calendar,
  PhoneCall,
  XCircle,
  Search,
  Filter,
  Plus,
  Download,
} from "lucide-react";

/**
 * CandidateApplications (clean + premium)
 * - Pipeline (Envoyée → Vue → Entretien → Offre → Signée)
 * - Liste des candidatures avec status + timeline + actions
 * - Relances IA (templates) + Export (mock)
 * - Blanc + bleu/violet dégradé + micro animations simples
 */

const GRAD = "bg-[linear-gradient(90deg,#2563EB_0%,#6366F1_55%,#A855F7_100%)]";

const STATUS = [
  { key: "sent", label: "Envoyée", tone: "indigo" },
  { key: "viewed", label: "Vue par RH", tone: "blue" },
  { key: "interview", label: "Entretien", tone: "violet" },
  { key: "offer", label: "Offre", tone: "fuchsia" },
  { key: "signed", label: "Signée", tone: "emerald" },
  { key: "rejected", label: "Refusée", tone: "slate" },
];

const DEMO_APPS = [
  {
    id: "a1",
    role: "Frontend React • UI Engineer",
    company: "Capgemini",
    city: "Casablanca",
    status: "interview",
    updated: "Aujourd’hui",
    created: "il y a 6j",
    contact: "Talent Acquisition",
    notes: "Bon fit UI. Préparer projets + questions.",
    timeline: [
      { label: "Envoyée", time: "il y a 6j", state: "done" },
      { label: "Vue par RH", time: "il y a 5j", state: "done" },
      { label: "Entretien", time: "Demain 10:00", state: "active" },
      { label: "Offre", time: "—", state: "todo" },
      { label: "Signée", time: "—", state: "todo" },
    ],
  },
  {
    id: "a2",
    role: "Data Analyst (Junior)",
    company: "Capgemini",
    city: "Remote",
    status: "viewed",
    updated: "Hier",
    created: "il y a 10j",
    contact: "Recruiter",
    notes: "Ajouter un mini-dashboard PowerBI pour booster.",
    timeline: [
      { label: "Envoyée", time: "il y a 10j", state: "done" },
      { label: "Vue par RH", time: "Hier", state: "active" },
      { label: "Entretien", time: "—", state: "todo" },
      { label: "Offre", time: "—", state: "todo" },
      { label: "Signée", time: "—", state: "todo" },
    ],
  },
  {
    id: "a3",
    role: "Stage Cybersecurity",
    company: "Capgemini",
    city: "Rabat",
    status: "sent",
    updated: "il y a 2j",
    created: "il y a 2j",
    contact: "HR Ops",
    notes: "Relancer dans 48h si pas de réponse.",
    timeline: [
      { label: "Envoyée", time: "il y a 2j", state: "active" },
      { label: "Vue par RH", time: "—", state: "todo" },
      { label: "Entretien", time: "—", state: "todo" },
      { label: "Offre", time: "—", state: "todo" },
      { label: "Signée", time: "—", state: "todo" },
    ],
  },
  {
    id: "a4",
    role: "Fullstack (React + Node) • Junior",
    company: "Capgemini",
    city: "Hybride",
    status: "rejected",
    updated: "il y a 1sem",
    created: "il y a 3sem",
    contact: "Talent Acquisition",
    notes: "Refus — retravailler la partie Node/REST.",
    timeline: [
      { label: "Envoyée", time: "il y a 3sem", state: "done" },
      { label: "Vue par RH", time: "il y a 3sem", state: "done" },
      { label: "Entretien", time: "—", state: "todo" },
      { label: "Offre", time: "—", state: "todo" },
      { label: "Signée", time: "—", state: "todo" },
    ],
  },
];

function toneClasses(tone) {
  switch (tone) {
    case "indigo":
      return "bg-indigo-500/10 text-indigo-700 ring-indigo-200/70";
    case "blue":
      return "bg-blue-500/10 text-blue-700 ring-blue-200/70";
    case "violet":
      return "bg-violet-500/10 text-violet-700 ring-violet-200/70";
    case "fuchsia":
      return "bg-fuchsia-500/10 text-fuchsia-700 ring-fuchsia-200/70";
    case "emerald":
      return "bg-emerald-500/10 text-emerald-700 ring-emerald-200/70";
    default:
      return "bg-slate-500/10 text-slate-700 ring-slate-200/70";
  }
}

function statusMeta(key) {
  return STATUS.find((s) => s.key === key) || STATUS[0];
}

export default function CandidateApplications() {
  const [query, setQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all"); // all | status key
  const [activeId, setActiveId] = useState(DEMO_APPS[0].id);

  const apps = useMemo(() => {
    let out = DEMO_APPS;

    const q = query.trim().toLowerCase();
    if (q) {
      out = out.filter((a) => {
        const hay =
          `${a.role} ${a.company} ${a.city} ${a.status}`.toLowerCase();
        return hay.includes(q);
      });
    }

    if (filterStatus !== "all") {
      out = out.filter((a) => a.status === filterStatus);
    }

    return out;
  }, [query, filterStatus]);

  const active = apps.find((a) => a.id === activeId) || apps[0];

  // pipeline counts
  const counts = useMemo(() => {
    const c = {
      sent: 0,
      viewed: 0,
      interview: 0,
      offer: 0,
      signed: 0,
      rejected: 0,
    };
    for (const a of DEMO_APPS) c[a.status] = (c[a.status] || 0) + 1;
    return c;
  }, []);

  return (
    <div className="animate-[panelIn_420ms_cubic-bezier(.2,.8,.2,1)_both]">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="text-2xl font-black text-slate-900">
            Candidatures{" "}
            <span className={`${GRAD} bg-clip-text text-transparent`}>
              suivies
            </span>
          </div>
          <div className="mt-1 text-sm text-slate-600">
            Pipeline clair, relances rapides, et préparation entretien.
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-2xl bg-white/80 px-4 py-3 text-sm font-bold text-slate-900 ring-1 ring-slate-200/70 transition hover:bg-white"
            onClick={() => alert("Demo: création candidature")}
          >
            <Plus className="h-4 w-4 text-indigo-600" />
            Ajouter
          </button>

          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-2xl bg-white/80 px-4 py-3 text-sm font-bold text-slate-900 ring-1 ring-slate-200/70 transition hover:bg-white"
            onClick={() => alert("Demo: export PDF/CSV")}
          >
            <Download className="h-4 w-4 text-indigo-600" />
            Export
          </button>
        </div>
      </div>

      {/* Pipeline */}
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
        <PipeStat label="Envoyée" value={counts.sent} tone="indigo" />
        <PipeStat label="Vue" value={counts.viewed} tone="blue" />
        <PipeStat label="Entretien" value={counts.interview} tone="violet" />
        <PipeStat label="Offre" value={counts.offer} tone="fuchsia" />
        <PipeStat label="Signée" value={counts.signed} tone="emerald" />
        <PipeStat label="Refusée" value={counts.rejected} tone="slate" />
      </div>

      {/* Controls */}
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 rounded-2xl bg-white/80 px-4 py-3 ring-1 ring-slate-200/70">
          <Search className="h-4 w-4 text-slate-500" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher une candidature…"
            className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
        </div>

        <div className="inline-flex items-center gap-2 rounded-2xl bg-white/80 px-3 py-2 ring-1 ring-slate-200/70">
          <span className="text-indigo-600">
            <Filter className="h-4 w-4" />
          </span>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="bg-transparent text-sm font-semibold text-slate-800 focus:outline-none"
          >
            <option value="all">Tous statuts</option>
            {STATUS.map((s) => (
              <option key={s.key} value={s.key}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main grid */}
      <div className="mt-6 grid gap-6 lg:grid-cols-[0.95fr,1.05fr]">
        {/* Left list */}
        <div className="space-y-3">
          {apps.map((a) => (
            <AppRow
              key={a.id}
              app={a}
              active={a.id === activeId}
              onClick={() => setActiveId(a.id)}
            />
          ))}

          {apps.length === 0 && (
            <div className="rounded-3xl bg-white/80 ring-1 ring-slate-200/70 p-6">
              <div className="text-lg font-black text-slate-900">
                Aucun résultat
              </div>
              <div className="mt-1 text-sm text-slate-600">
                Change la recherche ou le filtre.
              </div>
            </div>
          )}
        </div>

        {/* Right detail */}
        {active ? (
          <div className="relative overflow-hidden rounded-3xl bg-white/80 backdrop-blur-xl ring-1 ring-slate-200/70 shadow-[0_18px_70px_rgba(2,6,23,0.08)] p-6">
            <div className="pointer-events-none absolute inset-0 opacity-60 bg-[radial-gradient(900px_circle_at_30%_0%,rgba(168,85,247,0.10),transparent_55%)]" />

            <div className="relative">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="text-xl font-black text-slate-900 truncate">
                    {active.role}
                  </div>
                  <div className="mt-1 text-sm text-slate-600">
                    {active.company} • {active.city} •{" "}
                    <span className="font-semibold">MAJ:</span> {active.updated}
                  </div>
                </div>

                <StatusBadge status={active.status} />
              </div>

              {/* timeline */}
              <div className="mt-6">
                <div className="text-sm font-extrabold text-slate-900">
                  Timeline
                </div>
                <div className="mt-3 space-y-3">
                  {active.timeline.map((t, i) => (
                    <TimelineRow key={i} item={t} />
                  ))}
                </div>
              </div>

              {/* actions */}
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <PrimaryButton
                  icon={<Sparkles className="h-4 w-4" />}
                  text="Relance IA"
                  onClick={() => alert("Demo: ouverture relance IA")}
                />
                <SecondaryButton
                  icon={<Calendar className="h-4 w-4" />}
                  text="Préparer entretien"
                  onClick={() => alert("Demo: checklist entretien")}
                />
                <SecondaryButton
                  icon={<PhoneCall className="h-4 w-4" />}
                  text="Ajouter note"
                  onClick={() => alert("Demo: note ajoutée")}
                />
                <SecondaryButton
                  icon={<Mail className="h-4 w-4" />}
                  text="Envoyer email"
                  onClick={() => alert("Demo: email")}
                />
              </div>

              {/* IA block */}
              <div className="mt-6 rounded-3xl bg-white/85 ring-1 ring-slate-200/70 p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-sm font-extrabold text-slate-900">
                      Conseils IA (rapides)
                    </div>
                    <div className="mt-1 text-sm text-slate-600">
                      Optimise ta prochaine étape, sans friction.
                    </div>
                  </div>
                  <div className="grid h-10 w-10 place-items-center rounded-2xl bg-indigo-500/10 ring-1 ring-indigo-200/70 text-indigo-700">
                    <Sparkles className="h-4 w-4" />
                  </div>
                </div>

                <ul className="mt-3 space-y-2 text-sm text-slate-700">
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-indigo-500" />
                    Prépare 2 projets concrets liés au poste.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-violet-500" />
                    Clarifie ta disponibilité et ton mode (remote/hybride).
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-fuchsia-500" />
                    Ajoute 4 mots-clés du poste dans ton CV.
                  </li>
                </ul>
              </div>

              {/* Notes */}
              <div className="mt-6">
                <div className="text-sm font-extrabold text-slate-900">
                  Notes
                </div>
                <div className="mt-2 rounded-3xl bg-white/85 ring-1 ring-slate-200/70 p-4 text-sm text-slate-700">
                  {active.notes}
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </div>

      <style>{`
        @keyframes panelIn {
          from { opacity: 0; transform: translateY(10px); filter: blur(8px); }
          to   { opacity: 1; transform: translateY(0); filter: blur(0); }
        }
      `}</style>
    </div>
  );
}

/* ================= UI blocks ================= */

function PipeStat({ label, value, tone }) {
  return (
    <div className="rounded-3xl bg-white/80 ring-1 ring-slate-200/70 p-4 transition hover:-translate-y-0.5 hover:bg-white">
      <div className="text-xs font-semibold text-slate-600">{label}</div>
      <div className="mt-1 text-2xl font-black text-slate-900">{value}</div>
      <div className={`mt-3 h-[3px] w-full rounded-full ${toneBar(tone)}`} />
    </div>
  );
}

function toneBar(tone) {
  switch (tone) {
    case "indigo":
      return "bg-indigo-400/60";
    case "blue":
      return "bg-blue-400/60";
    case "violet":
      return "bg-violet-400/60";
    case "fuchsia":
      return "bg-fuchsia-400/60";
    case "emerald":
      return "bg-emerald-400/60";
    default:
      return "bg-slate-300/80";
  }
}

function StatusBadge({ status }) {
  const meta = statusMeta(status);
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-black ring-1 ${toneClasses(meta.tone)}`}
    >
      {meta.label}
    </span>
  );
}

function AppRow({ app, active, onClick }) {
  const meta = statusMeta(app.status);
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "w-full text-left rounded-3xl bg-white/80 ring-1 ring-slate-200/70 p-5 transition",
        "hover:-translate-y-0.5 hover:bg-white",
        active ? "shadow-[0_18px_70px_rgba(2,6,23,0.10)]" : "shadow-sm",
      ].join(" ")}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="font-black text-slate-900 truncate">{app.role}</div>
          <div className="mt-1 text-sm text-slate-600">
            {app.company} • {app.city}
          </div>
        </div>
        <span
          className={`shrink-0 inline-flex items-center rounded-full px-3 py-1 text-xs font-black ring-1 ${toneClasses(meta.tone)}`}
        >
          {meta.label}
        </span>
      </div>

      <div className="mt-3 flex items-center justify-between text-xs text-slate-600">
        <span>Créée: {app.created}</span>
        <span className="inline-flex items-center gap-2 font-semibold text-slate-700">
          Voir <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </button>
  );
}

function TimelineRow({ item }) {
  const icon =
    item.state === "done" ? (
      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
    ) : item.state === "active" ? (
      <Clock className="h-4 w-4 text-indigo-600" />
    ) : (
      <XCircle className="h-4 w-4 text-slate-400" />
    );

  const bg =
    item.state === "done"
      ? "bg-emerald-500/10 ring-emerald-200/70"
      : item.state === "active"
        ? "bg-indigo-500/10 ring-indigo-200/70"
        : "bg-slate-900/5 ring-slate-200/70";

  return (
    <div
      className={`flex items-center justify-between gap-3 rounded-2xl px-4 py-3 ring-1 ${bg}`}
    >
      <div className="flex items-center gap-2">
        <span className="grid h-8 w-8 place-items-center rounded-xl bg-white/80 ring-1 ring-slate-200/70">
          {icon}
        </span>
        <span className="font-semibold text-slate-900">{item.label}</span>
      </div>
      <span className="text-xs font-semibold text-slate-600">{item.time}</span>
    </div>
  );
}

function PrimaryButton({ icon, text, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="
        group inline-flex items-center justify-center gap-2
        rounded-2xl px-4 py-3 text-sm font-black text-white
        bg-[linear-gradient(90deg,#2563EB,#6366F1,#A855F7)]
        shadow-[0_18px_60px_rgba(2,6,23,0.14)]
        transition hover:-translate-y-0.5 hover:shadow-[0_26px_90px_rgba(99,102,241,0.25)]
        active:translate-y-0
      "
    >
      <span className="opacity-95">{icon}</span>
      {text}
      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
    </button>
  );
}

function SecondaryButton({ icon, text, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="
        inline-flex items-center justify-center gap-2
        rounded-2xl bg-white/85 px-4 py-3
        text-sm font-bold text-slate-900
        ring-1 ring-slate-200/70
        transition hover:-translate-y-0.5 hover:bg-white
        active:translate-y-0
      "
    >
      <span className="text-indigo-600">{icon}</span>
      {text}
    </button>
  );
}
