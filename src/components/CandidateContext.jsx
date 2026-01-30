// CandidateContext.jsx
import React, { createContext, useContext, useMemo, useState } from "react";

const CandidateContext = createContext(null);

export function CandidateProvider({ children }) {
  const [profile, setProfile] = useState({
    fullName: "Najoua M'barky",
    headline: "Développeuse Frontend • React • UI",
    city: "Casablanca",
    langs: ["FR", "EN"],
    links: [
      { label: "LinkedIn", url: "https://linkedin.com" },
      { label: "Portfolio", url: "https://example.com" },
    ],
    skills: ["React", "Tailwind", "JavaScript", "UI Design", "Git"],
    cv: null, // { name, size, type, uploadedAt }
    parsed: null, // résultats parsing (fake)
  });

  const value = useMemo(() => ({ profile, setProfile }), [profile]);

  return (
    <CandidateContext.Provider value={value}>
      {children}
    </CandidateContext.Provider>
  );
}

export function useCandidate() {
  const ctx = useContext(CandidateContext);
  if (!ctx)
    throw new Error("useCandidate must be used inside CandidateProvider");
  return ctx;
}
