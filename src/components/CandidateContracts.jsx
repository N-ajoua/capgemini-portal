// CandidateContracts.jsx
import React, { useMemo, useState } from "react";
import {
  FileText,
  FileSignature,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Download,
  Sparkles,
  ArrowRight,
} from "lucide-react";

export default function CandidateContracts() {
  const contracts = useMemo(
    () => [
      {
        id: "c-2026-01",
        title: "Contrat de stage • Frontend",
        company: "Capgemini",
        type: "Stage",
        startDate: "2026-02-10",
        endDate: "2026-06-10",
        status: "to_sign", // to_sign | signed | pending_validation | expired
        createdAt: "Aujourd’hui",
        steps: [
          { label: "Validation RH", done: true },
          { label: "Contrat généré", done: true },
          { label: "Signature candidat", done: false },
          { label: "Contresignature entreprise", done: false },
        ],
      },
      {
        id: "c-2025-12",
        title: "Convention de stage",
        company: "Capgemini",
        type: "Convention",
        startDate: "2026-01-15",
        endDate: "2026-05-15",
        status: "signed",
        createdAt: "Il y a 2 semaines",
        steps: [
          { label: "Validation RH", done: true },
          { label: "Contrat généré", done: true },
          { label: "Signature candidat", done: true },
          { label: "Contresignature entreprise", done: true },
        ],
      },
      {
        id: "c-2025-11",
        title: "Promesse d’embauche • Data Analyst",
        company: "Capgemini",
        type: "CDI",
        startDate: "2026-03-01",
        endDate: "—",
        status: "pending_validation",
        createdAt: "Il y a 3 jours",
        steps: [
          { label: "Validation RH", done: false },
          { label: "Contrat généré", done: false },
          { label: "Signature candidat", done: false },
          { label: "Contresignature entreprise", done: false },
        ],
      },
    ],
    [],
  );

  const [activeId, setActiveId] = useState(contracts[0]?.id ?? null);
  const active = contracts.find((c) => c.id === activeId) ?? contracts[0];

  const badge = (status) => {
    if (status === "to_sign")
      return {
        label: "À signer",
        cls: "bg-violet-600/10 text-violet-700 ring-violet-200/70",
        icon: <FileSignature className="h-4 w-4" />,
      };
    if (status === "signed")
      return {
        label: "Signé",
        cls: "bg-emerald-600/10 text-emerald-700 ring-emerald-200/70",
        icon: <CheckCircle2 className="h-4 w-4" />,
      };
    if (status === "pending_validation")
      return {
        label: "En validation",
        cls: "bg-amber-500/10 text-amber-700 ring-amber-200/70",
        icon: <Clock className="h-4 w-4" />,
      };
    return {
      label: "Expiré",
      cls: "bg-slate-500/10 text-slate-600 ring-slate-200/70",
      icon: <Clock className="h-4 w-4" />,
    };
  };

  const b = badge(active?.status);

  const onSign = () => {
    alert(
      "Signature (demo) ✅\nÀ brancher: e-signature + OTP/2FA + horodatage.",
    );
  };

  const onDownload = () => alert("Téléchargement (demo) ✅");
  const onRequestEdit = () => alert("Demande de correction envoyée (demo) ✅");

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr,1.7fr]">
      {/* LISTE CONTRATS */}
      <div className="rounded-3xl bg-white/75 backdrop-blur-xl ring-1 ring-slate-200/70 shadow-[0_18px_70px_rgba(2,6,23,0.08)] overflow-hidden">
        <div className="p-5 border-b border-slate-200/70">
          <div className="flex items-center justify-between gap-3">
            <div className="text-lg font-black text-slate-900">Contrats</div>
            <span className="rounded-full bg-slate-900/5 px-3 py-1 text-xs font-semibold text-slate-600 ring-1 ring-slate-200/70">
              {contracts.length} documents
            </span>
          </div>
          <div className="mt-2 text-sm font-semibold text-slate-600">
            Réception après{" "}
            <span className="text-indigo-600">validation RH</span> • signature
            sécurisée
          </div>
        </div>

        <div className="max-h-[520px] overflow-auto no-scrollbar">
          {contracts.map((c) => {
            const isActive = c.id === activeId;
            const bb = badge(c.status);
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setActiveId(c.id)}
                className={[
                  "w-full text-left p-5 transition border-b border-slate-200/60",
                  isActive ? "bg-white" : "bg-white/70 hover:bg-white",
                ].join(" ")}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="font-extrabold text-slate-900 truncate">
                      {c.title}
                    </div>
                    <div className="mt-1 text-xs font-semibold text-slate-600">
                      {c.company} • Type:{" "}
                      <span className="text-slate-900">{c.type}</span>
                    </div>
                    <div className="mt-2 text-sm text-slate-700 truncate">
                      Début: {c.startDate} • Fin: {c.endDate}
                    </div>
                  </div>

                  <span
                    className={[
                      "shrink-0 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold ring-1",
                      bb.cls,
                    ].join(" ")}
                  >
                    {bb.icon}
                    {bb.label}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* DÉTAIL + SIGNATURE */}
      <div className="rounded-3xl bg-white/75 backdrop-blur-xl ring-1 ring-slate-200/70 shadow-[0_18px_70px_rgba(2,6,23,0.08)] overflow-hidden">
        <div className="p-6 border-b border-slate-200/70">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="text-xl font-black text-slate-900">
                {active?.title}
              </div>
              <div className="mt-1 text-sm font-semibold text-slate-600">
                {active?.company} • Type:{" "}
                <span className="text-slate-900">{active?.type}</span>
                {" • "}
                Créé: {active?.createdAt}
              </div>
            </div>

            <span
              className={[
                "inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold ring-1",
                b?.cls,
              ].join(" ")}
            >
              {b?.icon}
              {b?.label}
            </span>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <Meta label="Début" value={active?.startDate} />
            <Meta label="Fin" value={active?.endDate} />
            <Meta label="ID" value={active?.id} mono />
          </div>
        </div>

        <div className="p-6">
          {/* STEPS */}
          <div className="rounded-3xl bg-white/80 ring-1 ring-slate-200/70 p-5">
            <div className="flex items-center justify-between gap-3">
              <div className="font-extrabold text-slate-900">
                Workflow de validation
              </div>
              <span className="inline-flex items-center gap-2 rounded-full bg-slate-900/5 px-3 py-1 text-xs font-semibold text-slate-600 ring-1 ring-slate-200/70">
                <ShieldCheck className="h-4 w-4 text-indigo-600" />
                Traçabilité
              </span>
            </div>

            <div className="mt-4 space-y-2">
              {(active?.steps ?? []).map((s, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 ring-1 ring-slate-200/70"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={[
                        "grid h-8 w-8 place-items-center rounded-xl ring-1",
                        s.done
                          ? "bg-emerald-500/10 text-emerald-700 ring-emerald-200/70"
                          : "bg-slate-500/10 text-slate-600 ring-slate-200/70",
                      ].join(" ")}
                    >
                      {s.done ? (
                        <CheckCircle2 className="h-4 w-4" />
                      ) : (
                        <Clock className="h-4 w-4" />
                      )}
                    </span>
                    <span className="font-semibold text-slate-800">
                      {s.label}
                    </span>
                  </div>
                  <span className="text-xs font-bold text-slate-500">
                    {s.done ? "OK" : "En attente"}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* PREVIEW + ACTIONS */}
          <div className="mt-6 grid gap-4 lg:grid-cols-[1.2fr,0.8fr]">
            <div className="relative overflow-hidden rounded-3xl bg-white/80 ring-1 ring-slate-200/70 p-5">
              <div className="pointer-events-none absolute inset-0 opacity-70 bg-[radial-gradient(900px_circle_at_25%_0%,rgba(99,102,241,0.14),transparent_58%)]" />
              <div className="relative">
                <div className="flex items-center justify-between gap-3">
                  <div className="font-extrabold text-slate-900">
                    Aperçu du document
                  </div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-slate-900/5 px-3 py-1 text-xs font-semibold text-slate-600 ring-1 ring-slate-200/70">
                    <FileText className="h-4 w-4 text-indigo-600" />
                    PDF (demo)
                  </span>
                </div>

                <div className="mt-4 rounded-2xl bg-white p-4 ring-1 ring-slate-200/70 text-sm text-slate-700 leading-relaxed">
                  <div className="font-bold text-slate-900">
                    {active?.type} • {active?.company}
                  </div>
                  <div className="mt-2">
                    Ceci est un aperçu UI (sans fichier réel).
                    <br />À brancher ensuite : génération PDF + stockage + lien
                    + preuve.
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    <Tag>Clauses</Tag>
                    <Tag>Salaire</Tag>
                    <Tag>Période</Tag>
                    <Tag>Confidentialité</Tag>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-white/80 ring-1 ring-slate-200/70 p-5">
              <div className="font-extrabold text-slate-900">
                Actions rapides
              </div>
              <div className="mt-2 text-sm font-semibold text-slate-600">
                Signature avec vérification simple + audit.
              </div>

              <div className="mt-4 grid gap-3">
                <button
                  type="button"
                  onClick={onDownload}
                  className="
                    inline-flex items-center justify-center gap-2 rounded-2xl
                    bg-white px-4 py-3 ring-1 ring-slate-200/70
                    text-sm font-bold text-slate-800
                    transition hover:-translate-y-0.5 hover:bg-white
                  "
                >
                  <Download className="h-4 w-4 text-slate-500" />
                  Télécharger
                </button>

                <button
                  type="button"
                  onClick={onRequestEdit}
                  className="
                    inline-flex items-center justify-center gap-2 rounded-2xl
                    bg-white px-4 py-3 ring-1 ring-slate-200/70
                    text-sm font-bold text-slate-800
                    transition hover:-translate-y-0.5 hover:bg-white
                  "
                >
                  <Sparkles className="h-4 w-4 text-indigo-600" />
                  Demander correction (IA)
                </button>

                <button
                  type="button"
                  onClick={onSign}
                  className="
                    group inline-flex items-center justify-center gap-2 rounded-2xl
                    px-4 py-3 text-sm font-bold text-white
                    bg-[linear-gradient(90deg,#2563EB,#6366F1,#A855F7)]
                    shadow-[0_18px_60px_rgba(99,102,241,0.20)]
                    transition hover:-translate-y-0.5 hover:shadow-[0_30px_110px_rgba(168,85,247,0.22)]
                    active:translate-y-0
                    disabled:opacity-50 disabled:cursor-not-allowed
                  "
                  disabled={active?.status !== "to_sign"}
                  title={
                    active?.status !== "to_sign"
                      ? "Signature disponible uniquement si le statut est 'À signer'"
                      : "Signer maintenant"
                  }
                >
                  Signer maintenant
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </button>
              </div>

              <div className="mt-5 rounded-2xl bg-slate-900/5 p-4 ring-1 ring-slate-200/70 text-sm text-slate-700">
                <div className="font-black text-slate-900">Règle métier</div>
                <ul className="mt-2 space-y-1 font-semibold">
                  <li>• Contrat visible seulement après validation RH.</li>
                  <li>• Type = Stage / CDI / CDD / Freelance / Convention.</li>
                  <li>
                    • Signature = OTP/2FA + preuve + horodatage (plus tard).
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <style>{`
          .no-scrollbar::-webkit-scrollbar { display: none; }
          .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        `}</style>
      </div>
    </div>
  );
}

function Meta({ label, value, mono }) {
  return (
    <div className="rounded-2xl bg-white/80 ring-1 ring-slate-200/70 p-4">
      <div className="text-[11px] font-bold text-slate-500">{label}</div>
      <div
        className={[
          "mt-1 text-sm font-extrabold text-slate-900",
          mono ? "font-mono text-[13px]" : "",
        ].join(" ")}
      >
        {value}
      </div>
    </div>
  );
}

function Tag({ children }) {
  return (
    <span className="rounded-full bg-slate-900/5 px-3 py-1 text-xs font-bold text-slate-700 ring-1 ring-slate-200/70">
      {children}
    </span>
  );
}
