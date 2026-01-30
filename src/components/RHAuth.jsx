// RHAuth.jsx
import React, { useMemo, useState } from "react";
import {
  ShieldCheck,
  Building2,
  Users,
  UserCog,
  BriefcaseBusiness,
  Mail,
  Lock,
  ArrowRight,
  ChevronLeft,
  Sparkles,
  KeyRound,
  BadgeCheck,
} from "lucide-react";

/**
 * RHAuth (Enterprise)
 * Flow:
 * 1) Role select (Recruiter/Manager/Admin)
 * 2) Main: SSO
 * 3) Fallback: email+password + 2FA OTP
 *
 * Props:
 * - onBack(): return to previous screen
 * - onSuccess(payload?): called when auth success
 */
export default function RHAuth({ onBack, onSuccess }) {
  const [role, setRole] = useState("recruiter"); // recruiter | manager | admin
  const [mode, setMode] = useState("sso"); // sso | fallback
  const [step, setStep] = useState("form"); // form | otp
  const [rememberDevice, setRememberDevice] = useState(true);
  const [otp, setOtp] = useState("");
  const [showPwd, setShowPwd] = useState(false);

  const roleMeta = useMemo(() => {
    const map = {
      recruiter: {
        title: "Recruteur RH",
        icon: <BriefcaseBusiness className="h-4 w-4" />,
        desc: "Sourcing, matching IA, pipeline candidats, notifications.",
      },
      manager: {
        title: "Manager",
        icon: <Users className="h-4 w-4" />,
        desc: "Validation, shortlists, feedback d’entretien, décisions.",
      },
      admin: {
        title: "Admin",
        icon: <UserCog className="h-4 w-4" />,
        desc: "Rôles, conformité, journaux d’audit, paramètres.",
      },
    };
    return map[role];
  }, [role]);

  const titleGradient =
    "bg-[linear-gradient(90deg,#0B1B3A_0%,#2563EB_55%,#00A3E0_100%)] bg-clip-text text-transparent";

  const panelTone = useMemo(() => {
    // tone slightly different per role
    if (role === "admin")
      return "from-[#0B1B3A]/8 via-[#2563EB]/12 to-[#00A3E0]/10";
    if (role === "manager")
      return "from-[#2563EB]/10 via-[#00A3E0]/14 to-[#60A5FA]/10";
    return "from-[#00A3E0]/10 via-[#3B82F6]/14 to-[#2563EB]/10";
  }, [role]);

  const handleSwitchMode = (next) => {
    if (next === mode) return;
    setMode(next);
    setStep("form");
    setOtp("");
  };

  const handleSSO = () => {
    // TODO: integrate real SSO (Azure AD / Okta)
    // For now: simulate success
    onSuccess?.({ method: "sso", role });
  };

  const handleFallbackSubmit = (e) => {
    e?.preventDefault?.();
    if (step === "form") {
      setStep("otp");
      return;
    }
    onSuccess?.({ method: "fallback", role });
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-transparent">
      {/* keep network background visible */}
      <div className="pointer-events-none absolute inset-0 bg-white/10 backdrop-blur-[1px]" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1200px] flex-col items-center justify-center px-6 py-12">
        {/* Header */}
        <div className="w-full max-w-[980px] text-center">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-xs font-semibold text-slate-600 ring-1 ring-slate-200/70 shadow-[0_10px_28px_rgba(0,0,0,0.05)]">
            <Building2 className="h-4 w-4 text-[#2563EB]" />
            Espace RH • Accès entreprise • Audit & conformité
          </div>

          <h1 className="mt-5 text-[28px] sm:text-[40px] md:text-[44px] font-black tracking-tight leading-[1.08]">
            <span className={titleGradient}>
              Connectez-vous à l’espace RH sécurisé.
            </span>
          </h1>

          <p className="mt-3 text-[14px] sm:text-[15px] md:text-base text-[#0B1B3A] font-medium">
            Accès rapide, permissions par rôle, et contrôle de sécurité renforcé
            (SSO / 2FA).
          </p>

          {/* animated line */}
          <div className="mx-auto mt-6 h-[6px] w-[280px] overflow-hidden rounded-full bg-slate-200/60 ring-1 ring-slate-200/70">
            <div className="h-full w-full bg-[linear-gradient(90deg,#0B1B3A_0%,#2563EB_55%,#00A3E0_100%)] opacity-75" />
            <div className="line-sweep pointer-events-none -mt-[6px] h-[6px] w-[90px] bg-white/65 blur-[1px]" />
          </div>
        </div>

        {/* Card */}
        <div className="mt-10 w-full max-w-[560px]">
          <div
            className={[
              "relative overflow-hidden rounded-[34px] bg-white/72 backdrop-blur-xl",
              "shadow-[0_30px_120px_rgba(2,6,23,0.14)] ring-1 ring-slate-200/70",
              "transition-transform duration-500 ease-out hover:-translate-y-1 hover:scale-[1.01]",
              "before:absolute before:inset-0 before:rounded-[34px] before:p-[1.5px] before:content-['']",
              "before:bg-[linear-gradient(135deg,rgba(11,27,58,0.40),rgba(37,99,235,0.55),rgba(0,163,224,0.50))]",
            ].join(" ")}
          >
            {/* tone */}
            <div
              className={[
                "pointer-events-none absolute inset-0 opacity-100 bg-gradient-to-br",
                panelTone,
              ].join(" ")}
            />

            {/* subtle dynamic glow */}
            <div className="pointer-events-none absolute inset-0">
              <div className="glow-orbit absolute -left-20 -top-24 h-56 w-56 rounded-full bg-[#00A3E0]/15 blur-3xl" />
              <div className="glow-orbit2 absolute -right-20 -bottom-24 h-64 w-64 rounded-full bg-[#2563EB]/16 blur-3xl" />
            </div>

            <div className="relative rounded-[34px] bg-white/70 p-7 sm:p-8 animate-[cardIn_520ms_cubic-bezier(.2,.8,.2,1)_both]">
              {/* top row */}
              <div className="flex items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600">
                  <Sparkles className="h-4 w-4 text-amber-500" />
                  AUTHENTIFICATION RH
                </div>

                <div className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-[11px] font-semibold text-slate-600 ring-1 ring-slate-200/70">
                  <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  Protocole actif
                </div>
              </div>

              {/* Role selector */}
              <div className="mt-6">
                <div className="mb-2 flex items-center justify-between">
                  <div className="text-sm font-semibold text-slate-800">
                    Choisir un rôle
                  </div>
                  <div className="text-xs text-slate-500 inline-flex items-center gap-2">
                    <BadgeCheck className="h-4 w-4 text-[#2563EB]" />
                    Permissions auto
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <RolePill
                    active={role === "recruiter"}
                    onClick={() => setRole("recruiter")}
                    icon={<BriefcaseBusiness className="h-4 w-4" />}
                    label="RH"
                  />
                  <RolePill
                    active={role === "manager"}
                    onClick={() => setRole("manager")}
                    icon={<Users className="h-4 w-4" />}
                    label="Manager"
                  />
                  <RolePill
                    active={role === "admin"}
                    onClick={() => setRole("admin")}
                    icon={<UserCog className="h-4 w-4" />}
                    label="Admin"
                  />
                </div>

                <div className="mt-3 rounded-2xl bg-white/75 p-3 ring-1 ring-slate-200/70">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 grid h-9 w-9 place-items-center rounded-xl bg-[linear-gradient(135deg,#0B1B3A_0%,#2563EB_60%,#00A3E0_100%)] text-white shadow-[0_14px_36px_rgba(2,6,23,0.16)]">
                      {roleMeta.icon}
                    </div>
                    <div className="text-sm">
                      <div className="font-semibold text-slate-900">
                        {roleMeta.title}
                      </div>
                      <div className="mt-0.5 text-slate-600">
                        {roleMeta.desc}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Mode switch (SSO / Fallback) */}
              <div className="mt-6">
                <MiniSwitch
                  value={mode}
                  onChange={handleSwitchMode}
                  left={{ value: "sso", label: "SSO" }}
                  right={{ value: "fallback", label: "Secours" }}
                />
              </div>

              {/* Content */}
              <div className="mt-7">
                {mode === "sso" ? (
                  <div className="animate-[fadeUp_320ms_cubic-bezier(.2,.8,.2,1)_both]">
                    <h2 className="text-center text-3xl font-black tracking-tight text-slate-900">
                      Connexion SSO
                    </h2>
                    <div className="mx-auto mt-3 h-[3px] w-20 rounded-full bg-[linear-gradient(90deg,#0B1B3A_0%,#2563EB_55%,#00A3E0_100%)]" />

                    <div className="mt-6 rounded-2xl bg-white/75 p-4 ring-1 ring-slate-200/70">
                      <div className="flex items-start gap-3">
                        <div className="grid h-10 w-10 place-items-center rounded-xl bg-[linear-gradient(135deg,#2563EB_0%,#00A3E0_100%)] text-white shadow-[0_14px_36px_rgba(2,6,23,0.18)]">
                          <KeyRound className="h-5 w-5" />
                        </div>
                        <div className="text-sm text-slate-600">
                          <div className="font-semibold text-slate-900">
                            Accès entreprise (Azure AD / Okta)
                          </div>
                          <div className="mt-1">
                            Utilisez votre compte professionnel pour un accès
                            rapide et sécurisé.
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={onBack}
                        className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100/70"
                      >
                        <ChevronLeft className="h-4 w-4" />
                        Retour
                      </button>

                      <button
                        type="button"
                        onClick={handleSSO}
                        className={[
                          "group relative inline-flex items-center justify-center gap-2 rounded-full px-7 py-3",
                          "text-sm font-semibold text-white",
                          "bg-[linear-gradient(90deg,#0B1B3A_0%,#2563EB_55%,#00A3E0_100%)]",
                          "shadow-[0_18px_60px_rgba(0,0,0,0.18)]",
                          "transition-all duration-500 ease-out",
                          "hover:-translate-y-0.5 hover:shadow-[0_28px_80px_rgba(0,163,224,0.30)]",
                          "active:translate-y-0.5",
                        ].join(" ")}
                      >
                        <span className="relative z-10">Se connecter</span>
                        <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                        <span
                          className="
                            pointer-events-none absolute -left-[60%] top-0 h-full w-[55%]
                            bg-gradient-to-r from-transparent via-white/45 to-transparent
                            skew-x-[-18deg]
                            opacity-0
                            group-hover:opacity-80
                            group-hover:translate-x-[240%]
                            transition-all duration-700 ease-out
                          "
                        />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="animate-[fadeUp_320ms_cubic-bezier(.2,.8,.2,1)_both]">
                    <h2 className="text-center text-3xl font-black tracking-tight text-slate-900">
                      Connexion Secours
                    </h2>
                    <div className="mx-auto mt-3 h-[3px] w-20 rounded-full bg-[linear-gradient(90deg,#0B1B3A_0%,#2563EB_55%,#00A3E0_100%)]" />

                    <form
                      className="mt-7 space-y-4"
                      onSubmit={handleFallbackSubmit}
                    >
                      {step === "form" ? (
                        <>
                          <Field
                            label="Work email"
                            icon={<Mail className="h-4 w-4" />}
                            placeholder="e.g. rh@capgemini.com"
                            type="email"
                          />

                          <FieldPassword
                            label="Mot de passe"
                            icon={<Lock className="h-4 w-4" />}
                            placeholder="••••••••"
                            show={showPwd}
                            onToggle={() => setShowPwd((v) => !v)}
                          />

                          <div className="flex items-center justify-between pt-1">
                            <label className="flex items-center gap-2 text-sm text-slate-600">
                              <input
                                type="checkbox"
                                checked={rememberDevice}
                                onChange={(e) =>
                                  setRememberDevice(e.target.checked)
                                }
                                className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-300"
                              />
                              Appareil de confiance (30 jours)
                            </label>

                            <button
                              type="button"
                              className="text-sm font-semibold text-[#2563EB] hover:underline"
                            >
                              Besoin d’aide ?
                            </button>
                          </div>

                          <div className="mt-6 flex items-center justify-between">
                            <button
                              type="button"
                              onClick={onBack}
                              className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100/70"
                            >
                              <ChevronLeft className="h-4 w-4" />
                              Retour
                            </button>

                            <PrimaryButton text="Continuer" />
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="rounded-2xl bg-white/70 p-4 ring-1 ring-slate-200/70">
                            <div className="flex items-start gap-3">
                              <div className="grid h-10 w-10 place-items-center rounded-xl bg-[linear-gradient(135deg,#0B1B3A_0%,#2563EB_60%,#00A3E0_100%)] text-white shadow-[0_14px_36px_rgba(2,6,23,0.18)]">
                                <ShieldCheck className="h-5 w-5" />
                              </div>
                              <div className="text-sm text-slate-600">
                                <div className="font-semibold text-slate-900">
                                  Double authentification (2FA)
                                </div>
                                <div className="mt-1">
                                  Entrez le code à 6 chiffres (email /
                                  authenticator).
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="mt-3">
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                              Code 2FA
                            </label>
                            <input
                              value={otp}
                              onChange={(e) => setOtp(e.target.value)}
                              inputMode="numeric"
                              placeholder="000000"
                              maxLength={6}
                              className="w-full rounded-2xl bg-white/80 px-4 py-3 text-lg tracking-[0.35em] text-slate-900 ring-1 ring-slate-200/70 shadow-[0_10px_25px_rgba(0,0,0,0.04)] transition focus:ring-sky-300/70 focus:shadow-[0_18px_45px_rgba(0,163,224,0.12)] focus:outline-none"
                            />
                            <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
                              <button
                                type="button"
                                className="font-semibold text-[#2563EB] hover:underline"
                              >
                                Renvoyer le code
                              </button>
                              <button
                                type="button"
                                onClick={() => setStep("form")}
                                className="font-semibold text-slate-600 hover:underline"
                              >
                                Modifier mes identifiants
                              </button>
                            </div>
                          </div>

                          <div className="mt-6 flex items-center justify-between">
                            <button
                              type="button"
                              onClick={() => setStep("form")}
                              className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100/70"
                            >
                              <ChevronLeft className="h-4 w-4" />
                              Précédent
                            </button>

                            <PrimaryButton text="Vérifier" />
                          </div>
                        </>
                      )}
                    </form>
                  </div>
                )}
              </div>

              {/* footer */}
              <div className="mt-8 flex items-center justify-between text-xs text-slate-500">
                <span>Politique</span>
                <span>Support IT</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* animations */}
      <style>{`
        @keyframes cardIn {
          from { opacity: 0; transform: translateY(14px) scale(.985); filter: blur(6px); }
          to   { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(10px); filter: blur(5px); }
          to   { opacity: 1; transform: translateY(0); filter: blur(0); }
        }

        /* header line sweep */
        .line-sweep { animation: lineSweep 2.4s cubic-bezier(.2,.9,.2,1) infinite; }
        @keyframes lineSweep {
          0%   { transform: translateX(-120%); opacity: 0; }
          15%  { opacity: .7; }
          50%  { opacity: .85; }
          100% { transform: translateX(460%); opacity: 0; }
        }

        /* subtle dynamic glow */
        .glow-orbit { animation: glowOrbit 7s ease-in-out infinite; }
        .glow-orbit2 { animation: glowOrbit2 8.5s ease-in-out infinite; }
        @keyframes glowOrbit {
          0%,100% { transform: translate(0,0) scale(1); opacity: .55; }
          50% { transform: translate(30px, 18px) scale(1.06); opacity: .85; }
        }
        @keyframes glowOrbit2 {
          0%,100% { transform: translate(0,0) scale(1); opacity: .45; }
          50% { transform: translate(-26px, -16px) scale(1.08); opacity: .8; }
        }
      `}</style>
    </div>
  );
}

