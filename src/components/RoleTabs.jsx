"use client";

import { HeartPulse, Stethoscope, ShieldCheck } from "lucide-react";
import { useSettings } from "../context/SettingsContext";

// صفحات الأدمن لسه مش موجودة، فالتاب مخفي. لو بنيتيها: NEXT_PUBLIC_ENABLE_ADMIN=true في .env
const ADMIN_ENABLED = process.env.NEXT_PUBLIC_ENABLE_ADMIN === "true";

const ROLES = [
  { id: "patient", icon: HeartPulse },
  { id: "dentist", icon: Stethoscope },
  ...(ADMIN_ENABLED ? [{ id: "admin", icon: ShieldCheck }] : []),
];

export default function RoleTabs({ value, onChange }) {
  const { t } = useSettings();

  return (
    <div
      role="tablist"
      className={`grid gap-2 rounded-2xl bg-slate-100 p-2 dark:bg-white/5 ${ROLES.length === 3 ? "grid-cols-3" : "grid-cols-2"}`}
    >
      {ROLES.map(({ id, icon: Icon }) => {
        const active = value === id;
        return (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(id)}
            className={`flex flex-col items-center gap-1.5 rounded-xl py-3 text-sm font-semibold transition ${active
                ? "bg-white text-slate-900 shadow-sm dark:bg-white/10 dark:text-white"
                : "text-slate-700 hover:bg-white/60 dark:text-slate-300 dark:hover:bg-white/5"
              }`}
          >
            <Icon size={22} className="text-primary" />
            {t(id)}
          </button>
        );
      })}
    </div>
  );
}