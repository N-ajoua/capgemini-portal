// CandidateMessages.jsx
import React, { useMemo, useState } from "react";
import {
  Search,
  Sparkles,
  Send,
  Paperclip,
  CheckCircle2,
  CircleDot,
  ArrowRight,
} from "lucide-react";

export default function CandidateMessages() {
  const threads = useMemo(
    () => [
      {
        id: "t1",
        name: "Recruteur • Capgemini",
        role: "Talent Acquisition",
        last: "Pouvez-vous préciser votre disponibilité ?",
        unread: true,
        online: true,
        messages: [
          {
            from: "them",
            text: "Bonjour 👋 Votre profil est très intéressant pour un poste Frontend.",
            time: "Hier 16:12",
          },
          {
            from: "them",
            text: "Pouvez-vous préciser votre disponibilité et votre mobilité ?",
            time: "Hier 16:13",
          },
        ],
      },
      {
        id: "t2",
        name: "Talent Acquisition",
        role: "Data • Business",
        last: "Vous êtes ouvert(e) au hybride ?",
        unread: false,
        online: false,
        messages: [
          {
            from: "them",
            text: "Nous avons une opportunité en data (junior) basée à Casablanca.",
            time: "Il y a 3 jours",
          },
          {
            from: "them",
            text: "Vous êtes ouvert(e) au hybride ?",
            time: "Il y a 3 jours",
          },
        ],
      },
      {
        id: "t3",
        name: "Support",
        role: "Plateforme",
        last: "Votre CV a bien été importé ✅",
        unread: false,
        online: true,
        messages: [
          {
            from: "them",
            text: "Votre CV a bien été importé ✅",
            time: "Il y a 1 semaine",
          },
          {
            from: "them",
            text: "Besoin d’aide pour améliorer votre score ?",
            time: "Il y a 1 semaine",
          },
        ],
      },
    ],
    [],
  );

  const [activeId, setActiveId] = useState(threads[0].id);
  const [search, setSearch] = useState("");
  const [draft, setDraft] = useState("");

  const active = threads.find((t) => t.id === activeId) ?? threads[0];

  const filtered = threads.filter((t) => {
    const hay = `${t.name} ${t.role} ${t.last}`.toLowerCase();
    return hay.includes(search.toLowerCase());
  });

  const aiSuggestions = useMemo(() => {
    if (!active) return [];
    // Suggestions “IA” contextuelles simples (tu brancheras ton modèle plus tard)
    if (active.id === "t1") {
      return [
        "Bonjour, je suis disponible à partir de lundi. Je suis basé(e) à Casablanca et ouvert(e) au télétravail/hybride.",
        "Merci ! Je peux commencer immédiatement. Mobilité : Casablanca + possibilité de déplacements selon besoin.",
        "Bonjour, je suis disponible cette semaine pour un échange. Voici mes créneaux : mardi/mercredi après-midi.",
      ];
    }
    if (active.id === "t2") {
      return [
        "Oui, je suis ouvert(e) au mode hybride. Je peux venir 2–3 jours/semaine sur site.",
        "Merci pour l’opportunité ! Je suis partant(e) pour un premier échange et je suis flexible sur l’hybride.",
        "Oui, hybride me convient. Pouvez-vous préciser la stack/mission et le niveau d’expérience attendu ?",
      ];
    }
    return [
      "Merci ! Pouvez-vous me dire quelles sections améliorer pour augmenter mon score ?",
      "Très bien, je veux optimiser mon profil. Quelles compétences sont les plus importantes ?",
      "Merci, je vais mettre à jour mon profil aujourd’hui.",
    ];
  }, [active]);

  const onUseSuggestion = (txt) => setDraft(txt);

  const onSend = () => {
    if (!draft.trim()) return;
    // UI-only: on simule un envoi (tu brancheras backend après)
    alert("Message envoyé (demo) ✅");
    setDraft("");
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[0.95fr,1.65fr]">
      {/* ================= LEFT: THREAD LIST ================= */}
      <div className="rounded-3xl bg-white/75 backdrop-blur-xl ring-1 ring-slate-200/70 shadow-[0_18px_70px_rgba(2,6,23,0.08)] overflow-hidden">
        <div className="p-4 border-b border-slate-200/70">
          <div className="flex items-center justify-between gap-3">
            <div className="font-black text-slate-900">Inbox</div>
            <span className="rounded-full bg-slate-900/5 px-3 py-1 text-xs font-semibold text-slate-600 ring-1 ring-slate-200/70">
              {filtered.length} conversations
            </span>
          </div>

          <div className="mt-3 flex items-center gap-2 rounded-2xl bg-white/80 px-3 py-2 ring-1 ring-slate-200/70">
            <Search className="h-4 w-4 text-slate-500" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher…"
              className="w-full bg-transparent text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
            />
          </div>
        </div>

        <div className="max-h-[560px] overflow-auto no-scrollbar">
          {filtered.map((t) => {
            const isActive = t.id === activeId;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveId(t.id)}
                className={[
                  "w-full text-left p-4 transition",
                  "border-b border-slate-200/60",
                  isActive ? "bg-white" : "bg-white/70 hover:bg-white",
                ].join(" ")}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-slate-900 truncate">
                        {t.name}
                      </span>
                      {t.online ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-700 ring-1 ring-emerald-200/70">
                          <CircleDot className="h-3 w-3" />
                          Online
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-slate-500/10 px-2 py-0.5 text-[10px] font-bold text-slate-600 ring-1 ring-slate-200/70">
                          Offline
                        </span>
                      )}
                    </div>
                    <div className="text-xs font-semibold text-slate-600 truncate">
                      {t.role}
                    </div>
                    <div className="mt-2 text-sm text-slate-700 truncate">
                      {t.last}
                    </div>
                  </div>

                  <div className="shrink-0 flex flex-col items-end gap-2">
                    {t.unread && (
                      <span className="h-2.5 w-2.5 rounded-full bg-violet-500 shadow-[0_0_0_4px_rgba(168,85,247,0.14)]" />
                    )}
                    <ArrowRight
                      className={[
                        "h-4 w-4 transition-transform",
                        isActive
                          ? "translate-x-0 text-indigo-600"
                          : "text-slate-300",
                      ].join(" ")}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ================= RIGHT: CHAT ================= */}
      <div className="rounded-3xl bg-white/75 backdrop-blur-xl ring-1 ring-slate-200/70 shadow-[0_18px_70px_rgba(2,6,23,0.08)] overflow-hidden">
        {/* Chat header */}
        <div className="p-5 border-b border-slate-200/70">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-lg font-black text-slate-900">
                {active?.name}
              </div>
              <div className="text-sm font-semibold text-slate-600">
                {active?.role}
              </div>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 ring-1 ring-slate-200/70">
              <Sparkles className="h-4 w-4 text-indigo-600" />
              <span className="text-xs font-bold text-slate-700">
                Réponses IA (demo)
              </span>
            </div>
          </div>
        </div>

        {/* Chat body */}
        <div className="p-5">
          <div className="max-h-[360px] overflow-auto pr-1 no-scrollbar">
            <div className="space-y-3">
              {(active?.messages ?? []).map((m, idx) => {
                const mine = m.from === "me";
                return (
                  <div
                    key={idx}
                    className={[
                      "flex",
                      mine ? "justify-end" : "justify-start",
                      "animate-[msgIn_260ms_ease-out_both]",
                    ].join(" ")}
                  >
                    <div
                      className={[
                        "max-w-[86%] rounded-3xl px-4 py-3 ring-1",
                        mine
                          ? "bg-[linear-gradient(90deg,#2563EB,#6366F1,#A855F7)] text-white ring-indigo-200/40 shadow-[0_18px_55px_rgba(99,102,241,0.18)]"
                          : "bg-white/85 text-slate-800 ring-slate-200/70",
                      ].join(" ")}
                    >
                      <div className="text-sm font-semibold leading-relaxed">
                        {m.text}
                      </div>
                      <div
                        className={[
                          "mt-1 text-[11px] font-bold",
                          mine ? "text-white/85" : "text-slate-500",
                        ].join(" ")}
                      >
                        {m.time}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* AI suggestions */}
          <div className="mt-5 rounded-3xl bg-white/70 ring-1 ring-slate-200/70 p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="font-extrabold text-slate-900">
                Suggestions IA
              </div>
              <span className="inline-flex items-center gap-2 rounded-full bg-slate-900/5 px-3 py-1 text-xs font-semibold text-slate-600 ring-1 ring-slate-200/70">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Prêtes à utiliser
              </span>
            </div>

            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {aiSuggestions.map((s, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => onUseSuggestion(s)}
                  className="
                    group text-left rounded-2xl bg-white/85 px-4 py-3
                    ring-1 ring-slate-200/70
                    text-sm font-semibold text-slate-700
                    transition hover:-translate-y-0.5 hover:bg-white
                  "
                >
                  <span className="line-clamp-3">{s}</span>
                  <div className="mt-2 text-xs font-bold text-indigo-600">
                    Utiliser →
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Composer */}
          <div className="mt-5 flex flex-col gap-3 rounded-3xl bg-white/70 ring-1 ring-slate-200/70 p-4">
            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Écrire un message…"
              rows={3}
              className="
                w-full resize-none rounded-2xl bg-white/85 px-4 py-3
                text-sm font-semibold text-slate-800 placeholder:text-slate-400
                ring-1 ring-slate-200/70 focus:outline-none
              "
            />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                className="
                  inline-flex items-center gap-2 rounded-2xl bg-white/85 px-4 py-3
                  text-sm font-bold text-slate-700 ring-1 ring-slate-200/70
                  transition hover:-translate-y-0.5 hover:bg-white
                "
                onClick={() => alert("Upload (demo)")}
              >
                <Paperclip className="h-4 w-4 text-slate-500" />
                Joindre
              </button>

              <button
                type="button"
                onClick={onSend}
                className="
                  group inline-flex items-center justify-center gap-2
                  rounded-2xl px-5 py-3 text-sm font-bold text-white
                  bg-[linear-gradient(90deg,#2563EB,#6366F1,#A855F7)]
                  shadow-[0_18px_60px_rgba(99,102,241,0.20)]
                  transition hover:-translate-y-0.5 hover:shadow-[0_30px_110px_rgba(168,85,247,0.22)]
                  active:translate-y-0
                "
              >
                Envoyer
                <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>

        <style>{`
          @keyframes msgIn {
            from { opacity: 0; transform: translateY(8px); filter: blur(6px); }
            to   { opacity: 1; transform: translateY(0); filter: blur(0); }
          }
          .no-scrollbar::-webkit-scrollbar { display: none; }
          .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
          .line-clamp-3{
            display:-webkit-box;
            -webkit-line-clamp:3;
            -webkit-box-orient:vertical;
            overflow:hidden;
          }
        `}</style>
      </div>
    </div>
  );
}
