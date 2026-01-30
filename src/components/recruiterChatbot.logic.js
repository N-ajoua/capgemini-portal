// src/components/recruiterChatbot.logic.js

export const DEFAULT_WEIGHTS = {
  required: 0.7,
  nice: 0.2,
  availability: 0.06,
  location: 0.04,
};

export const PIPELINE_STAGES = [
  "Reçus",
  "Pré-sélection",
  "Entretien",
  "Offre",
  "Embauche",
  "Refusé",
];

export function normalize(str) {
  return String(str || "")
    .trim()
    .toLowerCase();
}

function uniq(arr) {
  return Array.from(new Set(arr));
}

function tokenize(text) {
  return normalize(text)
    .replace(/[^\p{L}\p{N}\s\-\+\.]/gu, " ")
    .split(/\s+/)
    .filter(Boolean);
}

// Synonymes simples (tu peux enrichir)
const SKILL_SYNONYMS = {
  js: "javascript",
  node: "nodejs",
  "node.js": "nodejs",
  reactjs: "react",
  ts: "typescript",
  next: "nextjs",
  tailwindcss: "tailwind",
  "power bi": "powerbi",
  powerbi: "powerbi",
  "ui/ux": "ui",
  ux: "ui",
};

function normalizeSkill(s) {
  const k = normalize(s);
  return SKILL_SYNONYMS[k] || k;
}

export function scoreCandidateForOffer(
  candidate,
  offer,
  weights = DEFAULT_WEIGHTS,
) {
  const candSkills = new Set((candidate?.skills || []).map(normalizeSkill));
  const required = (offer?.required || []).map(normalizeSkill);
  const nice = (offer?.nice || []).map(normalizeSkill);

  const requiredHit = required.filter((s) => candSkills.has(s));
  const requiredMiss = required.filter((s) => !candSkills.has(s));
  const niceHit = nice.filter((s) => candSkills.has(s));

  const reqRatio = required.length ? requiredHit.length / required.length : 0.6;
  const niceRatio = nice.length ? niceHit.length / nice.length : 0.4;

  const days = Number(candidate?.availabilityDays ?? 999);
  const availabilityScore =
    days <= 7 ? 1 : days <= 14 ? 0.7 : days <= 30 ? 0.4 : 0.2;

  const offerLoc = normalize(offer?.location);
  const candCity = normalize(candidate?.city);
  const flexible =
    offerLoc.includes("hybrid") ||
    offerLoc.includes("remote") ||
    offerLoc.includes("distanc");

  const locationScore = flexible
    ? 1
    : offerLoc && candCity && offerLoc.includes(candCity)
      ? 1
      : 0.3;

  const raw =
    reqRatio * weights.required +
    niceRatio * weights.nice +
    availabilityScore * weights.availability +
    locationScore * weights.location;

  const score = Math.round(Math.max(0, Math.min(0.99, raw)) * 100);

  const reasons = [];
  if (required.length)
    reasons.push(`Requis: ${requiredHit.length}/${required.length}`);
  if (niceHit.length) reasons.push(`Bonus: ${niceHit.slice(0, 3).join(", ")}`);
  if (days <= 14) reasons.push(`Dispo: ${days}j`);
  if (flexible || offerLoc.includes(candCity)) reasons.push("Localisation OK");

  const gaps = requiredMiss.slice(0, 6);
  return { score, requiredHit, requiredMiss, niceHit, reasons, gaps };
}

/* ---------------- IA-like extraction ---------------- */

function extractAvailabilityDays(text) {
  const t = normalize(text);
  const m = t.match(/(\d{1,3})\s*(j|jour|jours)\b/);
  if (!m) return null;
  const n = Number(m[1]);
  return Number.isFinite(n) ? n : null;
}

function extractLocation(text) {
  const t = normalize(text);
  if (t.includes("remote") || t.includes("à distance") || t.includes("distanc"))
    return "remote";
  if (t.includes("hybrid") || t.includes("hybride")) return "hybrid";

  const cities = ["casablanca", "rabat", "marrakech", "tanger", "fes"];
  return cities.find((c) => t.includes(c)) || null;
}

