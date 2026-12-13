"use client";

import { Languages, Moon, Sun, Sparkles } from "lucide-react";
import ToothIcon from "./ToothIcon";
import { useSettings } from "../context/SettingsContext";

const iconBtn =
  "grid h-12 w-12 place-items-center rounded-xl border border-slate-200 bg-white text-slate-800 shadow-sm transition hover:bg-slate-50 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10";

export default function AuthLayout({ children, showAside = false }) {
  const { t, theme, toggleLang, toggleTheme } = useSettings();

  return (
    <div className="flex min-h-screen bg-[#fafbfc] dark:bg-slate-950">
      {/* اللوحة الغامقة (بتختفي في الموبايل) */}
      {showAside && (
        <aside className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-navy p-16 text-white lg:flex">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_10%,rgba(15,155,142,0.35),transparent_55%)]" />

          <div className="relative">
            <div className="flex items-center gap-4">
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-primary">
                <ToothIcon className="h-8 w-8 text-white" />
              </div>
              <span className="text-3xl font-extrabold tracking-tight">{t("brand")}</span>
            </div>

            <div className="mt-8 flex h-[370px] w-[300px] flex-col justify-between rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
              <div className="flex flex-1 items-center justify-center">
                <ToothIcon gradient className="h-40 w-32" />
              </div>
              <div className="flex items-center gap-3 text-teal-300">
                <Sparkles size={18} className="shrink-0" />
                <span>{t("aiMatch")}</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <h2 className="max-w-xl text-5xl font-extrabold leading-tight tracking-tight">
              {t("heroTitle")}
            </h2>
            <p className="mt-6 max-w-xl text-xl text-slate-300">{t("heroText")}</p>
          </div>
        </aside>
      )}

      {/* جهة الفورم */}
      <main className={`relative flex w-full items-center justify-center px-6 py-16 ${showAside ? "lg:w-1/2" : ""}`}>
        <div className="absolute end-6 top-6 flex gap-3 lg:end-8 lg:top-7">
          <button type="button" onClick={toggleLang} className={iconBtn} aria-label="Language">
            <Languages size={20} />
          </button>
          <button type="button" onClick={toggleTheme} className={iconBtn} aria-label="Theme">
            {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>

        <div className={`w-full ${showAside ? "max-w-[520px]" : "max-w-[720px]"}`}>
          {/* لوجو صغير للموبايل بس */}
          <div className={`mb-8 flex items-center gap-3 ${showAside ? "lg:hidden" : ""}`}>
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary">
              <ToothIcon className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-extrabold text-slate-900 dark:text-white">{t("brand")}</span>
          </div>
          {children}
        </div>
      </main>
    </div>
  );
}