/* ---------- UI blocks ---------- */

function RolePill({ active, onClick, icon, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "inline-flex items-center justify-center gap-2 rounded-2xl px-3 py-2 text-xs font-semibold",
        "ring-1 transition shadow-[0_10px_25px_rgba(0,0,0,0.04)]",
        active
          ? "bg-white text-slate-900 ring-slate-200/70"
          : "bg-white/65 text-slate-600 ring-slate-200/50 hover:bg-white/80",
      ].join(" ")}
    >
      <span className={active ? "text-[#2563EB]" : "text-slate-400"}>
        {icon}
      </span>
      {label}
    </button>
  );
}

function MiniSwitch({ value, onChange, left, right }) {
  const tabIndex = value === left.value ? 0 : 1;

  return (
    <div className="relative mx-auto w-full max-w-[340px] rounded-full bg-slate-100/70 p-1 ring-1 ring-slate-200/70 shadow-[0_10px_28px_rgba(0,0,0,0.05)]">
      <div
        className="pointer-events-none absolute left-1 top-1 h-[calc(100%-8px)] w-[calc(50%-4px)] rounded-full bg-white shadow-[0_12px_30px_rgba(2,6,23,0.10)] ring-1 ring-slate-200/70 transition-transform duration-300 ease-[cubic-bezier(.2,.9,.2,1)]"
        style={{ transform: `translateX(${tabIndex * 100}%)` }}
      />
      {/* micro glow moving */}
      <div
        className="pointer-events-none absolute left-1 top-1 h-[calc(100%-8px)] w-[calc(50%-4px)] rounded-full opacity-0 blur-xl transition-opacity duration-300"
        style={{
          transform: `translateX(${tabIndex * 100}%)`,
          background:
            "radial-gradient(140px circle at 50% 50%, rgba(0,163,224,0.22), transparent 70%)",
          opacity: 1,
        }}
      />
      <div className="relative grid grid-cols-2">
        <button
          type="button"
          onClick={() => onChange(left.value)}
          className={[
            "rounded-full px-4 py-2 text-sm font-semibold transition",
            value === left.value
              ? "text-slate-900"
              : "text-slate-500 hover:text-slate-700",
          ].join(" ")}
        >
          {left.label}
        </button>
        <button
          type="button"
          onClick={() => onChange(right.value)}
          className={[
            "rounded-full px-4 py-2 text-sm font-semibold transition",
            value === right.value
              ? "text-slate-900"
              : "text-slate-500 hover:text-slate-700",
          ].join(" ")}
        >
          {right.label}
        </button>
      </div>
    </div>
  );
}