function extractSkills(text) {
  const tokens = tokenize(text);
  const joined = normalize(text);

  const multi = [];
  if (joined.includes("power bi")) multi.push("powerbi");

  const candidates = tokens.map(normalizeSkill).filter((w) => w.length >= 2);

  const allow = new Set([
    "react",
    "tailwind",
    "javascript",
    "typescript",
    "nextjs",
    "sql",
    "excel",
    "powerbi",
    "python",
    "linux",
    "owasp",
    "bash",
    "audit",
    "figma",
    "testing",
    "ui",
    "network",
    "dbt",
    "storytelling",
  ]);

  const known = candidates.filter((w) => allow.has(w));
  return uniq([...multi, ...known]);
}

function inferIntent(text) {
  const t = normalize(text);
  if (t.includes("certificat") || t.includes("attestation"))
    return "certificate";
  if (t.includes("contrat") || t.includes("contract")) return "contract";
  if (t.includes("entretien") || t.includes("interview")) return "interview";
  if (t.includes("email") || t.includes("mail")) return "email";
  if (
    t.includes("cherche") ||
    t.includes("trouve") ||
    t.includes("profil") ||
    t.includes("candidat")
  )
    return "search";
  return "chat";
}

function bestOfferFromText(text, offers) {
  const t = normalize(text);
  const id = (t.match(/\bo-\d{2,4}\b/i)?.[0] || "").toUpperCase();
  if (id) return offers.find((o) => String(o.id).toUpperCase() === id) || null;

  const tokens = tokenize(text);
  let best = null;
  let bestScore = 0;
  for (const o of offers) {
    const titleTokens = tokenize(o.title);
    const hit = titleTokens.filter((w) => tokens.includes(w)).length;
    if (hit > bestScore) {
      bestScore = hit;
      best = o;
    }
  }
  return bestScore > 0 ? best : null;
}

function buildOfferFromQuery(query, fallbackOffer = null) {
  const required = query.skills.slice(0, 6);
  const nice = query.skills.slice(6, 10);
  return {
    id: fallbackOffer?.id || "QUERY",
    title: fallbackOffer?.title || "Recherche IA",
    location: fallbackOffer?.location || query.location || "Hybrid",
    required,
    nice,
  };
}

/* ---------------- Templates génération ---------------- */

export function buildInterviewGuide(offer, candidate) {
  const who = `${candidate.name} (${candidate.id})`;
  const title = `${offer.title} — ${offer.id}`;
  const must = (offer.required || []).slice(0, 6).join(", ");
  const gaps = candidate?.match?.gaps?.length
    ? candidate.match.gaps.join(", ")
    : "Aucun gap critique";

  return (
    `Guide d’entretien — ${title}\n` +
    `Candidat: ${who}\n\n` +
    `Objectifs:\n` +
    `• Valider: ${must || "Compétences clés"}\n` +
    `• Qualité: tests, perf, rigueur\n` +
    `• Delivery: priorisation, communication, ownership\n` +
    `• Gaps à creuser: ${gaps}\n\n` +
    `Questions:\n` +
    `1) Projet complexe (tradeoffs)\n` +
    `2) Qualité (tests, review)\n` +
    `3) Cas pratique métier\n` +
    `4) Collaboration (feedback, conflit)\n` +
    `5) Apprentissage (veille)\n`
  );
}

export function buildContractDraft(type, offer, candidate, meta = {}) {
  const today = new Date().toLocaleDateString("fr-FR");
  const salary = meta.salary || "[Montant]";
  const start = meta.startDate || "[JJ/MM/AAAA]";
  const trial = meta.trial || "[Durée]";

  return (
    `Brouillon contrat — ${type}\nDate: ${today}\n\n` +
    `Employeur: [Entreprise]\nEmployé(e): ${candidate.name}\n\n` +
    `Poste: ${offer.title}\nLieu: ${offer.location}\nDébut: ${start}\nRémunération: ${salary}\nPériode d’essai: ${trial}\n\n` +
    `Clauses: confidentialité • propriété intellectuelle • télétravail • résiliation.\n\n` +
    `Signatures:\nEntreprise: ________\nEmployé(e): ________\n`
  );
}

