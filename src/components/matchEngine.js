// src/components/matchEngine.js

export const DEFAULT_WEIGHTS = {
  skillsRequired: 0.55,
  skillsNice: 0.12,
  experience: 0.12,
  availability: 0.1,
  location: 0.06,
  seniorityFit: 0.05,
};

// Helpers
const norm = (s) =>
  String(s || "")
    .trim()
    .toLowerCase();

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function ratio(a, b) {
  if (!b) return 0;
  return a / b;
}

function seniorityScore(candidateYears = 0, offerSeniority = "") {
  const s = norm(offerSeniority);
  // mapping simple (tu peux remplacer par logique plus fine)
  if (s.includes("intern")) return candidateYears <= 1 ? 1 : 0.6;
  if (s.includes("junior")) return candidateYears <= 2 ? 1 : 0.7;
  if (s.includes("mid")) return candidateYears >= 2 ? 1 : 0.7;
  if (s.includes("senior")) return candidateYears >= 4 ? 1 : 0.6;
  return 0.8;
}

function locationScore(candidateCity = "", offerLocation = "") {
  const c = norm(candidateCity);
  const o = norm(offerLocation);
  if (!o) return 0.6;
  if (o.includes("hybrid") || o.includes("remote")) return 1;
  if (c && o.includes(c)) return 1;
  return 0.35;
}

function availabilityScore(days = 999) {
  const d = Number(days);
  if (Number.isNaN(d)) return 0.5;
  if (d <= 3) return 1;
  if (d <= 7) return 0.9;
  if (d <= 14) return 0.75;
  if (d <= 30) return 0.55;
  return 0.35;
}

function experienceScore(years = 0) {
  const y = Number(years);
  if (Number.isNaN(y)) return 0.5;
  // normalisation simple 0..1 (0->0.25, 5+ ->1)
  return clamp(0.25 + y / 6, 0.25, 1);
}

export function scoreCandidateForOffer(
  candidate,
  offer,
  weights = DEFAULT_WEIGHTS,
) {
  const candSkills = new Set((candidate.skills || []).map(norm));
  const required = (offer.required || []).map(norm).filter(Boolean);
  const nice = (offer.nice || []).map(norm).filter(Boolean);

  const requiredHit = required.filter((s) => candSkills.has(s));
  const requiredMiss = required.filter((s) => !candSkills.has(s));
  const niceHit = nice.filter((s) => candSkills.has(s));

  const reqRatio = required.length
    ? ratio(requiredHit.length, required.length)
    : 0.65;
  const niceRatio = nice.length ? ratio(niceHit.length, nice.length) : 0.5;

  const exp = experienceScore(candidate.years ?? 0);
  const avail = availabilityScore(candidate.availabilityDays ?? 999);
  const loc = locationScore(candidate.city, offer.location);
  const sen = seniorityScore(candidate.years ?? 0, offer.seniority);

  // weighted sum (0..1)
  const w = { ...DEFAULT_WEIGHTS, ...(weights || {}) };
  const totalW =
    w.skillsRequired +
    w.skillsNice +
    w.experience +
    w.availability +
    w.location +
    w.seniorityFit;

  const raw =
    (reqRatio * w.skillsRequired +
      niceRatio * w.skillsNice +
      exp * w.experience +
      avail * w.availability +
      loc * w.location +
      sen * w.seniorityFit) /
    (totalW || 1);

  const score = clamp(Math.round(raw * 100), 0, 99);

  const reasons = [];
  if (required.length)
    reasons.push(`Requis: ${requiredHit.length}/${required.length}`);
  if (niceHit.length) reasons.push(`Bonus: ${niceHit.slice(0, 3).join(", ")}`);
  reasons.push(`Exp: ${candidate.years ?? 0} ans`);
  reasons.push(`Dispo: ${candidate.availabilityDays ?? "—"}j`);
  if (offer.location) reasons.push(`Lieu: ${offer.location}`);

  const gaps = requiredMiss.slice(0, 4);

  return {
    score,
    requiredHit,
    requiredMiss,
    niceHit,
    reqRatio,
    niceRatio,
    exp,
    avail,
    loc,
    sen,
    reasons,
    gaps,
  };
}
