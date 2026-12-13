"use client";

/**
 * app/patient/alerts/page.jsx — الإشعارات (/patient/alerts و /dentist/alerts).
 * النقطة الخضرا = غير مقروء. الضغط على إشعار أو "Mark all read" بيعلّمه مقروء.
 * البيانات من api/data.js → getNotifications() / markRead() / markAllRead()
 * كل إشعار: { id, icon: "calendar"|"xray"|"bell", message, read }
 * (في الوضع التجريبي بنستخدم key مترجم بدل message)
 */

import { useEffect, useState } from "react";
import { CalendarDays, ScanLine, Bell } from "lucide-react";
import { useSettings } from "../../../context/SettingsContext";
import { card, PageHeader } from "../../../components/patient/ui";
import { getNotifications, markRead, markAllRead } from "../../../api/data";

const ICONS = { calendar: CalendarDays, xray: ScanLine, bell: Bell };

export default function Alerts() {
    const { t } = useSettings();
    const [items, setItems] = useState([]);
    const [error, setError] = useState(false);

    useEffect(() => {
        getNotifications()
            .then((list) => setItems(list.map((n) => ({ ...n, read: n.read ?? false }))))
            .catch(() => setError(true));
    }, []);

    const unread = items.some((n) => !n.read);

    const markAll = () => {
        setItems((list) => list.map((n) => ({ ...n, read: true })));
        markAllRead().catch(() => {});
    };
    const markOne = (n) => {
        if (n.read) return;
        setItems((list) => list.map((x) => (x.id === n.id ? { ...x, read: true } : x)));
        markRead(n.id).catch(() => {});
    };

    return (
        <>
            <PageHeader
                title={t("alertsTitle")}
                action={
                    <button
                        type="button"
                        onClick={markAll}
                        disabled={!unread}
                        className="h-12 rounded-2xl border border-slate-200 bg-white px-6 font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-50 dark:border-white/10 dark:bg-white/5 dark:text-white"
                    >
                        {t("markAllRead")}
                    </button>
                }
            />

            {error && (
                <div className="mb-6 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600 dark:bg-red-500/10 dark:text-red-400">
                    {t("err.generic")}
                </div>
            )}

            <section className={`${card} overflow-hidden`}>
                {items.length === 0 && !error && (
                    <p className="px-6 py-8 text-slate-500 dark:text-slate-400">{t("noItems")}</p>
                )}
                {items.map((n, i) => {
                    const Icon = ICONS[n.icon] || Bell;
                    return (
                        <button
                            key={n.id}
                            type="button"
                            onClick={() => markOne(n)}
                            className={`flex w-full items-center gap-4 px-6 py-5 text-start transition hover:bg-slate-50 dark:hover:bg-white/5 ${i > 0 ? "border-t border-slate-200/70 dark:border-white/10" : ""
                                }`}
                        >
                            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary">
                                <Icon size={22} />
                            </div>
                            <span className={`flex-1 ${n.read ? "text-slate-500 dark:text-slate-400" : "font-medium text-slate-900 dark:text-white"}`}>
                                {n.message || t(n.key)}
                            </span>
                            {!n.read && <span className="h-3 w-3 rounded-full bg-primary" />}
                        </button>
                    );
                })}
            </section>
        </>
    );
}