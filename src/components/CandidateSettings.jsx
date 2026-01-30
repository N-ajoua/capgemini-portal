// CandidateSettings.jsx
import React, { useMemo, useState } from "react";
import {
  ShieldCheck,
  Bell,
  Globe,
  Eye,
  Lock,
  KeyRound,
  Laptop,
  Trash2,
  Download,
  Mail,
  Phone,
  BadgeCheck,
  ArrowRight,
  LogOut,
} from "lucide-react";

export default function CandidateSettings({ onLogout }) {
  const [prefs, setPrefs] = useState({
    language: "FR",
    theme: "Light",
    notifOpportunities: true,
    notifMessages: true,
    notifEmail: true,
    notifSms: false,
    profileVisibleToRH: true,
    shareCvByDefault: false,
    twoFA: false,
  });

  const devices = useMemo(
    () => [
      {
        name: "Windows • Chrome",
        city: "Casablanca",
        last: "Aujourd’hui 11:20",
      },
      { name: "Android • App", city: "Rabat", last: "Hier 19:10" },
    ],
    [],
  );

  const update = (key) => (value) => setPrefs((p) => ({ ...p, [key]: value }));

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {/* Col 1: Sécurité */}
      <Glass
        title="Sécurité"
        subtitle="Compte, accès, 2FA"
        icon={<ShieldCheck className="h-5 w-5" />}
      >
        <div className="space-y-3">
          <ToggleRow
            icon={<KeyRound className="h-4 w-4" />}
            label="Double authentification (2FA)"
            hint="Recommandé pour sécuriser votre compte"
            value={prefs.twoFA}
            onChange={(v) => update("twoFA")(v)}
          />
          <ActionRow
            icon={<Lock className="h-4 w-4" />}
            label="Changer le mot de passe"
            hint="Dernière modification : il y a 3 mois"
            action="Modifier"
            onClick={() => {}}
          />
          <ActionRow
            icon={<BadgeCheck className="h-4 w-4" />}
            label="Vérifier l’identité"
            hint="Pour la signature des contrats"
            action="Démarrer"
            onClick={() => {}}
            strong
          />
        </div>

        <div className="mt-5 rounded-2xl bg-white/70 ring-1 ring-slate-200/70 p-4">
          <div className="text-sm font-extrabold text-slate-900">
            Sessions actives
          </div>
          <div className="mt-3 space-y-2">
            {devices.map((d) => (
              <div
                key={d.name + d.last}
                className="flex items-center justify-between gap-3 rounded-2xl bg-white/80 px-4 py-3 ring-1 ring-slate-200/70"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="grid h-8 w-8 place-items-center rounded-xl bg-white ring-1 ring-slate-200/70 text-indigo-600">
                    <Laptop className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="truncate font-semibold text-slate-900">
                      {d.name}
                    </div>
                    <div className="text-xs font-semibold text-slate-500">
                      {d.city} • {d.last}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  className="rounded-full bg-slate-900/5 px-3 py-1 text-xs font-bold text-slate-700 ring-1 ring-slate-200/70 hover:bg-white"
                >
                  Déconnecter
                </button>
              </div>
            ))}
          </div>
        </div>
      </Glass>

      {/* Col 2: Notifications */}
      <Glass
        title="Notifications"
        subtitle="Messages, opportunités, canaux"
        icon={<Bell className="h-5 w-5" />}
      >
        <div className="space-y-3">
          <ToggleRow
            icon={<ArrowRight className="h-4 w-4" />}
            label="Opportunités & matching"
            hint="Quand une offre correspond à votre profil"
            value={prefs.notifOpportunities}
            onChange={(v) => update("notifOpportunities")(v)}
          />
          <ToggleRow
            icon={<Mail className="h-4 w-4" />}
            label="Messages RH"
            hint="Nouveau message ou réponse"
            value={prefs.notifMessages}
            onChange={(v) => update("notifMessages")(v)}
          />
          <ToggleRow
            icon={<Mail className="h-4 w-4" />}
            label="Notifications Email"
            hint="Récap quotidien (si activé)"
            value={prefs.notifEmail}
            onChange={(v) => update("notifEmail")(v)}
          />
          <ToggleRow
            icon={<Phone className="h-4 w-4" />}
            label="Notifications SMS"
            hint="Pour les urgences uniquement"
            value={prefs.notifSms}
            onChange={(v) => update("notifSms")(v)}
          />
        </div>

        <div className="mt-5">
          <div className="text-sm font-extrabold text-slate-900 mb-2">
            Fréquence
          </div>
          <div className="grid grid-cols-3 gap-2">
            {["Instant", "Quotidien", "Hebdo"].map((opt) => (
              <button
                key={opt}
                type="button"
                className="rounded-2xl bg-white/75 px-3 py-3 text-sm font-bold text-slate-800 ring-1 ring-slate-200/70 hover:bg-white"
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      </Glass>

      {/* Col 3: Confidentialité & Préférences */}
      <div className="space-y-6">
        <Glass
          title="Confidentialité"
          subtitle="Visibilité & partage"
          icon={<Eye className="h-5 w-5" />}
        >
          <div className="space-y-3">
            <ToggleRow
              icon={<Eye className="h-4 w-4" />}
              label="Profil visible aux RH"
              hint="Permet d’être contacté plus facilement"
              value={prefs.profileVisibleToRH}
              onChange={(v) => update("profileVisibleToRH")(v)}
            />
            <ToggleRow
              icon={<Download className="h-4 w-4" />}
              label="Partager le CV par défaut"
              hint="Sinon, vous validez au cas par cas"
              value={prefs.shareCvByDefault}
              onChange={(v) => update("shareCvByDefault")(v)}
            />
          </div>

          <button
            type="button"
            className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold text-white bg-[linear-gradient(90deg,#2563EB,#6366F1,#A855F7)] shadow-sm transition hover:-translate-y-0.5"
          >
            Exporter mes données <ArrowRight className="h-4 w-4" />
          </button>
        </Glass>

        <Glass
          title="Préférences"
          subtitle="Langue & apparence"
          icon={<Globe className="h-5 w-5" />}
        >
          <SelectRow
            icon={<Globe className="h-4 w-4" />}
            label="Langue"
            value={prefs.language}
            options={["FR", "EN", "AR"]}
            onChange={(v) => update("language")(v)}
          />
          <SelectRow
            icon={<Globe className="h-4 w-4" />}
            label="Thème"
            value={prefs.theme}
            options={["Light", "Dark", "Auto"]}
            onChange={(v) => update("theme")(v)}
          />

          <div className="mt-5 grid grid-cols-2 gap-3">
            <button
              type="button"
              className="rounded-2xl bg-white/80 px-4 py-3 text-sm font-bold text-slate-800 ring-1 ring-slate-200/70 hover:bg-white"
            >
              Aide & support
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold text-white bg-[linear-gradient(90deg,#2563EB,#6366F1,#A855F7)] shadow-sm hover:-translate-y-0.5 transition"
            >
              <LogOut className="h-4 w-4" />
              Déconnexion
            </button>
          </div>
        </Glass>

        <Glass
          title="Zone dangereuse"
          subtitle="Suppression"
          icon={<Trash2 className="h-5 w-5" />}
        >
          <div className="rounded-2xl bg-rose-500/10 ring-1 ring-rose-200/60 p-4">
            <div className="text-sm font-extrabold text-rose-700">
              Supprimer le compte
            </div>
            <div className="mt-1 text-sm font-medium text-rose-700/80">
              Action irréversible. À utiliser uniquement si nécessaire.
            </div>
          </div>
          <button
            type="button"
            className="mt-4 w-full rounded-2xl bg-white/80 px-4 py-3 text-sm font-bold text-rose-700 ring-1 ring-rose-200/70 hover:bg-white"
          >
            Demander la suppression
          </button>
        </Glass>
      </div>
    </div>
  );
}

/* ===================== UI blocks ===================== */

function Glass({ title, subtitle, icon, children }) {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-white/75 backdrop-blur-xl ring-1 ring-slate-200/70 shadow-[0_18px_70px_rgba(2,6,23,0.08)] p-6 transition hover:-translate-y-1 hover:bg-white">
      <div className="pointer-events-none absolute inset-0 opacity-60 bg-[radial-gradient(900px_circle_at_30%_0%,rgba(99,102,241,0.12),transparent_55%)]" />
      <div className="relative">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-sm font-semibold text-slate-600">
              {subtitle}
            </div>
            <div className="mt-1 text-xl font-black text-slate-900">
              {title}
            </div>
          </div>
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-white ring-1 ring-slate-200/70 text-indigo-600 shadow-sm">
            {icon}
          </div>
        </div>
        <div className="mt-5">{children}</div>
      </div>
    </div>
  );
}

function ToggleRow({ icon, label, hint, value, onChange }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl bg-white/80 px-4 py-3 ring-1 ring-slate-200/70">
      <div className="flex items-start gap-3 min-w-0">
        <span className="mt-0.5 grid h-9 w-9 place-items-center rounded-xl bg-white ring-1 ring-slate-200/70 text-indigo-600">
          {icon}
        </span>
        <div className="min-w-0">
          <div className="font-extrabold text-slate-900 truncate">{label}</div>
          <div className="text-xs font-semibold text-slate-500">{hint}</div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onChange(!value)}
        className={[
          "inline-flex h-7 w-12 items-center rounded-full p-1 ring-1 ring-slate-200/70 transition",
          value ? "bg-emerald-500/20" : "bg-slate-200/60",
        ].join(" ")}
        aria-pressed={value}
      >
        <span
          className={[
            "h-5 w-5 rounded-full bg-white shadow-[0_10px_20px_rgba(2,6,23,0.12)] transition-transform",
            value ? "translate-x-5" : "translate-x-0",
          ].join(" ")}
        />
      </button>
    </div>
  );
}

function ActionRow({ icon, label, hint, action, onClick, strong }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl bg-white/80 px-4 py-3 ring-1 ring-slate-200/70">
      <div className="flex items-start gap-3 min-w-0">
        <span className="mt-0.5 grid h-9 w-9 place-items-center rounded-xl bg-white ring-1 ring-slate-200/70 text-indigo-600">
          {icon}
        </span>
        <div className="min-w-0">
          <div className="font-extrabold text-slate-900 truncate">{label}</div>
          <div className="text-xs font-semibold text-slate-500">{hint}</div>
        </div>
      </div>

      <button
        type="button"
        onClick={onClick}
        className={[
          "shrink-0 rounded-full px-4 py-2 text-xs font-extrabold ring-1 transition",
          strong
            ? "bg-[linear-gradient(90deg,#2563EB,#6366F1,#A855F7)] text-white ring-transparent shadow-sm hover:-translate-y-0.5"
            : "bg-white/80 text-slate-800 ring-slate-200/70 hover:bg-white",
        ].join(" ")}
      >
        {action}
      </button>
    </div>
  );
}

function SelectRow({ icon, label, value, options, onChange }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl bg-white/80 px-4 py-3 ring-1 ring-slate-200/70">
      <div className="flex items-center gap-3 min-w-0">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-white ring-1 ring-slate-200/70 text-indigo-600">
          {icon}
        </span>
        <div className="font-extrabold text-slate-900">{label}</div>
      </div>

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-2xl bg-white/80 px-3 py-2 text-sm font-bold text-slate-800 ring-1 ring-slate-200/70 focus:outline-none"
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}
