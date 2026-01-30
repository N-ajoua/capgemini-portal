// CandidateAuth.jsx
import React, { useMemo, useState } from "react";
import {
  Mail,
  Lock,
  Phone,
  User as UserIcon,
  ShieldCheck,
  ArrowRight,
  ChevronLeft,
  Sparkles,
  Eye,
  EyeOff,
  CheckCircle2,
} from "lucide-react";

export default function CandidateAuth({ onBack, onSuccess }) {
  const [mode, setMode] = useState("login"); // "login" | "signup"
  const [remember, setRemember] = useState(true);

  // 2FA demo (login)
  const [step, setStep] = useState("form"); // "form" | "otp"
  const [otp, setOtp] = useState("");

  // Signup stepper
  const [signupStep, setSignupStep] = useState(1); // 1..4

  // Password visibility
  const [showPwdLogin, setShowPwdLogin] = useState(false);
  const [showPwdSignup, setShowPwdSignup] = useState(false);

  // Consent
  const [accepted, setAccepted] = useState(false);

  const isLogin = mode === "login";
  const tabIndex = isLogin ? 0 : 1;

  const titleGradient =
    "bg-[linear-gradient(90deg,#6C63FF_5%,#00A3E0_55%,#00A3E0_100%)] bg-clip-text text-transparent";

  const panelTone = useMemo(
    () =>
      isLogin
        ? "from-[#6C63FF]/10 via-[#00A3E0]/14 to-[#3B82F6]/10"
        : "from-[#00A3E0]/10 via-[#3B82F6]/14 to-[#6C63FF]/10",
    [isLogin],
  );

  const handleSwitch = (nextMode) => {
    if (nextMode === mode) return;
    setMode(nextMode);

    // reset flows cleanly
    setStep("form");
    setOtp("");
    setSignupStep(1);
    setAccepted(false);
  };

  const handlePrimary = (e) => {
    e?.preventDefault?.();

    if (isLogin) {
      if (step === "form") {
        setStep("otp");
        return;
      }
      onSuccess?.();
      return;
    }

    // signup: stepper flow
    if (signupStep < 4) {
      setSignupStep((s) => Math.min(4, s + 1));
      return;
    }

    // final step: require consent
    if (!accepted) return;
    onSuccess?.();
  };

  const handleBackSignup = () => {
    if (signupStep > 1) setSignupStep((s) => Math.max(1, s - 1));
    else onBack?.();
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-transparent">
      {/* keep your network background visible */}
      <div className="pointer-events-none absolute inset-0 bg-white/10 backdrop-blur-[1px]" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1200px] flex-col items-center justify-center px-6 py-12">
        {/* ======= TOP HORIZONTAL HEADER ======= */}
        <div className="w-full max-w-[900px] text-center">
          <h1 className="text-[30px] sm:text-[40px] md:text-[44px] font-black tracking-tight leading-[1.08]">
            <span className={titleGradient}>
              Accélérez votre recrutement avec une IA de confiance.
            </span>
          </h1>

          <p className="mt-3 text-[14px] sm:text-[15px] md:text-base text-[#0B1B3A] font-medium">
            Un parcours fluide : profil en quelques minutes, recommandations
            ciblées, et suivi en temps réel — sans friction.
          </p>

          {/* animated horizontal line */}
          <div className="mx-auto mt-6 h-[6px] w-[260px] overflow-hidden rounded-full bg-slate-200/60 ring-1 ring-slate-200/70">
            <div className="h-full w-full bg-[linear-gradient(90deg,#6C63FF_0%,#00A3E0_50%,#3B82F6_100%)] opacity-80" />
            <div className="line-sweep pointer-events-none -mt-[6px] h-[6px] w-[90px] bg-white/65 blur-[1px]" />
          </div>
        </div>

        {/* ======= CENTER CARD ======= */}
        <div className="mt-10 w-full max-w-[520px]">
          <div
            className={[
              "relative overflow-hidden rounded-[34px] bg-white/72 backdrop-blur-xl",
              "shadow-[0_30px_120px_rgba(2,6,23,0.14)] ring-1 ring-slate-200/70",
              "transition-transform duration-500 ease-out hover:-translate-y-1 hover:scale-[1.01]",
              "before:absolute before:inset-0 before:rounded-[34px] before:p-[1.5px] before:content-['']",
              "before:bg-[linear-gradient(135deg,rgba(108,99,255,0.65),rgba(0,163,224,0.65),rgba(59,130,246,0.55))]",
            ].join(" ")}
          >
            <div
              className={[
                "pointer-events-none absolute inset-0 opacity-100 bg-gradient-to-br",
                panelTone,
              ].join(" ")}
            />

            <div className="relative rounded-[34px] bg-white/70 p-7 sm:p-8 animate-[cardIn_520ms_cubic-bezier(.2,.8,.2,1)_both]">
              {/* top row */}
              <div className="flex items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600">
                  <Sparkles className="h-4 w-4 text-amber-500" />
                  AUTHENTIFICATION SÉCURISÉE
                </div>

                <div className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-[11px] font-semibold text-slate-600 ring-1 ring-slate-200/70">
                  <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  Protocole actif
                </div>
              </div>

              {/* switch */}
              <div className="mt-6">
                <TabSwitch
                  value={mode}
                  onChange={handleSwitch}
                  tabIndex={tabIndex}
                />
              </div>

              {/* title */}
              <div className="mt-8 text-center">
                <h2 className="text-4xl font-black tracking-tight text-slate-900">
                  {isLogin ? "Connexion" : "Inscription"}
                </h2>
                <div className="mx-auto mt-3 h-[3px] w-20 rounded-full bg-[linear-gradient(90deg,#6C63FF_10%,#00A3E0_55%,#3B82F6_100%)]" />
              </div>

              {/* ✅ Stepper only for signup */}
              {!isLogin && (
                <div className="mt-6">
                  <Stepper current={signupStep} />
                </div>
              )}

              {/* form */}
              <form className="mt-8 space-y-4" onSubmit={handlePrimary}>
                {isLogin ? (
                  <>
                    {step === "form" ? (
                      <>
                        <Field
                          label="Work email"
                          icon={<Mail className="h-4 w-4" />}
                          placeholder="e.g. talent@capgemini.com"
                          type="email"
                        />

                        <PasswordField
                          label="Mot de passe"
                          icon={<Lock className="h-4 w-4" />}
                          placeholder="••••••••"
                          show={showPwdLogin}
                          onToggle={() => setShowPwdLogin((v) => !v)}
                        />

                        <div className="flex items-center justify-between pt-1">
                          <label className="flex items-center gap-2 text-sm text-slate-600">
                            <input
                              type="checkbox"
                              checked={remember}
                              onChange={(e) => setRemember(e.target.checked)}
                              className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-300"
                            />
                            Se souvenir de moi
                          </label>

                          <button
                            type="button"
                            className="text-sm font-semibold text-[#2563EB] hover:underline"
                          >
                            Oublié ?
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

                          <PrimaryButton text="S'authentifier" />
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="rounded-2xl bg-white/70 p-4 ring-1 ring-slate-200/70">
                          <div className="flex items-start gap-3">
                            <div className="grid h-10 w-10 place-items-center rounded-xl bg-[linear-gradient(135deg,#6C63FF_0%,#00A3E0_100%)] text-white shadow-[0_14px_36px_rgba(2,6,23,0.18)]">
                              <ShieldCheck className="h-5 w-5" />
                            </div>
                            <div className="text-sm text-slate-600">
                              <div className="font-semibold text-slate-900">
                                Double authentification (2FA)
                              </div>
                              <div className="mt-1">
                                Saisissez le code à 6 chiffres envoyé sur votre
                                email.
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
                            className="w-full rounded-2xl bg-white/80 px-4 py-3 text-lg tracking-[0.35em] text-slate-900 ring-1 ring-slate-200/70 shadow-[0_10px_25px_rgba(0,0,0,0.04)] transition focus:ring-sky-300/70 focus:shadow-[0_18px_45px_rgba(0,163,224,0.12)] focus:outline-none"
                            maxLength={6}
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
                  </>
                ) : (
                  <>
                    {/* ===== SIGNUP STEPS ===== */}
                    {signupStep === 1 && (
                      <>
                        <Field
                          label="Nom complet"
                          icon={<UserIcon className="h-4 w-4" />}
                          placeholder="Ex: Jean Dupont"
                          type="text"
                        />
                        <Field
                          label="Email professionnel"
                          icon={<Mail className="h-4 w-4" />}
                          placeholder="jean@example.com"
                          type="email"
                        />
                        <Field
                          label="Téléphone"
                          icon={<Phone className="h-4 w-4" />}
                          placeholder="+212 ..."
                          type="tel"
                        />
                      </>
                    )}

                    {signupStep === 2 && (
                      <>
                        <SelectField
                          label="Objectif"
                          options={[
                            "Stage",
                            "Alternance",
                            "CDI",
                            "CDD",
                            "Freelance",
                          ]}
                          defaultValue="Stage"
                        />

                        <SelectField
                          label="Qu’est-ce que tu attends de notre plateforme ?"
                          options={[
                            "Trouver des offres pertinentes",
                            "Améliorer mon CV & profil",
                            "Être recommandé aux recruteurs",
                            "Suivre mes candidatures",
                            "Préparer mes entretiens",
                          ]}
                          defaultValue="Trouver des offres pertinentes"
                        />
                      </>
                    )}

                    {signupStep === 3 && (
                      <>
                        <PasswordField
                          label="Mot de passe"
                          icon={<Lock className="h-4 w-4" />}
                          placeholder="••••••••"
                          show={showPwdSignup}
                          onToggle={() => setShowPwdSignup((v) => !v)}
                        />

                        <div className="rounded-2xl bg-white/70 p-4 ring-1 ring-slate-200/70">
                          <div className="flex items-start gap-3">
                            <div className="grid h-10 w-10 place-items-center rounded-xl bg-[linear-gradient(135deg,#00A3E0_0%,#3B82F6_100%)] text-white shadow-[0_14px_36px_rgba(2,6,23,0.18)]">
                              <ShieldCheck className="h-5 w-5" />
                            </div>
                            <div className="text-sm text-slate-600">
                              <div className="font-semibold text-slate-900">
                                Sécurité
                              </div>
                              <div className="mt-1">
                                Activez la protection de votre compte (optionnel
                                ici). Vous pourrez activer la 2FA ensuite.
                              </div>
                            </div>
                          </div>
                        </div>
                      </>
                    )}

                    {signupStep === 4 && (
                      <>
                        <div className="rounded-2xl bg-white/70 p-4 ring-1 ring-slate-200/70">
                          <div className="flex items-start gap-3">
                            <div className="grid h-10 w-10 place-items-center rounded-xl bg-[linear-gradient(135deg,#6C63FF_0%,#00A3E0_100%)] text-white shadow-[0_14px_36px_rgba(2,6,23,0.18)]">
                              <CheckCircle2 className="h-5 w-5" />
                            </div>
                            <div className="text-sm text-slate-600">
                              <div className="font-semibold text-slate-900">
                                Consentement
                              </div>
                              <div className="mt-1">
                                Merci de confirmer votre accord avant de créer
                                le compte.
                              </div>
                            </div>
                          </div>
                        </div>

                        <label className="mt-2 flex items-start gap-3 rounded-2xl bg-white/70 px-4 py-3 ring-1 ring-slate-200/70">
                          <input
                            type="checkbox"
                            checked={accepted}
                            onChange={(e) => setAccepted(e.target.checked)}
                            className="mt-1 h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-300"
                          />
                          <span className="text-sm text-slate-600">
                            J’ai lu et j’accepte{" "}
                            <span className="font-semibold text-[#2563EB] hover:underline cursor-pointer">
                              la Politique de confidentialité
                            </span>{" "}
                            et{" "}
                            <span className="font-semibold text-[#2563EB] hover:underline cursor-pointer">
                              les Conditions d’utilisation
                            </span>
                            .
                          </span>
                        </label>
                      </>
                    )}

                    {/* Buttons */}
                    <div className="mt-6 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={handleBackSignup}
                        className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100/70"
                      >
                        <ChevronLeft className="h-4 w-4" />
                        {signupStep === 1 ? "Retour" : "Précédent"}
                      </button>

                      <PrimaryButton
                        text={signupStep < 4 ? "Continuer" : "Créer mon compte"}
                        disabled={signupStep === 4 && !accepted}
                      />
                    </div>
                  </>
                )}
              </form>

              <div className="mt-8 flex items-center justify-between text-xs text-slate-500">
                <span>Politique</span>
                <span>Aide</span>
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

        /* header line sweep */
        .line-sweep {
          animation: lineSweep 2.4s cubic-bezier(.2,.9,.2,1) infinite;
        }
        @keyframes lineSweep {
          0%   { transform: translateX(-120%); opacity: 0; }
          15%  { opacity: .7; }
          50%  { opacity: .8; }
          100% { transform: translateX(460%); opacity: 0; }
        }

        @keyframes pillPop {
          0% { transform: scale(.98); filter: blur(1px); opacity: .9; }
          100% { transform: scale(1); filter: blur(0); opacity: 1; }
        }

        /* micro glow on switch thumb */
        @keyframes glowPulse{
          0%,100%{ opacity: .42; }
          50%{ opacity: .85; }
        }
        .switch-glow::after{
          content:"";
          position:absolute;
          inset:-6px;
          border-radius:9999px;
          background: radial-gradient(120px circle at 50% 50%, rgba(0,163,224,0.22), transparent 65%);
          pointer-events:none;
          animation: glowPulse 2.6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}

/* ---------- Switch with micro animation + glow ---------- */

function TabSwitch({ value, onChange, tabIndex }) {
  return (
    <div className="relative mx-auto w-full max-w-[360px] rounded-full bg-slate-100/70 p-1 ring-1 ring-slate-200/70 shadow-[0_10px_28px_rgba(0,0,0,0.05)]">
      <div
        className="switch-glow pointer-events-none absolute left-1 top-1 h-[calc(100%-8px)] w-[calc(50%-4px)] rounded-full bg-white shadow-[0_12px_30px_rgba(2,6,23,0.10)] ring-1 ring-slate-200/70 transition-transform duration-300 ease-[cubic-bezier(.2,.9,.2,1)] animate-[pillPop_220ms_ease-out]"
        style={{ transform: `translateX(${tabIndex * 100}%)` }}
      />
      <div className="relative grid grid-cols-2">
        <button
          type="button"
          onClick={() => onChange("login")}
          className={[
            "h-10 rounded-full px-4 text-sm font-semibold transition",
            value === "login"
              ? "text-slate-900"
              : "text-slate-500 hover:text-slate-700",
          ].join(" ")}
        >
          Connexion
        </button>
        <button
          type="button"
          onClick={() => onChange("signup")}
          className={[
            "h-10 rounded-full px-4 text-sm font-semibold transition",
            value === "signup"
              ? "text-slate-900"
              : "text-slate-500 hover:text-slate-700",
          ].join(" ")}
        >
          Inscription
        </button>
      </div>
    </div>
  );
}

/* ---------- Stepper 1-2-3-4 ---------- */

function Stepper({ current = 1 }) {
  const steps = [1, 2, 3, 4];
  return (
    <div className="flex items-center justify-center gap-3">
      {steps.map((s, idx) => {
        const done = s < current;
        const active = s === current;

        return (
          <React.Fragment key={s}>
            <div
              className={[
                "grid h-9 w-9 place-items-center rounded-full text-sm font-bold",
                done
                  ? "bg-[linear-gradient(135deg,#6C63FF_0%,#00A3E0_100%)] text-white shadow-[0_12px_30px_rgba(0,163,224,0.18)]"
                  : active
                    ? "bg-white text-slate-900 ring-2 ring-[#00A3E0]/40 shadow-[0_12px_30px_rgba(2,6,23,0.10)]"
                    : "bg-white/70 text-slate-400 ring-1 ring-slate-200/70",
              ].join(" ")}
            >
              {s}
            </div>

            {idx !== steps.length - 1 && (
              <div
                className={[
                  "h-[3px] w-10 rounded-full",
                  done
                    ? "bg-[linear-gradient(90deg,#6C63FF_0%,#00A3E0_100%)]"
                    : "bg-slate-200/80",
                ].join(" ")}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

/* ---------- Inputs ---------- */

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

function PasswordField({ label, icon, placeholder, show, onToggle }) {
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
          className="text-slate-400 hover:text-slate-600 transition"
          aria-label={
            show ? "Masquer le mot de passe" : "Afficher le mot de passe"
          }
        >
          {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>
    </div>
  );
}

function SelectField({ label, options, defaultValue }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate-700">
        {label}
      </label>
      <select
        defaultValue={defaultValue}
        className="w-full rounded-2xl bg-white/80 px-4 py-3 text-slate-800 ring-1 ring-slate-200/70 shadow-[0_10px_25px_rgba(0,0,0,0.04)] transition focus:ring-sky-300/70 focus:shadow-[0_18px_45px_rgba(0,163,224,0.12)] focus:outline-none"
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}

function PrimaryButton({ text, disabled = false }) {
  return (
    <button
      type="submit"
      disabled={disabled}
      className={[
        "group relative inline-flex items-center justify-center gap-2 rounded-full px-7 py-3",
        "text-sm font-semibold text-white",
        "bg-[linear-gradient(90deg,#6C63FF_5%,#00A3E0_55%,#00A3E0_100%)]",
        "shadow-[0_18px_60px_rgba(0,0,0,0.18)]",
        "transition-all duration-500 ease-out",
        disabled
          ? "opacity-50 cursor-not-allowed"
          : "hover:-translate-y-0.5 hover:shadow-[0_28px_80px_rgba(0,163,224,0.30)] active:translate-y-0.5",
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