// ✅ Nouveau : certificat / attestation
export function buildCertificateDraft(kind, offer, candidate, meta = {}) {
  const today = new Date().toLocaleDateString("fr-FR");
  const company = meta.company || "[Entreprise]";
  const city = meta.city || "[Ville]";
  const purpose = meta.purpose || "attester de la sélection / participation";

  return (
    `CERTIFICAT — ${kind}\n` +
    `Date: ${today}\n\n` +
    `${company}\n` +
    `Adresse: [Adresse entreprise]\n\n` +
    `Nous, soussignés, attestons que ${candidate.name} (${candidate.id})\n` +
    `est concerné(e) par ${purpose} dans le cadre de l’offre ${offer.id} — ${offer.title}.\n\n` +
    `Fait à ${city}, le ${today}.\n\n` +
    `Signature & Cachet:\n` +
    `_________________________\n`
  );
}

export function buildEmail(offer, candidate, mode = "interview") {
  const role = offer?.title || "le poste";
  const hello = candidate?.name ? `Bonjour ${candidate.name},` : "Bonjour,";

  if (mode === "contract") {
    return (
      `Objet: Envoi du contrat — ${role}\n\n` +
      `${hello}\n\n` +
      `Suite à la validation de votre candidature, veuillez trouver ci-joint votre contrat.\n` +
      `Merci de le signer et de le retourner via la plateforme.\n\n` +
      `Cordialement,\n[Nom RH]\n`
    );
  }

  return (
    `Objet: Invitation à un entretien — ${role}\n\n` +
    `${hello}\n\n` +
    `Nous souhaitons organiser un entretien pour le poste de ${role}.\n\n` +
    `• Format: [Visio / Présentiel]\n` +
    `• Durée: 30–45 min\n` +
    `• Créneaux: [3 propositions]\n\n` +
    `Merci de confirmer vos disponibilités.\n\nCordialement,\n[Nom RH]\n`
  );
}

export function buildVoiceNoteScript(mode, offer, candidate) {
  const name = candidate?.name || "";
  const role = offer?.title || "le poste";

  if (mode === "contract") {
    return (
      `Note vocale (contrat)\n\n` +
      `Salut ${name}. Bonne nouvelle : nous validons ta candidature pour ${role}. ` +
      `Je t’envoie le contrat via la plateforme. Si tu as des questions, je suis dispo. Félicitations !`
    );
  }

  return (
    `Note vocale (entretien)\n\n` +
    `Salut ${name}. Je te contacte suite à ta candidature pour ${role}. ` +
    `Ton profil correspond bien à ce qu’on recherche. Je te propose un entretien de 30 à 45 minutes. ` +
    `Tu serais dispo demain ou après-demain ? Merci !`
  );
}

/* ---------------- Context & API ---------------- */

export function createInitialContext() {
  return {
    activeOfferId: "",
    lastQuery: null,
    selectedCandidateId: "",
    notesByCandidate: {},
  };
}

function findOffer(offers, offerId) {
  if (!offerId) return null;
  return (
    offers.find(
      (o) => String(o.id).toUpperCase() === String(offerId).toUpperCase(),
    ) || null
  );
}

function findCandidate(candidates, candidateId) {
  if (!candidateId) return null;
  return (
    candidates.find(
      (c) => String(c.id).toUpperCase() === String(candidateId).toUpperCase(),
    ) || null
  );
}

