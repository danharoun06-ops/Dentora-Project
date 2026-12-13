"use client";

// أجزاء صغيرة مشتركة: Skeleton (تحميل) / ErrorBox / Empty / Avatar / Tabs
import Link from "next/link";
import { useSettings } from "../../context/SettingsContext";

export function Skeleton({ className = "" }) {
    return <div className={`animate-pulse rounded-xl bg-slate-200 dark:bg-white/10 ${className}`} />;
}

export function ErrorBox({ error, onRetry }) {
    const { t } = useSettings();
    const noAccess = error?.status === 401 || error?.status === 403;
    const text = error?.network
        ? t("err.network")
        : noAccess
            ? t("errAuth")
            : error?.message || t("err.generic");

    return (
        <div className="rounded-2xl bg-red-50 p-5 text-red-600 dark:bg-red-500/10 dark:text-red-400">
            <p>{text}</p>
            <div className="mt-3 flex gap-4 text-sm font-bold">
                {noAccess ? (
                    <Link href="/login" className="underline">{t("goLogin")}</Link>
                ) : (
                    onRetry && <button type="button" onClick={onRetry} className="underline">{t("retry")}</button>
                )}
            </div>
        </div>
    );
}

export function Empty({ text }) {
    return <p className="py-10 text-center text-slate-500 dark:text-slate-400">{text}</p>;
}

export function Avatar({ name = "", size = "h-14 w-14" }) {
    const initial = name.replace(/^Dr\.\s*/, "").charAt(0).toUpperCase();
    return (
        <div className={`grid ${size} shrink-0 place-items-center rounded-full bg-linear-to-br from-teal-400 to-primary text-lg font-bold text-white`}>
            {initial}
        </div>
    );
}

// tabs = [{ id, label }]
export function Tabs({ tabs, value, onChange }) {
    return (
        <div role="tablist" className="inline-flex max-w-full gap-1 overflow-x-auto rounded-2xl bg-slate-100 p-1.5 dark:bg-white/5">
            {tabs.map((tab) => {
                const active = tab.id === value;
                return (
                    <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => onChange(tab.id)}
                        className={`shrink-0 rounded-xl px-5 py-2.5 font-semibold transition ${active
                                ? "bg-white text-slate-900 shadow-sm dark:bg-white/10 dark:text-white"
                                : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                            }`}
                    >
                        {tab.label}
                    </button>
                );
            })}
        </div>
    );
}