import React, { useEffect, useRef, useState } from "react";
import {
  Bot,
  Send,
  Sparkles,
  X,
  Copy,
  Mic,
  Upload,
  FileText,
} from "lucide-react";

import {
  createInitialContext,
  respondToUser,
  handleAction,
} from "./recruiterChatbot.logic";

function cls(...a) {
  return a.filter(Boolean).join(" ");
}

function downloadFile(filename, text, mime = "text/plain;charset=utf-8") {
  const blob = new Blob([text], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function speak(text) {
  if (!("speechSynthesis" in window)) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "fr-FR";
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
}

function useSpeechToText({ onText }) {
  const [listening, setListening] = useState(false);
  const recRef = useRef(null);

  useEffect(() => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return;

    const rec = new SR();
    rec.lang = "fr-FR";
    rec.interimResults = true;
    rec.continuous = false;

    rec.onresult = (e) => {
      const transcript = Array.from(e.results)
        .map((r) => r[0].transcript)
        .join(" ");
      if (e.results?.[0]?.isFinal) onText(transcript);
    };
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);

    recRef.current = rec;
  }, [onText]);

  function start() {
    if (!recRef.current) return;
    setListening(true);
    recRef.current.start();
  }
  function stop() {
    if (!recRef.current) return;
    setListening(false);
    try {
      recRef.current.stop();
    } catch {}
  }

  const supported = !!(
    window.SpeechRecognition || window.webkitSpeechRecognition
  );
  return { listening, start, stop, supported };
}

function QuickButton({ label, onClick, variant = "primary" }) {
  const base =
    "rounded-2xl px-3 py-2 text-xs font-black transition active:translate-y-0";
  const primary =
    "text-white bg-[linear-gradient(90deg,#2563EB,#6366F1,#A855F7)] shadow-[0_14px_50px_rgba(99,102,241,0.22)] hover:-translate-y-0.5";
  const soft =
    "text-slate-800 bg-white/70 ring-1 ring-slate-200/70 hover:bg-white";

  return (
    <button
      type="button"
      onClick={onClick}
      className={cls(base, variant === "primary" ? primary : soft)}
    >
      {label}
    </button>
  );
}

function ScoreBadge({ score }) {
  return (
    <div className="text-right">
      <div className="text-2xl font-black bg-[linear-gradient(90deg,#2563EB,#6366F1,#A855F7)] bg-clip-text text-transparent">
        {score}%
      </div>
      <div className="text-[10px] font-semibold text-slate-500">matching</div>
    </div>
  );
}

function CandidateCard({ item, onSelect, onAction }) {
  return (
    <div className="rounded-3xl bg-white/80 ring-1 ring-slate-200/70 p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="text-sm font-black text-slate-900">{item.title}</div>
          <div className="mt-1 text-xs font-semibold text-slate-600">
            {item.subtitle}
          </div>

          <div className="mt-2 flex flex-wrap gap-2">
            {(item.tags || []).map((t) => (
              <span
                key={t}
                className="rounded-full bg-slate-900/5 px-2 py-1 text-[11px] font-semibold text-slate-700 ring-1 ring-slate-200/70"
              >
                {t}
              </span>
            ))}
          </div>

          {!!item.gaps?.length && (
            <div className="mt-2 text-[11px] font-semibold text-slate-600">
              <span className="text-slate-500">Gaps:</span>{" "}
              {item.gaps.slice(0, 4).join(", ")}
            </div>
          )}
        </div>

        <ScoreBadge score={item.score} />
      </div>

      {/* ✅ Boutons demandés */}
      <div className="mt-3 flex flex-wrap gap-2">
        <QuickButton
          label="Sélectionner"
          variant="soft"
          onClick={() => onSelect(item.id)}
        />
        <QuickButton
          label="Générer entretien"
          onClick={() => onAction("INTERVIEW", { candidateId: item.id })}
        />
        <QuickButton
          label="Générer certificat"
          onClick={() =>
            onAction("CERTIFICATE", {
              candidateId: item.id,
              kind: "Attestation",
            })
          }
        />
        <QuickButton
          label="Générer contrat"
          variant="soft"
          onClick={() =>
            onAction("CONTRACT", { candidateId: item.id, type: "CDI" })
          }
        />
      </div>
    </div>
  );
}

