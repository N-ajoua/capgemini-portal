// CandidateMatching.jsx
import React, { useMemo, useState } from "react";
import {
  Sparkles,
  MapPin,
  Clock,
  Bookmark,
  BookmarkCheck,
  ArrowRight,
  SlidersHorizontal,
  Wand2,
} from "lucide-react";

/**
 * CandidateMatching (clean + premium)
 * - Options simples: Search + Mode (Tous/Remote/Hybride) + Tri (Match/Récent)
 * - Match % calculé sur skills du profil
 * - UI blanc + bleu/violet + micro animations légères
 */

const JOBS = [
  {
    id: "job-1",
    role: "Frontend React • UI Engineer",
    company: "Capgemini",
    city: "Casablanca",
    type: "Hybride",
    postedDays: 1,
    req: ["React", "Tailwind", "TypeScript", "UI", "Git"],
    tags: ["React", "Tailwind", "TypeScript", "UX"],
    pitch: "Construire une interface premium, fluide et performante.",
  },
  {
    id: "job-2",
    role: "Data Analyst (Junior)",
    company: "Capgemini",
    city: "Maroc",
    type: "Remote",
    postedDays: 3,
    req: ["SQL", "PowerBI", "Excel", "Reporting", "Data"],
    tags: ["SQL", "BI", "Dashboards"],
    pitch: "Transformer des données en dashboards clairs et actionnables.",
  },
  {
    id: "job-3",
    role: "Stage Cybersecurity",
    company: "Capgemini",
    city: "Rabat",
    type: "On-site",
    postedDays: 6,
    req: ["Linux", "Réseaux", "Audit", "Sécurité"],
    tags: ["Linux", "Security", "Network"],
    pitch: "Participer à l’audit, durcissement, et analyse de vulnérabilités.",
  },
  {
    id: "job-4",
    role: "Fullstack (React + Node) • Junior",
    company: "Capgemini",
    city: "Casablanca",
    type: "Hybride",
    postedDays: 2,
    req: ["React", "Node.js", "REST", "Git", "JavaScript"],
    tags: ["React", "Node.js", "API"],
    pitch: "Développer des features de bout en bout avec une équipe agile.",
  },
];

const GRAD = "bg-[linear-gradient(90deg,#2563EB_0%,#6366F1_55%,#A855F7_100%)]";

function norm(s) {
  return (s || "").trim().toLowerCase();
}

function computeMatch(candidateSkills, reqSkills) {
  const cand = new Set((candidateSkills || []).map(norm));
  const req = (reqSkills || []).map(norm).filter(Boolean);
  if (req.length === 0) return { pct: 70, missing: [] };

  const hit = req.filter((x) => cand.has(x)).length;
  const ratio = hit / req.length;

  // base premium: 35 + ratio*65
  const pct = Math.round(35 + ratio * 65);
  const missing = req.filter((x) => !cand.has(x));
  return { pct: Math.max(0, Math.min(100, pct)), missing };
}

