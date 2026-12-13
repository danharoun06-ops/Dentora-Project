"use client";

/**
 * components/dentist/DentistShell.jsx — إطار صفحات الدكتور (Sidebar + Topbar).
 * نفس شكل PatientShell بس بقايمة الدكتور. بيتحط حوالين /dentist/* من app/dentist/layout.jsx.
 * الحماية: من غير token بيرجّع على /login (إلا في وضع الـ demo: NEXT_PUBLIC_DEMO=true).
 */

import { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    LayoutDashboard, ScanLine, MessageSquare, ClipboardList, CircleUser, Bell, Settings,
    Languages, Moon, Sun, LogOut,
} from "lucide-react";
import ToothIcon from "../ToothIcon";
import { useSettings } from "../../context/SettingsContext";
import { useCurrentUser } from "../../hooks/useCurrentUser";
import { DEMO } from "../../api/client";
import { clearSession } from "../../api/session";

const NAV = [
    { href: "/dentist", key: "navDashboard", icon: LayoutDashboard, exact: true },
    { href: "/dentist/xray", key: "navXray", icon: ScanLine },
    { href: "/dentist/assistant", key: "navAssistant", icon: MessageSquare },
    { href: "/dentist/records", key: "Records", icon: ClipboardList },
    { href: "/dentist/profile", key: "Profile", icon: CircleUser },
    { href: "/dentist/alerts", key: "navAlerts", icon: Bell },
    { href: "/dentist/settings", key: "navSettings", icon: Settings },
];

const iconBtn =
    "grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white text-slate-800 shadow-sm transition hover:bg-slate-50 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10";

export default function DentistShell({ children }) {
    const { t, theme, toggleLang, toggleTheme } = useSettings();
    const pathname = usePathname();
    const router = useRouter();
    const user = useCurrentUser();

    useEffect(() => {
        if (!DEMO && !localStorage.getItem("token")) router.replace("/login");
    }, [router]);

    const logout = () => {
        clearSession();
        router.replace("/login");
    };

    const isActive = (item) => (item.exact ? pathname === item.href : pathname.startsWith(item.href));

    return (
        <div className="min-h-screen bg-[#f8fafb] dark:bg-slate-950 lg:flex">
            {/* ===== Sidebar ===== */}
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
                {/* ===== Topbar ===== */}
                <header className="flex h-16 items-center justify-between border-b border-slate-200/70 bg-white px-4 dark:border-white/10 dark:bg-slate-950 sm:px-8">
                    <p className="text-slate-500 dark:text-slate-400">
                        {t("roleLabel")}: <span className="font-bold text-primary">{t("dentist")}</span>
                    </p>
                    <div className="flex items-center gap-3">
                        <button type="button" onClick={toggleLang} className={iconBtn} aria-label="Language">
                            <Languages size={18} />
                        </button>
                        <button type="button" onClick={toggleTheme} className={iconBtn} aria-label="Theme">
                            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
                        </button>
                        <button type="button" onClick={logout} className={iconBtn} aria-label="Logout">
                            <LogOut size={18} />
                        </button>
                        <div className="grid h-10 w-10 place-items-center rounded-full bg-linear-to-br from-teal-400 to-primary font-bold text-white">
                            {user.name.replace(/^Dr\.\s*/, "").charAt(0).toUpperCase()}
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