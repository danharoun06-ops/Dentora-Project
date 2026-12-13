"use client";

// إطار صفحات الأدمن: Sidebar (Admin / Alerts / Settings) + Topbar فيه "Role: Admin"
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Bell, Settings, Languages, Moon, Sun, User } from "lucide-react";
import ToothIcon from "../ToothIcon";
import { useSettings } from "../../context/SettingsContext";
import { useCurrentUser } from "../../hooks/useCurrentUser";
import { USE_MOCK } from "../../api/client";

const NAV = [
    { href: "/admin", key: "navAdmin", icon: LayoutDashboard, exact: true },
    { href: "/admin/alerts", key: "navAlerts", icon: Bell },
    { href: "/admin/settings", key: "navSettings", icon: Settings },
];

const iconBtn =
    "grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white text-slate-800 shadow-sm transition hover:bg-slate-50 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10";

export default function AdminShell({ children }) {
    const { t, theme, toggleLang, toggleTheme } = useSettings();
    const pathname = usePathname();
    const user = useCurrentUser();

    const isActive = (item) => (item.exact ? pathname === item.href : pathname.startsWith(item.href));

    return (
        <div className="min-h-screen bg-[#f8fafb] dark:bg-slate-950 lg:flex">
            <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-e border-slate-200/70 bg-white p-4 dark:border-white/10 dark:bg-slate-950 lg:flex">
                <div className="mb-8 flex items-center gap-3 px-2 pt-2">
                    <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary">
                        <ToothIcon className="h-6 w-6 text-white" />
                    </div>
                    <span className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">{t("brand")}</span>
                </div>

                <nav className="flex flex-col gap-1.5">
                    {NAV.map((item) => {
                        const Icon = item.icon;
                        const active = isActive(item);
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex items-center gap-3 rounded-2xl px-4 py-3 font-semibold transition ${active
                                        ? "bg-primary/10 text-primary"
                                        : "text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-white/5"
                                    }`}
                            >
                                <Icon size={20} />
                                {t(item.key)}
                            </Link>
                        );
                    })}
                </nav>
            </aside>

            <div className="min-w-0 flex-1">
                {/* شريط الوضع التجريبي */}
                {USE_MOCK && (
                    <div className="bg-amber-50 px-4 py-2 text-center text-sm text-amber-700 dark:bg-amber-500/10 dark:text-amber-300">
                        {t("demoBanner")}
                    </div>
                )}

                <header className="flex h-16 items-center justify-between border-b border-slate-200/70 bg-white px-4 dark:border-white/10 dark:bg-slate-950 sm:px-8">
                    <p className="text-slate-500 dark:text-slate-400">
                        {t("roleLabel")}: <span className="font-bold text-primary">{t("admin")}</span>
                    </p>
                    <div className="flex items-center gap-3">
                        <button type="button" onClick={toggleLang} className={iconBtn} aria-label="Language">
                            <Languages size={18} />
                        </button>
                        <button type="button" onClick={toggleTheme} className={iconBtn} aria-label="Theme">
                            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
                        </button>
                        <div className="grid h-10 w-10 place-items-center rounded-full bg-linear-to-br from-teal-400 to-primary font-bold text-white">
                            {user.name ? user.name.charAt(0).toUpperCase() : <User size={18} />}
                        </div>
                    </div>
                </header>

                {/* شريط الصفحات للموبايل */}
                <nav className="flex gap-2 overflow-x-auto border-b border-slate-200/70 bg-white px-4 py-2 dark:border-white/10 dark:bg-slate-950 lg:hidden">
                    {NAV.map((item) => {
                        const Icon = item.icon;
                        const active = isActive(item);
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex shrink-0 items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold ${active ? "bg-primary/10 text-primary" : "text-slate-600 dark:text-slate-300"
                                    }`}
                            >
                                <Icon size={16} />
                                {t(item.key)}
                            </Link>
                        );
                    })}
                </nav>

                <main className="mx-auto w-full max-w-[1400px] p-4 sm:p-8">{children}</main>
            </div>
        </div>
    );
}