function Editor({ title, text }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {}
  }

  return (
    <div className="rounded-3xl bg-slate-950 ring-1 ring-slate-900/20 p-4">
      <div className="flex items-center justify-between gap-2">
        <div className="text-xs font-black text-slate-200">{title}</div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => speak(text)}
            className="inline-flex items-center gap-2 rounded-2xl bg-white/10 px-3 py-2 text-xs font-bold text-white hover:bg-white/15"
          >
            Lire
          </button>

          <button
            type="button"
            onClick={() => downloadFile(`${title}.txt`, text)}
            className="inline-flex items-center gap-2 rounded-2xl bg-white/10 px-3 py-2 text-xs font-bold text-white hover:bg-white/15"
          >
            Télécharger
          </button>

          <button
            type="button"
            onClick={copy}
            className="inline-flex items-center gap-2 rounded-2xl bg-white/10 px-3 py-2 text-xs font-bold text-white hover:bg-white/15"
          >
            <Copy className="h-4 w-4" />
            {copied ? "Copié" : "Copier"}
          </button>
        </div>
      </div>

      <pre className="mt-3 whitespace-pre-wrap text-[12px] leading-relaxed text-slate-50">
        {text}
      </pre>
    </div>
  );
}

export default function RecruiterChatbot({
  offers = [],
  candidates = [],
  isOpen,
  onClose,
  onNavigate,
  onUpdateCandidateStage,
}) {
  const [ctx, setCtx] = useState(() => createInitialContext());
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      type: "info",
      content:
        `Tape en langage naturel 👇\n` +
        `Ex: "cherche profil react tailwind dispo 14j casablanca"\n`,
    },
  ]);
  const [quickActions, setQuickActions] = useState([]);
  const listRef = useRef(null);

  const { listening, start, stop, supported } = useSpeechToText({
    onText: (t) => setInput((prev) => (prev ? prev + " " + t : t)),
  });

  useEffect(() => {
    if (!listRef.current) return;
    listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages, quickActions]);

  if (!isOpen) return null;

  function pushAssistant(payload) {
    const newMsgs = payload.messages || [];

    newMsgs.forEach((m) => {
      if (m.type === "pipeline_action") {
        const { candidateId, stage } = m.content || {};
        if (
          typeof onUpdateCandidateStage === "function" &&
          candidateId &&
          stage
        ) {
          onUpdateCandidateStage(candidateId, stage);
        }
      }
    });

    setMessages((m) => [...m, ...newMsgs]);
    setQuickActions(payload.quick || []);
    setCtx({ ...(payload.ctx || ctx) });

    if (payload.nav && typeof onNavigate === "function")
      onNavigate(payload.nav);
  }

  function send() {
    const text = input.trim();
    if (!text) return;

    setInput("");
    setMessages((m) => [...m, { role: "user", type: "text", content: text }]);

    const payload = respondToUser({
      text,
      offers,
      candidates,
      ctx: { ...ctx },
    });
    pushAssistant(payload);
  }

  function onQuick(action, payload) {
    const res = handleAction({
      action,
      payload,
      offers,
      candidates,
      ctx: { ...ctx },
    });
    pushAssistant(res);
  }

  function selectCandidate(candidateId) {
    const payload = respondToUser({
      text: candidateId,
      offers,
      candidates,
      ctx: { ...ctx },
    });
    pushAssistant(payload);
  }

  function uploadCV(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    const msg =
      `📎 CV reçu: ${file.name}\n` +
      `Suggestion IA (mock): extraction compétences + scoring + questions entretien.`;

    setMessages((m) => [
      ...m,
      { role: "assistant", type: "info", content: msg },
    ]);
  }

  return (
    <div className="rounded-3xl bg-white/75 backdrop-blur-xl ring-1 ring-slate-200/70 shadow-[0_18px_70px_rgba(2,6,23,0.08)] overflow-hidden">
      <div className="flex items-center justify-between gap-3 p-5">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-2xl bg-[linear-gradient(135deg,#2563EB,#6366F1,#A855F7)] text-white shadow-sm">
            <Bot className="h-5 w-5" />
          </div>
          <div>
            <div className="text-base font-black text-slate-900">
              Assistant IA RH
            </div>
            <div className="text-xs font-semibold text-slate-600">
              Matching • Entretien • Certificat
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/70 ring-1 ring-slate-200/70 text-slate-700 transition hover:bg-white"
          aria-label="Fermer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="px-5 pb-4">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-3xl bg-white/70 ring-1 ring-slate-200/70 p-4">
          <div className="flex items-center gap-2 text-sm font-black text-slate-900">
            <Sparkles className="h-4 w-4 text-indigo-600" />
            Import CV (mock)
          </div>

          <label className="inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-white px-3 py-2 text-xs font-black text-slate-800 ring-1 ring-slate-200/70 hover:bg-slate-50">
            <Upload className="h-4 w-4" />
            Upload CV
            <input type="file" className="hidden" onChange={uploadCV} />
          </label>
        </div>

        <div
          ref={listRef}
          className="h-[520px] overflow-y-auto rounded-3xl bg-white/60 ring-1 ring-slate-200/70 p-4"
        >
          <div className="grid gap-3">
            {messages.map((m, idx) => {
              const isUser = m.role === "user";

              return (
                <div
                  key={idx}
                  className={cls(
                    "max-w-[92%] rounded-3xl p-4 ring-1",
                    isUser
                      ? "ml-auto bg-slate-900 text-white ring-slate-900/20"
                      : "bg-white/80 text-slate-800 ring-slate-200/70",
                  )}
                >
                  {(m.type === "text" ||
                    m.type === "info" ||
                    m.type === "warning" ||
                    m.type === "question") && (
                    <pre className="whitespace-pre-wrap text-sm font-semibold leading-relaxed">
                      {m.content}
                    </pre>
                  )}

                  {m.type === "editor" && (
                    <Editor title={m.content.title} text={m.content.text} />
                  )}

                  {m.type === "cards" && (
                    <div className="grid gap-3">
                      <div className="text-sm font-black text-slate-900">
                        {m.content.title}
                      </div>
                      {m.content.items.map((it) => (
                        <CandidateCard
                          key={it.id}
                          item={it}
                          onSelect={selectCandidate}
                          onAction={onQuick}
                        />
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {quickActions?.length ? (
              <div className="flex flex-wrap gap-2">
                {quickActions.map((q, i) => (
                  <QuickButton
                    key={i}
                    label={q.label}
                    onClick={() => onQuick(q.action, q.payload)}
                  />
                ))}
              </div>
            ) : null}
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2 rounded-3xl bg-white/80 ring-1 ring-slate-200/70 p-2">
          <div className="ml-2 inline-flex items-center gap-2 text-xs font-black text-slate-700">
            <FileText className="h-4 w-4 text-indigo-600" />
            RH
          </div>

          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder='Ex: "cherche profil react tailwind dispo 14j casablanca"'
            className="w-full bg-transparent px-2 py-2 text-sm font-semibold text-slate-800 placeholder:text-slate-400 focus:outline-none"
          />

          <button
            type="button"
            disabled={!supported}
            onClick={() => (listening ? stop() : start())}
            className={cls(
              "inline-flex items-center gap-2 rounded-2xl px-3 py-2 text-sm font-black ring-1 transition",
              supported
                ? "bg-white/80 text-slate-800 ring-slate-200/70 hover:bg-white"
                : "bg-white/40 text-slate-400 ring-slate-200/40 cursor-not-allowed",
            )}
          >
            <Mic className="h-4 w-4" />
            {listening ? "Écoute..." : "Vocal"}
          </button>

          <button
            type="button"
            onClick={send}
            className="inline-flex items-center gap-2 rounded-2xl px-4 py-2 text-sm font-black text-white
            bg-[linear-gradient(90deg,#2563EB,#6366F1,#A855F7)]
            shadow-[0_14px_50px_rgba(99,102,241,0.22)]
            transition hover:-translate-y-0.5 active:translate-y-0"
          >
            <Send className="h-4 w-4" />
            Envoyer
          </button>
        </div>
      </div>
    </div>
  );
}