export function respondToUser({ text, offers, candidates, ctx }) {
  const messages = [];
  const quick = [];

  const intent = inferIntent(text);
  const offerGuess = bestOfferFromText(text, offers);

  // Offre explicite
  const explicitOfferId = (
    String(text).match(/\bO-\d{2,4}\b/i)?.[0] || ""
  ).toUpperCase();
  if (explicitOfferId) {
    const off = findOffer(offers, explicitOfferId);
    if (off) {
      ctx.activeOfferId = off.id;
      messages.push({
        role: "assistant",
        type: "info",
        content: `✅ Offre active: ${off.id} — ${off.title} (${off.location}).`,
      });
      quick.push({ label: "Shortlist", action: "SHORTLIST", payload: {} });
      return { messages, quick, ctx };
    }
  }

  // Sélection candidat
  const cid = (String(text).match(/\bC-\d{2,4}\b/i)?.[0] || "").toUpperCase();
  if (cid) {
    const c = findCandidate(candidates, cid);
    if (!c) {
      messages.push({
        role: "assistant",
        type: "warning",
        content: `Candidat introuvable: ${cid}`,
      });
      return { messages, quick, ctx };
    }
    ctx.selectedCandidateId = c.id;
    messages.push({
      role: "assistant",
      type: "info",
      content: `✅ Sélection: ${c.name} (${c.id}).`,
    });

    // ✅ Quick actions: entretien + certificat
    quick.push({
      label: "Générer entretien",
      action: "INTERVIEW",
      payload: { candidateId: c.id },
    });
    quick.push({
      label: "Générer certificat",
      action: "CERTIFICATE",
      payload: { candidateId: c.id, kind: "Attestation" },
    });
    quick.push({
      label: "Générer contrat",
      action: "CONTRACT",
      payload: { candidateId: c.id, type: "CDI" },
    });

    quick.push({
      label: "Email entretien",
      action: "EMAIL",
      payload: { candidateId: c.id, mode: "interview" },
    });
    quick.push({
      label: "Note vocale",
      action: "VOICE_NOTE",
      payload: { candidateId: c.id, mode: "interview" },
    });

    quick.push({
      label: "Stage: Entretien",
      action: "SET_STAGE",
      payload: { candidateId: c.id, stage: "Entretien" },
    });

    return { messages, quick, ctx };
  }

  // Search IA
  if (
    intent === "search" ||
    normalize(text).includes("dispo") ||
    normalize(text).includes("profil")
  ) {
    const skills = extractSkills(text);
    const days = extractAvailabilityDays(text);
    const location = extractLocation(text);

    ctx.lastQuery = { skills, days, location };
    const baseOffer =
      offerGuess || findOffer(offers, ctx.activeOfferId) || null;
    const virtualOffer = buildOfferFromQuery(ctx.lastQuery, baseOffer);

    const ranked = candidates
      .map((c) => {
        const offerForScore = {
          ...virtualOffer,
          required: virtualOffer.required.length
            ? virtualOffer.required
            : baseOffer?.required || [],
          nice: virtualOffer.nice.length
            ? virtualOffer.nice
            : baseOffer?.nice || [],
        };
        const match = scoreCandidateForOffer(c, offerForScore);
        return { ...c, match };
      })
      .filter((c) => (days ? Number(c.availabilityDays ?? 999) <= days : true))
      .filter((c) =>
        location
          ? normalize(c.city).includes(location) ||
            location === "remote" ||
            location === "hybrid"
          : true,
      )
      .sort((a, b) => b.match.score - a.match.score)
      .slice(0, 6);

    const summary =
      `🔎 Recherche IA\n` +
      `• Skills: ${skills.length ? skills.join(", ") : "—"}\n` +
      `• Dispo max: ${days ? days + "j" : "—"}\n` +
      `• Localisation: ${location || "—"}\n\n` +
      `Résultats ci-dessous.`;

    messages.push({ role: "assistant", type: "info", content: summary });

    messages.push({
      role: "assistant",
      type: "cards",
      content: {
        title: "Résultats IA (Top matching)",
        items: ranked.map((c) => ({
          id: c.id,
          title: `${c.name} (${c.id})`,
          subtitle: `${c.city} • Dispo ${c.availabilityDays}j • Stage: ${c.stage}`,
          score: c.match.score,
          reasons: c.match.reasons,
          gaps: c.match.gaps,
          tags: (c.skills || []).slice(0, 8),
        })),
      },
    });

    return { messages, quick, ctx };
  }

  // Fallback
  messages.push({
    role: "assistant",
    type: "info",
    content:
      `Exemples:\n` +
      `• "cherche profil react tailwind dispo 14j casablanca"\n` +
      `• "pour offre O-102"\n` +
      `• "C-001"\n`,
  });

  return { messages, quick, ctx };
}