export default function CandidateMatching({ skills = [] }) {
  const [q, setQ] = useState("");
  const [mode, setMode] = useState("all"); // all | remote | hybride
  const [sort, setSort] = useState("match"); // match | recent
  const [saved, setSaved] = useState(() => new Set());
  const [applied, setApplied] = useState(() => new Set());

  const rows = useMemo(() => {
    const withScore = JOBS.map((j) => {
      const { pct, missing } = computeMatch(skills, j.req);
      return { ...j, pct, missing };
    });

    let out = withScore;

    // search
    const query = q.trim().toLowerCase();
    if (query) {
      out = out.filter((r) => {
        const hay =
          `${r.role} ${r.company} ${r.city} ${r.type} ${r.tags.join(" ")}`.toLowerCase();
        return hay.includes(query);
      });
    }

    // mode
    out = out.filter((r) => {
      if (mode === "remote") return r.type.toLowerCase().includes("remote");
      if (mode === "hybride") return r.type.toLowerCase().includes("hybride");
      return true;
    });

    // sort
    out = [...out].sort((a, b) => {
      if (sort === "recent") return a.postedDays - b.postedDays;
      return b.pct - a.pct;
    });

    return out;
  }, [skills, q, mode, sort]);

  const topMissing = useMemo(() => {
    const freq = new Map();
    for (const j of rows)
      for (const m of j.missing) freq.set(m, (freq.get(m) || 0) + 1);
    return [...freq.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([k]) => k);
  }, [rows]);

  const countTop = rows.filter((r) => r.pct >= 90).length;

  function toggleSaved(id) {
    setSaved((prev) => {
      const n = new Set(prev);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });
  }

  function apply(id) {
    setApplied((prev) => new Set(prev).add(id));
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3 animate-[panelIn_420ms_cubic-bezier(.2,.8,.2,1)_both]">
      {/* LEFT: simple insights */}
      <div className="lg:col-span-1 space-y-6">
        <Panel
          title="Matching"
          subtitle="Offres triées automatiquement"
          icon={<Sparkles className="h-4 w-4" />}
        >
          <div className="grid gap-3">
            <div className="rounded-2xl bg-white/80 ring-1 ring-slate-200/70 p-4">
              <div className="text-xs font-semibold text-slate-600">
                Top match
              </div>
              <div className="mt-1 text-3xl font-black text-slate-900">
                {countTop}
              </div>
              <div className="mt-2 text-sm text-slate-600">
                Offres ≥ 90% avec tes skills
              </div>
            </div>

            <div className="rounded-2xl bg-white/80 ring-1 ring-slate-200/70 p-4">
              <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
                <Wand2 className="h-4 w-4 text-indigo-600" />
                Skills à ajouter
              </div>

              {topMissing.length === 0 ? (
                <div className="mt-2 text-sm text-slate-600">
                  Rien de critique détecté.
                </div>
              ) : (
                <div className="mt-3 flex flex-wrap gap-2">
                  {topMissing.map((s) => (
                    <span
                      key={s}
                      className="rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-bold text-indigo-700 ring-1 ring-indigo-200/70"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-3 text-xs text-slate-600">
                Tip IA : ajoute ces mots-clés dans ton CV + 1 mini-projet = +8 à
                +15%.
              </div>
            </div>
          </div>
        </Panel>
      </div>

      {/* RIGHT: list */}
      <div className="lg:col-span-2 space-y-6">
        {/* header + controls */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="text-2xl font-black text-slate-900">
              Matching{" "}
              <span className={`${GRAD} bg-clip-text text-transparent`}>
                intelligent
              </span>
            </div>
            <div className="mt-1 text-sm text-slate-600">
              Basé sur tes compétences :{" "}
              <span className="font-semibold text-slate-800">
                {skills.length}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Rechercher une offre…"
                className="w-[260px] max-w-full rounded-2xl bg-white/80 px-4 py-3 text-sm text-slate-900 ring-1 ring-slate-200/70 focus:outline-none focus:ring-2 focus:ring-indigo-300"
              />
            </div>

            <Select
              icon={<SlidersHorizontal className="h-4 w-4" />}
              value={mode}
              onChange={setMode}
              options={[
                { value: "all", label: "Tous" },
                { value: "remote", label: "Remote" },
                { value: "hybride", label: "Hybride" },
              ]}
            />

            <Select
              icon={<Sparkles className="h-4 w-4" />}
              value={sort}
              onChange={setSort}
              options={[
                { value: "match", label: "Tri: Match" },
                { value: "recent", label: "Tri: Récent" },
              ]}
            />
          </div>
        </div>

        {/* jobs */}
        {rows.length === 0 ? (
          <div className="rounded-3xl bg-white/75 backdrop-blur-xl ring-1 ring-slate-200/70 shadow-sm p-8">
            <div className="text-xl font-black text-slate-900">
              Aucune offre trouvée
            </div>
            <div className="mt-2 text-slate-600">
              Essaie de modifier la recherche ou le mode.
            </div>
          </div>
        ) : (
          <div className="grid gap-4">
            {rows.map((j) => {
              const isSaved = saved.has(j.id);
              const isApplied = applied.has(j.id);
              return (
                <JobCard
                  key={j.id}
                  job={j}
                  saved={isSaved}
                  applied={isApplied}
                  onSave={() => toggleSaved(j.id)}
                  onApply={() => apply(j.id)}
                />
              );
            })}
          </div>
        )}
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

/* ================= UI ================= */

function Panel({ title, subtitle, icon, children }) {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-white/75 backdrop-blur-xl ring-1 ring-slate-200/70 shadow-[0_18px_70px_rgba(2,6,23,0.08)] p-6">
      <div className="pointer-events-none absolute inset-0 opacity-60 bg-[radial-gradient(900px_circle_at_30%_0%,rgba(99,102,241,0.12),transparent_55%)]" />
      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-sm font-semibold text-slate-600">
              {subtitle}
            </div>
            <div className="mt-1 text-xl font-black text-slate-900">
              {title}
            </div>
          </div>
          <div className="grid h-10 w-10 place-items-center rounded-2xl bg-indigo-500/10 ring-1 ring-indigo-200/70 text-indigo-700">
            {icon}
          </div>
        </div>

        <div className="mt-5">{children}</div>
      </div>
    </div>
  );
}

function Select({ icon, value, onChange, options }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-2xl bg-white/80 px-3 py-2 ring-1 ring-slate-200/70">
      <span className="text-indigo-600">{icon}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-transparent text-sm font-semibold text-slate-800 focus:outline-none"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function JobCard({ job, saved, applied, onSave, onApply }) {
  const badge = job.pct >= 90 ? "Top match" : job.pct >= 80 ? "Fort" : "Bon";

  return (
    <div className="group relative overflow-hidden rounded-3xl bg-white/75 backdrop-blur-xl ring-1 ring-slate-200/70 shadow-[0_18px_70px_rgba(2,6,23,0.08)] p-6 transition hover:-translate-y-1 hover:bg-white">
      <div className="pointer-events-none absolute inset-0 opacity-60 bg-[radial-gradient(900px_circle_at_30%_0%,rgba(168,85,247,0.10),transparent_55%)]" />

      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-lg font-black text-slate-900">{job.role}</div>
            <div className="mt-1 text-sm text-slate-600">{job.company}</div>

            <div className="mt-3 flex flex-wrap gap-2 text-xs">
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-900/5 px-3 py-1 font-bold text-slate-700 ring-1 ring-slate-200/70">
                <MapPin className="h-3.5 w-3.5" /> {job.city} • {job.type}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-900/5 px-3 py-1 font-bold text-slate-700 ring-1 ring-slate-200/70">
                <Clock className="h-3.5 w-3.5" /> il y a {job.postedDays}j
              </span>
              <span className="inline-flex items-center rounded-full bg-indigo-500/10 px-3 py-1 font-bold text-indigo-700 ring-1 ring-indigo-200/70">
                {badge}
              </span>
            </div>
          </div>

          <div className="text-right">
            <div className="inline-flex items-center rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-black text-indigo-700 ring-1 ring-indigo-200/70">
              {job.pct}%
            </div>

            <button
              type="button"
              onClick={onSave}
              className="mt-3 inline-flex items-center gap-2 rounded-2xl bg-white/80 px-3 py-2 text-xs font-bold text-slate-700 ring-1 ring-slate-200/70 transition hover:bg-white"
            >
              {saved ? (
                <BookmarkCheck className="h-4 w-4 text-indigo-600" />
              ) : (
                <Bookmark className="h-4 w-4" />
              )}
              {saved ? "Sauvegardé" : "Sauvegarder"}
            </button>
          </div>
        </div>

        <div className="mt-4 text-sm text-slate-700">{job.pitch}</div>

        <div className="mt-4 flex flex-wrap gap-2">
          {job.tags.map((t) => (
            <span
              key={t}
              className="rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-slate-700 ring-1 ring-slate-200/70"
            >
              {t}
            </span>
          ))}
        </div>

        {/* missing skills (clean, max 3) */}
        {job.missing.length > 0 && (
          <div className="mt-4 rounded-3xl bg-white/80 ring-1 ring-slate-200/70 p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="text-sm font-extrabold text-slate-900">
                Pour monter le score
              </div>
              <span className="text-xs font-bold text-slate-500">
                {job.missing.length} manquantes
              </span>
            </div>

            <div className="mt-2 flex flex-wrap gap-2">
              {job.missing.slice(0, 3).map((m) => (
                <span
                  key={m}
                  className="rounded-full bg-fuchsia-500/10 px-3 py-1 text-xs font-bold text-fuchsia-700 ring-1 ring-fuchsia-200/70"
                >
                  {m}
                </span>
              ))}
            </div>

            <div className="mt-2 text-xs text-slate-600">
              IA : ajoute ces keywords dans ton CV + un mini-projet.
            </div>
          </div>
        )}

        {/* actions */}
        <div className="mt-5 grid grid-cols-2 gap-3">
          <button
            type="button"
            className="rounded-2xl bg-white/80 px-4 py-3 text-sm font-bold text-slate-900 ring-1 ring-slate-200/70 transition hover:bg-white"
          >
            Détails
          </button>

          <button
            type="button"
            onClick={onApply}
            disabled={applied}
            className={[
              "rounded-2xl px-4 py-3 text-sm font-bold text-white shadow-sm transition",
              "bg-[linear-gradient(90deg,#2563EB,#6366F1,#A855F7)]",
              applied
                ? "opacity-60 cursor-not-allowed"
                : "hover:-translate-y-0.5",
            ].join(" ")}
          >
            {applied ? "Envoyée" : "Postuler"}
            <ArrowRight className="ml-2 inline-block h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
