// CandidateProfile.jsx
import React, { useMemo, useState } from "react";
import { FileText, Plus, X, UploadCloud } from "lucide-react";

export default function CandidateProfile({ profile, setProfile }) {
  const [skillInput, setSkillInput] = useState("");

  const score = useMemo(() => {
    let s = 55;
    if (profile.fullName.trim().length > 3) s += 10;
    if (profile.headline.trim().length > 8) s += 10;
    if (profile.city.trim().length > 2) s += 5;
    if (profile.skills.length >= 4) s += 10;
    if (profile.cv) s += 10;
    return Math.min(100, s);
  }, [profile]);

  function addSkill() {
    const v = skillInput.trim();
    if (!v) return;
    if (profile.skills.map((x) => x.toLowerCase()).includes(v.toLowerCase()))
      return;
    setProfile((p) => ({ ...p, skills: [...p.skills, v] }));
    setSkillInput("");
  }

  function removeSkill(v) {
    setProfile((p) => ({ ...p, skills: p.skills.filter((x) => x !== v) }));
  }

  function onUpload(e) {
    const f = e.target.files?.[0];
    if (!f) return;
    setProfile((p) => ({
      ...p,
      cv: { name: f.name, sizeKb: Math.round(f.size / 1024) },
    }));
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3 animate-[fadeIn_420ms_ease-out_both]">
      <Card
        className="lg:col-span-2"
        title="Profil"
        subtitle="Informations principales"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label="Nom complet"
            value={profile.fullName}
            onChange={(v) => setProfile((p) => ({ ...p, fullName: v }))}
          />
          <Field
            label="Ville"
            value={profile.city}
            onChange={(v) => setProfile((p) => ({ ...p, city: v }))}
          />
        </div>

        <div className="mt-4">
          <label className="text-sm font-semibold text-slate-700">
            Titre / Headline
          </label>
          <input
            value={profile.headline}
            onChange={(e) =>
              setProfile((p) => ({ ...p, headline: e.target.value }))
            }
            className="mt-2 w-full rounded-2xl bg-white/80 px-4 py-3 text-slate-900 ring-1 ring-slate-200/70 focus:outline-none focus:ring-2 focus:ring-indigo-300"
            placeholder="Ex: Frontend React • UI • Tailwind"
          />
        </div>

        <div className="mt-6">
          <div className="text-sm font-semibold text-slate-700">
            Compétences
          </div>
          <div className="mt-3 flex gap-2">
            <input
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addSkill()}
              className="flex-1 rounded-2xl bg-white/80 px-4 py-3 text-slate-900 ring-1 ring-slate-200/70 focus:outline-none focus:ring-2 focus:ring-indigo-300"
              placeholder="Ex: SQL, Figma, Node.js..."
            />
            <button
              type="button"
              onClick={addSkill}
              className="inline-flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold text-white bg-[linear-gradient(90deg,#2563EB,#6366F1,#A855F7)] shadow-sm transition hover:-translate-y-0.5"
            >
              <Plus className="h-4 w-4" />
              Ajouter
            </button>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            {profile.skills.map((s) => (
              <span
                key={s}
                className="inline-flex items-center gap-2 rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-bold text-indigo-700 ring-1 ring-indigo-200/70"
              >
                {s}
                <button
                  type="button"
                  onClick={() => removeSkill(s)}
                  className="rounded-full hover:bg-white/60"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </span>
            ))}
          </div>
        </div>
      </Card>

      <Card title="CV & Score" subtitle="Optimisation IA">
        <div className="flex items-center justify-between">
          <div className="text-4xl font-black text-slate-900">{score}</div>
          <span className="rounded-full bg-slate-900/5 px-3 py-1 text-xs font-bold text-slate-700 ring-1 ring-slate-200/70">
            Score
          </span>
        </div>

        <div className="mt-4 h-2 rounded-full bg-slate-200/70 overflow-hidden">
          <div
            className="h-full bg-[linear-gradient(90deg,#2563EB,#6366F1,#A855F7)]"
            style={{ width: `${score}%` }}
          />
        </div>

        <div className="mt-6 rounded-3xl bg-white/80 ring-1 ring-slate-200/70 p-4">
          <div className="flex items-center gap-2 font-extrabold text-slate-900">
            <div className="grid h-10 w-10 place-items-center rounded-2xl text-white bg-[linear-gradient(135deg,#2563EB,#6366F1,#A855F7)]">
              <FileText className="h-5 w-5" />
            </div>
            Importer votre CV
          </div>

          <label className="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold text-white bg-[linear-gradient(90deg,#2563EB,#6366F1,#A855F7)] shadow-sm transition hover:-translate-y-0.5">
            <UploadCloud className="h-4 w-4" />
            Choisir un fichier
            <input type="file" className="hidden" onChange={onUpload} />
          </label>

          {profile.cv && (
            <div className="mt-4 rounded-2xl bg-white/90 ring-1 ring-slate-200/70 px-4 py-3">
              <div className="text-sm font-semibold text-slate-900">
                {profile.cv.name}
              </div>
              <div className="text-xs text-slate-600">
                {profile.cv.sizeKb} KB
              </div>
            </div>
          )}
        </div>
      </Card>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); filter: blur(8px); }
          to   { opacity: 1; transform: translateY(0); filter: blur(0); }
        }
      `}</style>
    </div>
  );
}

function Card({ title, subtitle, className = "", children }) {
  return (
    <div
      className={[
        "relative overflow-hidden rounded-3xl bg-white/75 backdrop-blur-xl",
        "ring-1 ring-slate-200/70 shadow-[0_18px_70px_rgba(2,6,23,0.08)]",
        "p-6 transition hover:-translate-y-1 hover:bg-white",
        className,
      ].join(" ")}
    >
      <div className="pointer-events-none absolute inset-0 opacity-60 bg-[radial-gradient(900px_circle_at_30%_0%,rgba(99,102,241,0.12),transparent_55%)]" />
      <div className="relative">
        <div className="text-sm font-semibold text-slate-600">{subtitle}</div>
        <div className="mt-1 text-xl font-black text-slate-900">{title}</div>
        <div className="mt-5">{children}</div>
      </div>
    </div>
  );
}

function Field({ label, value, onChange }) {
  return (
    <div>
      <label className="text-sm font-semibold text-slate-700">{label}</label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full rounded-2xl bg-white/80 px-4 py-3 text-slate-900 ring-1 ring-slate-200/70 focus:outline-none focus:ring-2 focus:ring-indigo-300"
      />
    </div>
  );
}
