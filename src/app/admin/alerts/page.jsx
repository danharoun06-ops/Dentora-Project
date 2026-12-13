"use client";

// إشعارات الأدمن (/admin/alerts): من GET /notifications
import { useEffect, useState } from "react";
import { CalendarDays, ScanLine, Bell } from "lucide-react";
import { useSettings } from "../../../context/SettingsContext";
import { useApi } from "../../../hooks/useApi";
import { asList, idOf } from "../../../api/client";
import { getNotifications, markAllNotificationsRead, markNotificationRead } from "../../../api/notifications";
import { fmtDate } from "../../../utils/format";
import { card, PageHeader } from "../../../components/patient/ui";
import { Skeleton, ErrorBox, Empty } from "../../../components/admin/ui";

const ICONS = { appointment: CalendarDays, xray: ScanLine };

export default function AdminAlerts() {
    const { t, lang } = useSettings();
    const locale = lang === "ar" ? "ar-EG" : "en-US";
    const { data, loading, error, reload } = useApi(getNotifications, []);

    const [items, setItems] = useState([]);
    const [actionError, setActionError] = useState("");

    useEffect(() => {
        if (data) setItems(asList(data));
    }, [data]);

    const unread = items.some((n) => !n.read);
    const fail = (e) => setActionError(e.network ? t("err.network") : e.message || t("err.generic"));

    const markAll = async () => {
        setActionError("");
        try {
            await markAllNotificationsRead();
            setItems((list) => list.map((n) => ({ ...n, read: true })));
        } catch (e) {
            fail(e);
        }
    };

    const markOne = async (n) => {
        if (n.read) return;
        setActionError("");
        try {
            await markNotificationRead(idOf(n));
            setItems((list) => list.map((x) => (idOf(x) === idOf(n) ? { ...x, read: true } : x)));
        } catch (e) {
            fail(e);
        }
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

            {actionError && <p className="mb-3 text-sm text-red-500">{actionError}</p>}

            {loading ? (
                <div className={`${card} space-y-4 p-6`}>
                    {[0, 1, 2].map((i) => <Skeleton key={i} className="h-12 w-full" />)}
                </div>
            ) : error ? (
                <ErrorBox error={error} onRetry={reload} />
            ) : items.length === 0 ? (
                <div className={card}><Empty text={t("noResults")} /></div>
            ) : (
                <section className={`${card} overflow-hidden`}>
                    {items.map((n, i) => {
                        const Icon = ICONS[n.type] || Bell;
                        return (
                            <button
                                key={idOf(n)}
                                type="button"
                                onClick={() => markOne(n)}
                                className={`flex w-full items-center gap-4 px-6 py-5 text-start transition hover:bg-slate-50 dark:hover:bg-white/5 ${i > 0 ? "border-t border-slate-200/70 dark:border-white/10" : ""
                                    }`}
                            >
                                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary">
                                    <Icon size={22} />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p className={n.read ? "text-slate-500 dark:text-slate-400" : "font-medium text-slate-900 dark:text-white"}>
                                        {n.text}
                                    </p>
                                    {n.createdAt && <p className="text-sm text-slate-400">{fmtDate(n.createdAt, locale)}</p>}
                                </div>
                                {!n.read && <span className="h-3 w-3 rounded-full bg-primary" />}
                            </button>
                        );
                    })}
                </section>
            )}
        </>
    );
}