export function handleAction({ action, payload, offers, candidates, ctx }) {
  const messages = [];
  const quick = [];

  const offer =
    findOffer(offers, ctx.activeOfferId) ||
    bestOfferFromText("", offers) ||
    offers?.[0] ||
    null;

  const candidate = findCandidate(
    candidates,
    payload?.candidateId || ctx.selectedCandidateId,
  );

  if (action === "SET_STAGE") {
    messages.push({
      role: "assistant",
      type: "pipeline_action",
      content: { candidateId: payload?.candidateId, stage: payload?.stage },
    });
    messages.push({
      role: "assistant",
      type: "info",
      content: `✅ Stage: ${payload?.candidateId} → ${payload?.stage}`,
    });
    return { messages, quick, ctx };
  }

  if (action === "INTERVIEW") {
    if (!offer || !candidate) {
      messages.push({
        role: "assistant",
        type: "warning",
        content: "Sélectionne une offre + un candidat.",
      });
      return { messages, quick, ctx };
    }
    const text = buildInterviewGuide(offer, candidate);
    messages.push({
      role: "assistant",
      type: "editor",
      content: { title: "Guide entretien", text },
    });
    return { messages, quick, ctx };
  }

  if (action === "CONTRACT") {
    if (!offer || !candidate) {
      messages.push({
        role: "assistant",
        type: "warning",
        content: "Sélectionne une offre + un candidat.",
      });
      return { messages, quick, ctx };
    }
    const text = buildContractDraft(payload?.type || "CDI", offer, candidate);
    messages.push({
      role: "assistant",
      type: "editor",
      content: { title: "Brouillon contrat", text },
    });
    return { messages, quick, ctx };
  }

  // ✅ Nouveau: CERTIFICAT
  if (action === "CERTIFICATE") {
    if (!offer || !candidate) {
      messages.push({
        role: "assistant",
        type: "warning",
        content: "Sélectionne une offre + un candidat.",
      });
      return { messages, quick, ctx };
    }
    const kind = payload?.kind || "Attestation";
    const text = buildCertificateDraft(kind, offer, candidate, {
      city: offer.location,
    });
    messages.push({
      role: "assistant",
      type: "editor",
      content: { title: "Certificat", text },
    });
    return { messages, quick, ctx };
  }

  if (action === "EMAIL") {
    if (!offer || !candidate) {
      messages.push({
        role: "assistant",
        type: "warning",
        content: "Sélectionne une offre + un candidat.",
      });
      return { messages, quick, ctx };
    }
    const text = buildEmail(offer, candidate, payload?.mode || "interview");
    messages.push({
      role: "assistant",
      type: "editor",
      content: { title: "Email", text },
    });
    return { messages, quick, ctx };
  }

  if (action === "VOICE_NOTE") {
    if (!offer || !candidate) {
      messages.push({
        role: "assistant",
        type: "warning",
        content: "Sélectionne une offre + un candidat.",
      });
      return { messages, quick, ctx };
    }
    const text = buildVoiceNoteScript(
      payload?.mode || "interview",
      offer,
      candidate,
    );
    messages.push({
      role: "assistant",
      type: "editor",
      content: { title: "Note vocale", text },
    });
    return { messages, quick, ctx };
  }

  if (action === "SHORTLIST") {
    const activeOffer = findOffer(offers, ctx.activeOfferId);
    if (!activeOffer) {
      messages.push({
        role: "assistant",
        type: "question",
        content: `Active une offre: "pour offre O-102".`,
      });
      return { messages, quick, ctx };
    }

    const top = candidates
      .map((c) => ({ ...c, match: scoreCandidateForOffer(c, activeOffer) }))
      .sort((a, b) => b.match.score - a.match.score)
      .slice(0, 6);

    messages.push({
      role: "assistant",
      type: "cards",
      content: {
        title: `Shortlist — ${activeOffer.id} • ${activeOffer.title}`,
        items: top.map((c) => ({
          id: c.id,
          title: `${c.name} (${c.id})`,
          subtitle: `${c.city} • Dispo ${c.availabilityDays}j • Stage: ${c.stage}`,
          score: c.match.score,
          reasons: c.match.reasons,
          gaps: c.match.gaps,
          tags: (c.skills || []).slice(0, 8),
        })),
      },
    });

    return { messages, quick, ctx };
  }

  messages.push({
    role: "assistant",
    type: "warning",
    content: "Action inconnue.",
  });
  return { messages, quick, ctx };
}