function Field({ label, icon, placeholder, type = "text" }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate-700">
        {label}
      </label>
      <div className="flex items-center gap-3 rounded-2xl bg-white/80 px-4 py-3 ring-1 ring-slate-200/70 shadow-[0_10px_25px_rgba(0,0,0,0.04)] transition focus-within:ring-sky-300/70 focus-within:shadow-[0_18px_45px_rgba(0,163,224,0.12)]">
        <span className="text-slate-400">{icon}</span>
        <input
          type={type}
          placeholder={placeholder}
          className="w-full bg-transparent text-slate-800 placeholder:text-slate-400 focus:outline-none"
        />
      </div>
    </div>
  );
}

function FieldPassword({ label, icon, placeholder, show, onToggle }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate-700">
        {label}
      </label>
      <div className="flex items-center gap-3 rounded-2xl bg-white/80 px-4 py-3 ring-1 ring-slate-200/70 shadow-[0_10px_25px_rgba(0,0,0,0.04)] transition focus-within:ring-sky-300/70 focus-within:shadow-[0_18px_45px_rgba(0,163,224,0.12)]">
        <span className="text-slate-400">{icon}</span>
        <input
          type={show ? "text" : "password"}
          placeholder={placeholder}
          className="w-full bg-transparent text-slate-800 placeholder:text-slate-400 focus:outline-none"
        />
        <button
          type="button"
          onClick={onToggle}
          className="rounded-full px-2 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-100/70"
          aria-label="Afficher/Masquer le mot de passe"
        >
          {show ? "Masquer" : "Afficher"}
        </button>
      </div>
    </div>
  );
}

function PrimaryButton({ text }) {
  return (
    <button
      type="submit"
      className={[
        "group relative inline-flex items-center justify-center gap-2 rounded-full px-7 py-3",
        "text-sm font-semibold text-white",
        "bg-[linear-gradient(90deg,#0B1B3A_0%,#2563EB_55%,#00A3E0_100%)]",
        "shadow-[0_18px_60px_rgba(0,0,0,0.18)]",
        "transition-all duration-500 ease-out",
        "hover:-translate-y-0.5 hover:shadow-[0_28px_80px_rgba(0,163,224,0.30)]",
        "active:translate-y-0.5",
      ].join(" ")}
    >
      <span className="relative z-10">{text}</span>
      <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      <span
        className="
          pointer-events-none absolute -left-[60%] top-0 h-full w-[55%]
          bg-gradient-to-r from-transparent via-white/45 to-transparent
          skew-x-[-18deg]
          opacity-0
          group-hover:opacity-80
          group-hover:translate-x-[240%]
          transition-all duration-700 ease-out
        "
      />
    </button>
  );
}
